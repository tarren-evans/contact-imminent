/* CONTACT IMMINENT // NARRATIVE RUNTIME
 * Explicit campaign lifecycle coordinator.
 * No gameplay authority, polling or automatic initialization.
 */
(function(root){
    'use strict';

    function createRuntime(options){
        options=options||{};

        const data=options.data;
        const progress=options.progress;
        const reader=options.reader;
        const reports=options.reports;
        const comms=options.comms;
        const archive=options.archive;

        if(!data || !data.reports || !data.comics ||
           !progress || !reader || !reports ||
           !comms || !archive){
            throw new Error('Narrative dependencies unavailable');
        }

        let session=null;
        let generation=0;
        let serial=0;

        function valid(e){
            return Boolean(
                e &&
                e.mode==='campaign' &&
                e.authorized===true &&
                e.simulated===false &&
                e.developer===false &&
                e.bypass===false &&
                Object.prototype.hasOwnProperty.call(
                    data.reports,e.mission
                )
            );
        }

        function safely(fn,fallback){
            try{
                return fn();
            }catch(error){
                return fallback;
            }
        }

        function once(callback){
            let called=false;

            return function(){
                if(called) return;
                called=true;

                if(typeof callback==='function'){
                    callback();
                }
            };
        }

        function busy(){
            return reader.isActive() || archive.isActive();
        }

        function present(id,callback){
            const next=once(callback);
            const token=generation;

            if(!id || busy()){
                next();
                return false;
            }

            const opened=safely(()=>reader.open(id,{
                replay:false,
                onClose(result){
                    if(token!==generation) return;

                    if(result &&
                       result.id===id &&
                       !result.replay &&
                       (result.reason==='completed' ||
                        result.reason==='skipped')){
                        safely(
                            ()=>progress.markPresented(
                                id,result.reason
                            ),false
                        );
                    }

                    next();
                }
            }),false);

            if(!opened){
                next();
            }

            return opened;
        }

        function end(){
            generation++;
            session=null;
            safely(()=>comms.end());
            safely(()=>{
                if(reader.isActive()) reader.close();
            });
        }

        function deploy(evidence,continuation){
            const next=once(continuation);

            if(busy()) return false;

            end();

            if(!valid(evidence) ||
               evidence.event!=='deployment'){
                next();
                return false;
            }

            const current=Object.assign({},evidence,{
                session:'narrative-'+(++serial)
            });

            session={
                evidence:current,
                started:false,
                completed:false
            };

            const result=safely(
                ()=>progress.deploy(current),null
            );

            safely(()=>comms.begin(current),false);

            present(
                result && result.accepted
                    ?result.presentComic:null,
                next
            );

            return true;
        }

        function started(mission){
            if(!session ||
               session.completed ||
               session.evidence.mission!==mission ||
               busy()){
                return false;
            }

            session.started=true;

            return safely(()=>comms.show(
                Object.assign({},session.evidence,{
                    event:'communication'
                })
            ),false);
        }

        function complete(evidence,continuation){
            const next=once(continuation);

            if(!session ||
               !session.started ||
               session.completed ||
               !valid(evidence) ||
               evidence.event!=='completion' ||
               evidence.persisted!==true ||
               evidence.mission!==session.evidence.mission ||
               evidence.outcome!==(
                   evidence.mission==='07-01'
                       ?'DEFEAT':'VICTORY'
               )){
                next();
                return false;
            }

            session.completed=true;
            safely(()=>comms.end());

            const result=safely(
                ()=>progress.complete(evidence),null
            );

            present(
                result && result.accepted
                    ?result.presentComic:null,
                next
            );

            return Boolean(result && result.accepted);
        }

        function reconcile(evidence){
            return safely(
                ()=>progress.reconcile(evidence),null
            );
        }

        function openArchive(settings){
            if(session || busy()) return false;

            return safely(
                ()=>archive.open(settings),false
            );
        }

        function handleAction(action){
            if(reader.isActive()){
                reader.handleAction(action);
                return true;
            }

            if(archive.isActive()){
                archive.handleAction(action);
                return true;
            }

            return false;
        }

        function resetNotifications(){
            if(session || busy()) return false;

            return safely(
                ()=>progress.resetNotifications(),
                false
            );
        }

        function setCommunications(enabled){
            const changed=safely(
                ()=>progress.setCommunications(enabled),
                false
            );

            safely(()=>comms.refresh());

            return changed;
        }

        function snapshot(){
            return {
                mission:session
                    ?session.evidence.mission:null,
                started:Boolean(session && session.started),
                completed:Boolean(session && session.completed),
                modal:busy(),
                progress:progress.snapshot()
            };
        }

        return Object.freeze({
            deploy,
            started,
            complete,
            end,
            reconcile,
            openArchive,
            handleAction,
            setCommunications,
            resetNotifications,
            communicationsEnabled:
                ()=>progress.communicationsEnabled(),
            refresh:()=>comms.refresh(),
            busy,
            snapshot
        });
    }

    const api=Object.freeze({createRuntime});

    if(typeof module==='object' && module.exports){
        module.exports=api;
    }else{
        root.CI_NARRATIVE_RUNTIME=api;
    }
})(typeof globalThis!=='undefined'?globalThis:this);