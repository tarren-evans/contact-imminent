/* CONTACT IMMINENT // ECLIPSE
 * DEV20 // FICTIONAL ENEMY PROJECTILES
 * Independent incoming-fire simulation.
 * No DOM, scoring, player damage or controller ownership.
 */
(function(global){
    'use strict';

    const CONFIG=Object.freeze({
        maxDelta:.05,
        maxProjectiles:48,
        gunSpeed:.65,
        missileSpeed:.42,
        gunLifetime:2.5,
        missileLifetime:4.5,
        missileTurnRate:1.4,
        collisionRadius:.035,
        exitMargin:.08
    });

    const TAU=Math.PI*2;

    function finite(v){
        return Number.isFinite(v);
    }

    function visible(p){
        return Boolean(p &&
            finite(p.x) && finite(p.y) &&
            p.x>=0 && p.x<=1 &&
            p.y>=0 && p.y<=1);
    }

    function angleDifference(target,current){
        return ((target-current+Math.PI)%TAU+
            TAU)%TAU-Math.PI;
    }

    function clamp(v,min,max){
        return Math.max(min,Math.min(max,v));
    }

    // Swept relative-motion collision:
    // tests the projectile and moving player over one frame.
    function collision(ax,ay,bx,by,radius){
        const dx=bx-ax;
        const dy=by-ay;
        const a=dx*dx+dy*dy;
        const c=ax*ax+ay*ay-radius*radius;

        if(c<=0)return 0;
        if(a<=1e-12)return null;

        const b=2*(ax*dx+ay*dy);
        const discriminant=b*b-4*a*c;

        if(discriminant<0)return null;

        const t=(-b-Math.sqrt(discriminant))/(2*a);

        return t>=0 && t<=1?t:null;
    }

    function create(){
        let width=2;
        let height=2;
        let viewportReady=false;
        let suspended=false;

        let sequence=0;
        let impactSequence=0;
        let lastRequestSequence=0;

        let previousPlayer=null;
        let projectiles=[];
        let events=[];

        const counters={
            launched:0,
            guns:0,
            missiles:0,
            impacts:0,
            expired:0,
            exited:0,
            rejected:0,
            capacityRejected:0,
            replayRejected:0,
            disrupted:0
        };

        function setViewport(w,h){
            if(!finite(w) || !finite(h) ||
               w<2 || h<2)return false;

            if(width!==w || height!==h){
                previousPlayer=null;
            }

            width=w;
            height=h;
            viewportReady=true;
            return true;
        }

        function status(){
            return Object.freeze({
                suspended,
                projectiles:Object.freeze(
                    projectiles.map(p=>Object.freeze({...p}))
                ),
                events:Object.freeze([...events]),
                counters:Object.freeze({...counters}),
                impactSequence,
                lastRequestSequence
            });
        }

        function reject(reason){
            counters.rejected++;

            return Object.freeze({
                accepted:false,
                reason
            });
        }

        function launch(request){
            if(suspended)return reject('SUSPENDED');
            if(!viewportReady)return reject('VIEWPORT');

            if(!request ||
               request.type!=='ENEMY_FIRE' ||
               request.owner!=='ENEMY' ||
               typeof request.sourceId!=='string' ||
               !request.sourceId.length ||
               !visible(request) ||
               !finite(request.heading) ||
               !['HOSTILE','IRREGULAR'].includes(
                   request.affiliation
               ) ||
               !['FIGHTER','INTERCEPTOR','DRONE']
                   .includes(request.entity) ||
               !['GUNS','MISSILES'].includes(request.mode) ||
               (request.mode==='MISSILES' &&
                request.entity!=='INTERCEPTOR')){
                return reject('INVALID_REQUEST');
            }

            const match=typeof request.requestId==='string'
                ? /^EFR-([1-9]\d*)$/.exec(request.requestId)
                : null;

            const requestSequence=match?Number(match[1]):NaN;

            if(!Number.isSafeInteger(requestSequence)){
                return reject('INVALID_SEQUENCE');
            }

            if(requestSequence<=lastRequestSequence){
                counters.replayRejected++;
                return reject('REPLAY');
            }

            // Scheduler requests are consumed in emission order.
            // A capacity rejection consumes its request too.
            lastRequestSequence=requestSequence;

            if(projectiles.length>=CONFIG.maxProjectiles){
                counters.capacityRejected++;
                return reject('CAPACITY');
            }

            const missile=request.mode==='MISSILES';

            const p={
                id:'EPR-'+String(++sequence),
                requestId:request.requestId,
                owner:'ENEMY',
                sourceId:request.sourceId,
                affiliation:request.affiliation,
                entity:request.entity,
                mode:request.mode,
                x:request.x,
                y:request.y,
                heading:angleDifference(request.heading,0),
                speed:missile
                    ?CONFIG.missileSpeed
                    :CONFIG.gunSpeed,
                lifetime:missile
                    ?CONFIG.missileLifetime
                    :CONFIG.gunLifetime,
                age:0
            };

            projectiles.push(p);

            counters.launched++;

            if(missile)counters.missiles++;
            else counters.guns++;

            return Object.freeze({
                accepted:true,
                projectile:Object.freeze({...p})
            });
        }

        function disruptMissiles(ids){
            const removed=[];

            function result(accepted,reason){
                return Object.freeze({
                    accepted,
                    reason,
                    count:removed.length,
                    removedIds:Object.freeze([...removed])
                });
            }

            if(suspended)return result(false,'SUSPENDED');
            if(!viewportReady)return result(false,'VIEWPORT');

            if(!Array.isArray(ids) ||
               ids.length>CONFIG.maxProjectiles){
                return result(false,'INVALID_IDS');
            }

            const selected=new Set();

            for(const id of ids){
                if(typeof id!=='string' ||
                   !/^EPR-[1-9]\d*$/.test(id) ||
                   !Number.isSafeInteger(Number(id.slice(4))) ||
                   selected.has(id)){
                    return result(false,'INVALID_IDS');
                }

                selected.add(id);
            }

            if(selected.size===0){
                return result(true,'NO_SELECTION');
            }

            projectiles=projectiles.filter(p=>{
                const eligible=
                    selected.has(p.id) &&
                    p.owner==='ENEMY' &&
                    p.mode==='MISSILES' &&
                    p.entity==='INTERCEPTOR' &&
                    (p.affiliation==='HOSTILE' ||
                     p.affiliation==='IRREGULAR');

                if(!eligible)return true;

                removed.push(p.id);
                return false;
            });

            counters.disrupted+=removed.length;

            return result(true,'COMPLETE');
        }

        function step(dt,player){
            events=[];

            if(suspended ||
               !viewportReady ||
               !finite(dt) ||
               dt<=0 ||
               !visible(player)){
                return status();
            }

            const delta=Math.min(dt,CONFIG.maxDelta);
            const shortSide=Math.min(width,height);
            const radius=shortSide*CONFIG.collisionRadius;

            const startPlayer=previousPlayer||player;
            const remaining=[];

            for(const p of projectiles){
                const travelTime=Math.min(
                    delta,
                    Math.max(0,p.lifetime-p.age)
                );

                if(travelTime<=0){
                    counters.expired++;
                    continue;
                }

                if(p.mode==='MISSILES'){
                    const dx=(player.x-p.x)*width;
                    const dy=(player.y-p.y)*height;

                    if(Math.hypot(dx,dy)>1e-9){
                        const desired=Math.atan2(dy,dx);
                        const maxTurn=
                            CONFIG.missileTurnRate*travelTime;

                        p.heading=angleDifference(
                            p.heading+clamp(
                                angleDifference(
                                    desired,p.heading
                                ),
                                -maxTurn,maxTurn
                            ),0
                        );
                    }
                }

                const oldX=p.x;
                const oldY=p.y;

                const distance=
                    p.speed*shortSide*travelTime;

                const nextX=oldX+
                    Math.cos(p.heading)*distance/width;

                const nextY=oldY+
                    Math.sin(p.heading)*distance/height;

                const fraction=travelTime/delta;

                const endPlayerX=startPlayer.x+
                    (player.x-startPlayer.x)*fraction;

                const endPlayerY=startPlayer.y+
                    (player.y-startPlayer.y)*fraction;

                const hit=collision(
                    (oldX-startPlayer.x)*width,
                    (oldY-startPlayer.y)*height,
                    (nextX-endPlayerX)*width,
                    (nextY-endPlayerY)*height,
                    radius
                );

                if(hit!==null){
                    events.push(Object.freeze({
                        type:'PLAYER_IMPACT',
                        owner:'ENEMY',
                        projectileId:p.id,
                        sourceId:p.sourceId,
                        mode:p.mode,
                        impactSequence:++impactSequence,
                        x:oldX+(nextX-oldX)*hit,
                        y:oldY+(nextY-oldY)*hit
                    }));

                    counters.impacts++;
                    continue;
                }

                p.x=nextX;
                p.y=nextY;
                p.age+=travelTime;

                if(p.age+1e-9>=p.lifetime){
                    counters.expired++;
                    continue;
                }

                const margin=CONFIG.exitMargin;

                if(p.x < -margin ||
                   p.x > 1+margin ||
                   p.y < -margin ||
                   p.y > 1+margin){
                    counters.exited++;
                    continue;
                }

                remaining.push(p);
            }

            projectiles=remaining;

            previousPlayer={
                x:player.x,
                y:player.y
            };

            return status();
        }

        function suspend(){
            suspended=true;
            projectiles=[];
            events=[];
            previousPlayer=null;
        }

        function resume(){
            suspended=false;
            previousPlayer=null;
        }

        function reset(){
            suspended=false;
            projectiles=[];
            events=[];
            previousPlayer=null;
            sequence=0;
            impactSequence=0;
            lastRequestSequence=0;

            for(const key of Object.keys(counters)){
                counters[key]=0;
            }

            return status();
        }

        return Object.freeze({
            setViewport,
            launch,
            disruptMissiles,
            step,
            status,
            suspend,
            resume,
            reset
        });
    }

    global.CIEclipseEnemyProjectiles=Object.freeze({
        create,
        config:CONFIG
    });

})(globalThis);