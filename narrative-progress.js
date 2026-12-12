/* CONTACT IMMINENT // NARRATIVE PROGRESSION
 * Independent narrative save.
 * Campaign authority supplied through explicit evidence.
 * No gameplay progression writes or automatic schedulers.
 */
(function(root){
    'use strict';

    const STORAGE_KEY = 'ci-narrative-progress-v1';
    const VERSION = 1;

    function own(object,key){
        return Object.prototype.hasOwnProperty.call(object,key);
    }

    function createProgress(options){
        options = options || {};

        const data = options.data;
        const storage = options.storage;

        if(!data || !data.reports || !data.comics){
            throw new Error('Narrative registry unavailable');
        }

        if(!storage ||
           typeof storage.getItem!=='function' ||
           typeof storage.setItem!=='function'){
            throw new Error('Narrative storage unavailable');
        }

        const missionIds = Object.keys(data.reports);
        const comicIds = Object.keys(data.comics);

        const openingByMission = new Map();
        const closingByMission = new Map();

        for(const id of comicIds){
            const comic = data.comics[id];

            if(id.endsWith('-IN')){
                openingByMission.set(comic.mission,id);
            }else if(id.endsWith('-OUT')){
                closingByMission.set(comic.mission,id);
            }
        }

        function empty(){
            return {
                version:VERSION,
                reports:[],
                comics:[],
                presented:[],
                communications:true,
                unreadReports:[],
                unreadComics:[],
                notificationInitialized:false
            };
        }

        function cleanList(value,allowed){
            if(!Array.isArray(value)) return [];

            return Array.from(new Set(
                value.filter(id=>
                    typeof id==='string' &&
                    allowed.includes(id)
                )
            )).sort();
        }

        function normalize(raw){
            if(!raw ||
               typeof raw!=='object' ||
               raw.version!==VERSION){
                return empty();
            }

            const result = empty();

            result.reports = cleanList(
                raw.reports,missionIds
            );

            result.comics = cleanList(
                raw.comics,comicIds
            );

            result.presented = cleanList(
                raw.presented,result.comics
            );

            result.communications =
                raw.communications!==false;

            result.unreadReports = cleanList(
                raw.unreadReports,result.reports
            );

            result.unreadComics = cleanList(
                raw.unreadComics,result.comics
            );

            result.notificationInitialized =
                raw.notificationInitialized===true;

            return result;
        }

        let storageStatus = 'ready';
        let writeBlocked = false;
        let state = empty();

        try{
            const raw = storage.getItem(STORAGE_KEY);

            if(raw!==null && raw!==undefined){
                const parsed = JSON.parse(raw);

                if(parsed && parsed.version===VERSION){
                    state = normalize(parsed);
                }else{
                    storageStatus = 'unsupported-version';
                    writeBlocked = true;
                }
            }
        }catch(error){
            storageStatus = 'read-error';
            writeBlocked = true;
        }

        function snapshot(){
            return JSON.parse(JSON.stringify(state));
        }

        function status(){
            return storageStatus;
        }

        function commit(next){
            if(writeBlocked) return false;

            next = normalize(next);

            const serialized = JSON.stringify(next);

            if(serialized===JSON.stringify(state)){
                return true;
            }

            try{
                storage.setItem(STORAGE_KEY,serialized);
                state = next;
                publishUnread();
                storageStatus = 'ready';
                return true;
            }catch(error){
                storageStatus = 'write-error';
                return false;
            }
        }

        function add(list,id){
            if(!list.includes(id)){
                list.push(id);
            }
        }

        function validEvidence(evidence){
            return Boolean(
                evidence &&
                evidence.mode==='campaign' &&
                evidence.authorized===true &&
                evidence.simulated===false &&
                evidence.developer===false &&
                evidence.bypass===false &&
                typeof evidence.mission==='string' &&
                own(data.reports,evidence.mission)
            );
        }

        function result(accepted,reason,extra){
            return Object.assign({
                accepted:accepted,
                reason:reason,
                newReports:[],
                newComics:[],
                presentComic:null
            },extra||{});
        }

        function deploy(evidence){
            if(!validEvidence(evidence)){
                return result(false,'unauthorized');
            }

            if(evidence.event!=='deployment'){
                return result(false,'invalid-event');
            }

            const id = openingByMission.get(
                evidence.mission
            );

            if(!id){
                return result(true,'no-opening-comic');
            }

            const next = snapshot();
            const unlocked = !next.comics.includes(id);

            add(next.comics,id);

            if(unlocked){
                add(next.unreadComics,id);
            }

            if(!commit(next)){
                return result(false,'storage-unavailable');
            }

            return result(true,'deployment-recorded',{
                newComics:unlocked?[id]:[],
                presentComic:state.presented.includes(id)
                    ?null:id
            });
        }

        function applyCompletion(next,mission){
            const newReports = [];
            const newComics = [];

            if(!next.reports.includes(mission)){
                add(next.reports,mission);
                newReports.push(mission);
                add(next.unreadReports,mission);
            }

            const opening = openingByMission.get(mission);
            const closing = closingByMission.get(mission);

            for(const id of [opening,closing]){
                if(id && !next.comics.includes(id)){
                    add(next.comics,id);
                    newComics.push(id);
                    add(next.unreadComics,id);
                }
            }

            return {
                newReports,
                newComics,
                closing
            };
        }

        function complete(evidence){
            if(!validEvidence(evidence)){
                return result(false,'unauthorized');
            }

            if(evidence.event!=='completion' ||
               evidence.persisted!==true){
                return result(false,'unconfirmed-completion');
            }

            const expectedOutcome =
                evidence.mission==='07-01'
                    ?'DEFEAT':'VICTORY';

            if(evidence.outcome!==expectedOutcome){
                return result(false,'invalid-outcome');
            }

            const next = snapshot();

            const changes = applyCompletion(
                next,evidence.mission
            );

            if(!commit(next)){
                return result(false,'storage-unavailable');
            }

            return result(true,'completion-recorded',{
                newReports:changes.newReports,
                newComics:changes.newComics,
                presentComic:
                    changes.closing &&
                    !state.presented.includes(changes.closing)
                        ?changes.closing:null
            });
        }

        function reconcile(evidence){
            if(!evidence ||
               evidence.source!=='persisted-campaign' ||
               evidence.authorized!==true ||
               evidence.simulated!==false ||
               evidence.developer!==false ||
               evidence.bypass!==false ||
               !Array.isArray(evidence.completed)){
                return result(false,'unauthorized-reconciliation');
            }

            if(evidence.completed.some(id=>
                typeof id!=='string' ||
                !own(data.reports,id)
            )){
                return result(false,'invalid-mission-list');
            }

            const next = snapshot();
            const newReports = [];
            const newComics = [];

            for(const mission of new Set(evidence.completed)){
                const changes = applyCompletion(
                    next,mission
                );

                newReports.push(...changes.newReports);
                newComics.push(...changes.newComics);
            }

            if(!next.notificationInitialized){
                next.unreadReports = state.unreadReports.slice();
                next.unreadComics = state.unreadComics.slice();
                next.notificationInitialized = true;
            }

            if(!commit(next)){
                return result(false,'storage-unavailable');
            }

            return result(true,'reconciled',{
                newReports,
                newComics
            });
        }

        function markPresented(id,reason){
            if(!state.comics.includes(id)){
                return false;
            }

            if(reason!=='completed' &&
               reason!=='skipped'){
                return false;
            }

            const next = snapshot();

            add(next.presented,id);

            return commit(next);
        }

        /* CI158 NARRATIVE UNREAD AUTHORITY */
        const unreadListeners=new Set();

        function subscribeUnread(listener){
            if(typeof listener!=="function"){
                return ()=>{};
            }

            unreadListeners.add(listener);

            return ()=>unreadListeners.delete(listener);
        }

        function publishUnread(){
            for(const listener of unreadListeners){
                try{
                    listener(unreadSnapshot());
                }catch(error){
                    console.error("Narrative unread listener",error);
                }
            }
        }

        function unreadSnapshot(){
            return {
                reports:state.unreadReports.slice(),
                comics:state.unreadComics.slice()
            };
        }

        function resetNotifications(){
            const next=snapshot();

            next.unreadReports=next.reports.slice();
            next.unreadComics=next.comics.slice();
            next.notificationInitialized=true;

            return commit(next);
        }

        function markRead(kind,id){
            if(kind!=="reports" && kind!=="comics"){
                return false;
            }

            if(!state[kind].includes(id)){
                return false;
            }

            const field=kind==="reports"
                ?"unreadReports":"unreadComics";

            if(!state[field].includes(id)){
                return true;
            }

            const next=snapshot();
            next[field]=next[field].filter(value=>value!==id);

            return commit(next);
        }
        /* END CI158 NARRATIVE UNREAD AUTHORITY */

        function hasReport(id){
            return state.reports.includes(id);
        }

        function hasComic(id){
            return state.comics.includes(id);
        }

        function wasPresented(id){
            return state.presented.includes(id);
        }

        function setCommunications(enabled){
            if(typeof enabled!=='boolean'){
                return false;
            }

            const next = snapshot();
            next.communications = enabled;

            return commit(next);
        }

        function communicationsEnabled(){
            return state.communications;
        }

        function archive(){
            return {
                reports:missionIds
                    .filter(hasReport)
                    .map(id=>data.reports[id]),
                comics:comicIds
                    .filter(hasComic)
                    .map(id=>data.comics[id])
            };
        }

        function resetNarrative(){
            return commit(empty());
        }

        return Object.freeze({
            deploy,
            complete,
            reconcile,
            markPresented,
            unreadSnapshot,
            subscribeUnread,
            markRead,
            resetNotifications,
            hasReport,
            hasComic,
            wasPresented,
            setCommunications,
            communicationsEnabled,
            archive,
            resetNarrative,
            snapshot,
            status
        });
    }

    const api = Object.freeze({
        createProgress,
        STORAGE_KEY,
        VERSION
    });

    if(typeof module==='object' && module.exports){
        module.exports = api;
    }else{
        root.CI_NARRATIVE_PROGRESS = api;
    }
})(typeof globalThis!=='undefined'?globalThis:this);
