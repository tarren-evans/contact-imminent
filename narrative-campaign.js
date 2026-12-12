/* CONTACT IMMINENT // NARRATIVE CAMPAIGN AUTHORITY
 * Explicit integration boundary.
 * Never writes existing campaign completion keys.
 */
(function(root){
    'use strict';

    const MISSIONS=Object.freeze([
        ...Array.from({length:6},(_,chapter)=>
            Array.from({length:5},(_,mission)=>
                String(chapter+1).padStart(2,'0')+'-'+
                String(mission+1).padStart(2,'0')
            )
        ).flat(),
        '07-01'
    ]);

    function completionKey(mission){
        if(!MISSIONS.includes(mission)) return null;

        if(mission==='01-05'){
            return 'ci-c01-complete';
        }

        return 'ci-c'+mission+'-complete';
    }

    function createCampaign(options){
        options=options||{};

        const runtime=options.runtime;
        const storage=options.storage;
        const authority=options.authority;

        if(!runtime ||
           !storage ||
           typeof storage.getItem!=='function' ||
           typeof authority!=='function'){
            throw new Error('Campaign authority unavailable');
        }

        let active=null;
        let serial=0;

        function evidence(mission,event){
            if(!MISSIONS.includes(mission)) return null;

            let state;

            try{
                state=authority(mission,event);
            }catch(error){
                return null;
            }

            if(!state ||
               state.mode!=='campaign' ||
               state.authorized!==true ||
               state.simulated!==false ||
               state.developer!==false ||
               state.bypass!==false){
                return null;
            }

            return {
                mission,
                event,
                mode:'campaign',
                authorized:true,
                simulated:false,
                developer:false,
                bypass:false
            };
        }

        function persisted(mission){
            const key=completionKey(mission);

            if(!key) return false;

            try{
                return storage.getItem(key)==='1';
            }catch(error){
                return false;
            }
        }

        function once(callback){
            let called=false;

            return ()=>{
                if(called) return;
                called=true;

                if(typeof callback==='function'){
                    callback();
                }
            };
        }

        function deploy(mission,continuation){
            const next=once(continuation);

            if(runtime.busy()) return false;

            end();

            const proof=evidence(mission,'deployment');

            if(!proof){
                next();
                return false;
            }

            active={
                mission,
                id:++serial,
                started:false,
                completed:false,
                writeObserved:false
            };

            return runtime.deploy(proof,next);
        }

        function started(mission){
            if(!active ||
               active.mission!==mission ||
               active.completed ||
               active.started ||
               runtime.busy()){
                return false;
            }

            if(!evidence(mission,'communication')){
                end();
                return false;
            }

            active.started=true;

            return runtime.started(mission);
        }

        function observeWrite(key,value){
            if(!active ||
               !active.started ||
               active.completed ||
               value!=='1' ||
               key!==completionKey(active.mission)){
                return false;
            }

            if(!evidence(active.mission,'completion') ||
               !persisted(active.mission)){
                return false;
            }

            active.writeObserved=true;
            return true;
        }

        function complete(mission,outcome,continuation){
            const next=once(continuation);

            if(!active ||
               active.mission!==mission ||
               !active.started ||
               active.completed){
                next();
                return false;
            }

            const proof=evidence(mission,'completion');

            if(!proof ||
               !persisted(mission) ||
               outcome!==(
                   mission==='07-01'?'DEFEAT':'VICTORY'
               ) ||
               (!active.writeObserved &&
                mission!=='07-01')){
                end();
                next();
                return false;
            }

            active.completed=true;

            return runtime.complete(
                Object.assign(proof,{
                    persisted:true,
                    outcome
                }),
                next
            );
        }

        function end(){
            active=null;
            runtime.end();
        }

        function reconcile(){
            const proof=evidence('01-01','reconciliation');

            if(!proof) return null;

            return runtime.reconcile({
                source:'persisted-campaign',
                authorized:true,
                simulated:false,
                developer:false,
                bypass:false,
                completed:MISSIONS.filter(persisted)
            });
        }

        function snapshot(){
            return active?Object.assign({},active):null;
        }

        return Object.freeze({
            deploy,
            started,
            observeWrite,
            complete,
            end,
            reconcile,
            snapshot
        });
    }

    const api=Object.freeze({
        MISSIONS,
        completionKey,
        createCampaign
    });

    if(typeof module==='object' && module.exports){
        module.exports=api;
    }else{
        root.CI_NARRATIVE_CAMPAIGN=api;
    }
})(typeof globalThis!=='undefined'?globalThis:this);