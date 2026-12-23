/* CONTACT IMMINENT // ECLIPSE
 * DEV20 // FICTIONAL ENEMY OFFENSIVE SCHEDULER
 * Frame-driven arcade attack requests.
 * No projectile, damage, DOM or controller ownership.
 */
(function(global){
    'use strict';

    const CONFIG=Object.freeze({
        maxDelta:.05,
        maxTracked:48,
        maxRequestsPerFrame:2,
        entryDelay:1.5,
        resumeDelay:1.0,
        minimumRange:.08,
        minimumInterval:.35
    });

    const PROFILES=Object.freeze({
        FIGHTER:Object.freeze({
            gunCooldown:2.8,
            gunRange:.65,
            missileCooldown:0,
            missileRange:0
        }),
        INTERCEPTOR:Object.freeze({
            gunCooldown:2.2,
            gunRange:.75,
            missileCooldown:9,
            missileRange:1.10
        }),
        CYBER:Object.freeze({gunCooldown:12,gunRange:.85,missileCooldown:0,missileRange:0}),
        DRONE:Object.freeze({
            gunCooldown:3.8,
            gunRange:.45,
            missileCooldown:0,
            missileRange:0
        })
    });

    const PHASES=Object.freeze({
        PATROL:1,
        ELEVATED:.85,
        CONTESTED:.70
    });

    function visible(c){
        return Boolean(c &&
            Number.isFinite(c.x) &&
            Number.isFinite(c.y) &&
            c.x>=0 && c.x<=1 &&
            c.y>=0 && c.y<=1);
    }

    function eligible(c){
        return Boolean(c &&
            typeof c.id==='string' &&
            c.id.length>0 &&
            c.active===true &&
            c.selectable===true &&
            c.revealed===true &&
            Number.isFinite(c.age) &&
            c.age>=0 &&
            (c.affiliation==='HOSTILE' ||
             c.affiliation==='IRREGULAR') &&
            Object.prototype.hasOwnProperty.call(
                PROFILES,c.entity
            ));
    }

    function fraction(id){
        let hash=2166136261;

        for(let i=0;i<id.length;i++){
            hash=Math.imul(
                hash^id.charCodeAt(i),16777619
            );
        }

        return (hash>>>0)/4294967296;
    }

    function create(){
        let width=2;
        let height=2;
        let viewportReady=false;
        let clock=0;
        let sequence=0;
        let suspended=false;
        let readyAt=0;
        let nextAttackAt=0;
        let requests=[];

        const tracked=new Map();

        const counters={
            requested:0,
            guns:0,
            missiles:0,
            cyber:0,
            removed:0
        };

        function setViewport(w,h){
            if(!Number.isFinite(w) ||
               !Number.isFinite(h) ||
               w<2 || h<2)return false;

            width=w;
            height=h;
            viewportReady=true;
            return true;
        }

        function status(){
            return Object.freeze({
                clock,
                suspended,
                tracked:tracked.size,
                requests:Object.freeze([...requests]),
                counters:Object.freeze({...counters})
            });
        }

        function step(dt,list=[],player=null,phase='PATROL',isSuppressed=null){
            requests=[];

            if(suspended ||
               !viewportReady ||
               !Number.isFinite(dt) ||
               dt<=0 ||
               !visible(player)){
                return status();
            }

            clock+=Math.min(dt,CONFIG.maxDelta);

            const contacts=Array.isArray(list)?list:[];
            const live=new Map();

            for(const c of contacts){
                if(eligible(c) &&
                   live.size<CONFIG.maxTracked){
                    live.set(c.id,c);
                }
            }

            for(const id of tracked.keys()){
                if(!live.has(id)){
                    tracked.delete(id);
                    counters.removed++;
                }
            }

            const candidates=[];
            const shortSide=Math.min(width,height);

            const multiplier=
                Object.prototype.hasOwnProperty.call(
                    PHASES,phase
                )?PHASES[phase]:1;

            for(const c of live.values()){
                let state=tracked.get(c.id);

                if(!state ||
                   c.age+1e-9<state.age ||
                   c.entity!==state.entity ||
                   c.affiliation!==state.affiliation){
                    state={
                        age:c.age,
                        entity:c.entity,
                        affiliation:c.affiliation,
                        visibleSince:null,
                        gunAt:0,
                        missileAt:0
                    };

                    tracked.set(c.id,state);
                }

                state.age=c.age;

                if(!visible(c)){
                    state.visibleSince=null;
                    continue;
                }

                const jitter=fraction(c.id);

                if(state.visibleSince===null){
                    state.visibleSince=clock;

                    state.gunAt=Math.max(
                        state.gunAt,
                        clock+CONFIG.entryDelay+jitter
                    );

                    state.missileAt=Math.max(
                        state.missileAt,
                        clock+3+jitter*2
                    );
                }

                // EWO excludes attack requests without removing
                // the contact or resetting its tracking state.
                if(typeof isSuppressed==='function' &&
                   isSuppressed(c.id)===true){
                    continue;
                }

                if(clock<readyAt ||
                   clock<nextAttackAt ||
                   clock-state.visibleSince<
                       CONFIG.entryDelay-1e-9){
                    continue;
                }

                const dx=(player.x-c.x)*width;
                const dy=(player.y-c.y)*height;
                const distance=Math.hypot(dx,dy)/shortSide;

                if(distance<CONFIG.minimumRange)continue;

                const profile=PROFILES[c.entity];

                let mode=null;
                let due=0;

                if(profile.missileCooldown>0 &&
                   distance<=profile.missileRange &&
                   clock+1e-9>=state.missileAt){
                    mode='MISSILES';
                    due=state.missileAt;
                }else if(distance<=profile.gunRange &&
                         clock+1e-9>=state.gunAt){
                    mode=c.entity==='CYBER'?'CYBER':'GUNS';
                    due=state.gunAt;
                }

                if(!mode)continue;

                candidates.push({
                    c,state,profile,mode,due,
                    heading:Math.atan2(dy,dx),
                    distance,jitter
                });
            }

            // Oldest ready request first, with deterministic
            // distance and ID tie-breaking.
            candidates.sort((a,b)=>
                a.due-b.due ||
                a.distance-b.distance ||
                (a.c.id<b.c.id?-1:a.c.id>b.c.id?1:0)
            );

            for(const item of candidates){
                if(requests.length>=CONFIG.maxRequestsPerFrame ||
                   clock<nextAttackAt)break;

                const {c,state,profile,mode,heading,jitter}=item;

                requests.push(Object.freeze({
                    type:'ENEMY_FIRE',
                    requestId:'EFR-'+String(++sequence),
                    owner:'ENEMY',
                    sourceId:c.id,
                    affiliation:c.affiliation,
                    entity:c.entity,
                    mode,
                    x:c.x,
                    y:c.y,
                    heading
                }));

                counters.requested++;

                if(mode==='CYBER'){
                    counters.cyber++;
                    state.gunAt=clock+12;
                }else if(mode==='GUNS'){
                    counters.guns++;

                    state.gunAt=clock+
                        profile.gunCooldown*
                        multiplier*(.9+jitter*.2);
                }else{
                    counters.missiles++;

                    state.missileAt=clock+
                        profile.missileCooldown*
                        multiplier*(.9+jitter*.2);

                    state.gunAt=Math.max(
                        state.gunAt,clock+.75
                    );
                }

                nextAttackAt=clock+CONFIG.minimumInterval;
            }

            return status();
        }

        function suspend(){
            suspended=true;
            requests=[];
        }

        function resume(){
            if(!suspended)return;
            suspended=false;
            readyAt=clock+CONFIG.resumeDelay;
        }

        function reset(){
            clock=0;
            sequence=0;
            suspended=false;
            readyAt=0;
            nextAttackAt=0;
            requests=[];
            tracked.clear();

            for(const key of Object.keys(counters)){
                counters[key]=0;
            }

            return status();
        }

        return Object.freeze({
            setViewport,
            step,
            status,
            suspend,
            resume,
            reset
        });
    }

    global.CIEclipseEnemyOffense=Object.freeze({
        create,
        config:CONFIG,
        profiles:PROFILES,
        phases:PHASES
    });

})(globalThis);