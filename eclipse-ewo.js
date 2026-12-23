/* CONTACT IMMINENT // ECLIPSE
 * DEV21 // FICTIONAL ELECTRONIC WARFARE DEFENSE
 * Independent frame-driven arcade defensive authority.
 * No DOM, timers, storage, damage or controller polling.
 */
(function(global){
    'use strict';

    const CONFIG=Object.freeze({
        cooldown:8,
        suppressionDuration:5,
        pulseDuration:.85,
        interferenceRadiusMultiplier:2,
        movementMultiplier:.50,
        interferenceDuration:5,
        maxDelta:.05,
        maxContacts:48,
        maxProjectiles:48
    });

    const ENEMIES=new Set(['HOSTILE','IRREGULAR']);
    const ARMED=new Set(['FIGHTER','INTERCEPTOR','DRONE','CYBER']);

    function finite(v){
        return Number.isFinite(v);
    }

    function validId(id){
        return typeof id==='string' &&
            id.length>0 &&
            id.length<=64 &&
            id.trim()===id;
    }

    function validGeometry(g,w,h){
        return Boolean(
            g && finite(w) && finite(h) &&
            w>=2 && h>=2 &&
            finite(g.pixelX) && finite(g.pixelY) &&
            finite(g.radiusPixels) &&
            g.pixelX>=0 && g.pixelX<=w &&
            g.pixelY>=0 && g.pixelY<=h &&
            g.radiusPixels>0 &&
            g.radiusPixels<=Math.min(w,h)
        );
    }

    function visible(p){
        return Boolean(
            p && finite(p.x) && finite(p.y) &&
            p.x>=0 && p.x<=1 &&
            p.y>=0 && p.y<=1
        );
    }

    function inside(p,g,w,h){
        if(!visible(p))return false;

        const dx=p.x*w-g.pixelX;
        const dy=p.y*h-g.pixelY;

        return dx*dx+dy*dy<=
            g.radiusPixels*g.radiusPixels;
    }

    function eligibleContact(c){
        return Boolean(
            c && validId(c.id) &&
            c.active===true &&
            c.selectable===true &&
            c.revealed===true &&
            finite(c.age) && c.age>=0 &&
            ENEMIES.has(c.affiliation) &&
            ARMED.has(c.entity) &&
            visible(c)
        );
    }

    function eligibleMissile(p){
        return Boolean(
            p && validId(p.id) &&
            p.owner==='ENEMY' &&
            p.mode==='MISSILES' &&
            ENEMIES.has(p.affiliation) &&
            visible(p)
        );
    }

    function validInventory(list,limit){
        if(!Array.isArray(list) || list.length>limit){
            return false;
        }

        const seen=new Set();

        for(const item of list){
            if(!item || !validId(item.id) ||
               seen.has(item.id)){
                return false;
            }

            seen.add(item.id);
        }

        return true;
    }

    function create(){
        let clock=0;
        let readyAt=0;
        let activeUntil=0;
        let pulseUntil=0;
        let suspended=false;
        let armed=false;
        let cyberUntil=0;
        let cyberSource=null;

        function receiveCyber(id){
            if(suspended||!validId(id)||isSuppressed(id)||cyberUntil>clock+1e-9)return false;
            cyberUntil=clock+5;
            pulseUntil=clock+CONFIG.pulseDuration;
            cyberSource=id;
            return true;
        }
        function cyberActive(){return cyberUntil>clock+1e-9;}

        const suppressed=new Map();
        const degraded=new Map();

        const counters={
            activations:0,
            suppressionSelections:0,
            missileSelections:0,
            degradationSelections:0
        };

        function remaining(until){
            return Math.max(0,until-clock);
        }

        function status(){
            const cooldown=remaining(readyAt);
            const active=remaining(activeUntil);

            return Object.freeze({
                clock,
                cyberRemaining:remaining(cyberUntil),
                cooldown,
                activeRemaining:active,
                pulseRemaining:remaining(pulseUntil),
                phase:active>1e-9
                    ? 'ACTIVE'
                    : cooldown>1e-9
                        ? 'RECHARGING'
                        : 'READY',
                suspended,
                armed,
                suppressedIds:Object.freeze(
                    [...suppressed.keys()]
                ),
                degradedIds:Object.freeze(
                    [...degraded.keys()]
                ),
                counters:Object.freeze({...counters})
            });
        }

        function step(dt){
            if(suspended || !finite(dt) || dt<=0){
                return status();
            }

            clock+=Math.min(dt,CONFIG.maxDelta);

            for(const authority of [suppressed,degraded]){
                for(const [id,until] of authority){
                    if(until-clock<=1e-9){
                        authority.delete(id);
                    }
                }
            }

            return status();
        }

        function rejected(reason){
            return Object.freeze({
                accepted:false,
                reason,
                suppressedIds:Object.freeze([]),
                degradedIds:Object.freeze([]),
                missileIds:Object.freeze([])
            });
        }

        function activate(geometry,width,height,
                          contacts,projectiles){

            if(suspended)return rejected('SUSPENDED');

            if(readyAt-clock>1e-9){
                return rejected('COOLDOWN');
            }

            if(!validGeometry(geometry,width,height)){
                return rejected('INVALID_GEOMETRY');
            }

            if(!validInventory(
                contacts,CONFIG.maxContacts
            ) || !validInventory(
                projectiles,CONFIG.maxProjectiles
            )){
                return rejected('INVALID_INVENTORY');
            }

            const selectedContacts=[];
            const selectedDegraded=[];

            const outerGeometry={
                pixelX:geometry.pixelX,
                pixelY:geometry.pixelY,
                radiusPixels:geometry.radiusPixels*
                    CONFIG.interferenceRadiusMultiplier
            };
            const selectedMissiles=[];

            for(const c of contacts){
                if(!eligibleContact(c))continue;

                if(inside(c,geometry,width,height)){
                    selectedContacts.push(c.id);
                }

                if(inside(c,outerGeometry,width,height)){
                    selectedDegraded.push(c.id);
                }
            }

            for(const p of projectiles){
                if(eligibleMissile(p) &&
                   inside(p,geometry,width,height)){
                    selectedMissiles.push(p.id);
                }
            }

            readyAt=clock+CONFIG.cooldown;
            activeUntil=clock+CONFIG.suppressionDuration;
            pulseUntil=clock+CONFIG.pulseDuration;

            suppressed.clear();

            for(const id of selectedContacts){
                suppressed.set(id,activeUntil);
            }

            degraded.clear();

            for(const id of selectedDegraded){
                degraded.set(
                    id,clock+CONFIG.interferenceDuration
                );
            }

            if(selectedContacts.includes(cyberSource)){cyberUntil=0;cyberSource=null;}
            counters.activations++;
            counters.degradationSelections+=
                selectedDegraded.length;
            counters.suppressionSelections+=
                selectedContacts.length;
            counters.missileSelections+=
                selectedMissiles.length;

            return Object.freeze({
                accepted:true,
                suppressedIds:Object.freeze(selectedContacts),
                degradedIds:Object.freeze(selectedDegraded),
                missileIds:Object.freeze(selectedMissiles),
                geometry:Object.freeze({
                    pixelX:geometry.pixelX,
                    pixelY:geometry.pixelY,
                    radiusPixels:geometry.radiusPixels,
                    outerRadiusPixels:outerGeometry.radiusPixels
                })
            });
        }

        function setInput(held,geometry,width,height,
                          contacts,projectiles){

            if(suspended){
                armed=false;
                return rejected('SUSPENDED');
            }

            if(held!==true){
                armed=true;
                return rejected('NEUTRAL');
            }

            if(!armed){
                return rejected('INPUT_NOT_ARMED');
            }

            // A held button cannot reactivate after cooldown.
            armed=false;

            return activate(
                geometry,width,height,contacts,projectiles
            );
        }

        function isSuppressed(id){
            if(!validId(id))return false;

            const until=suppressed.get(id);

            return finite(until) && until-clock>1e-9;
        }

        function isDegraded(id){
            if(!validId(id))return false;

            const until=degraded.get(id);

            return finite(until) && until-clock>1e-9;
        }

        function movementMultiplier(id){
            return isDegraded(id)
                ? CONFIG.movementMultiplier : 1;
        }

        function reconcile(contacts){
            if(suspended ||
               !validInventory(contacts,CONFIG.maxContacts)){
                return false;
            }

            const active=new Set(
                contacts.filter(eligibleContact)
                    .map(c=>c.id)
            );

            for(const authority of [suppressed,degraded]){
                for(const id of authority.keys()){
                    if(!active.has(id)){
                        authority.delete(id);
                    }
                }
            }

            return true;
        }

        function suspend(){
            suspended=true;
            armed=false;
            return status();
        }

        function resume(){
            suspended=false;
            armed=false;
            return status();
        }

        function reset(){
            clock=0;
            readyAt=0;
            activeUntil=0;
            pulseUntil=0;
            suspended=false;
            armed=false;

            cyberUntil=0;cyberSource=null;
            suppressed.clear();
            degraded.clear();

            for(const key of Object.keys(counters)){
                counters[key]=0;
            }

            return status();
        }

        return Object.freeze({
            receiveCyber,
            cyberActive,
            activate,
            setInput,
            isSuppressed,
            isDegraded,
            movementMultiplier,
            reconcile,
            step,
            status,
            suspend,
            resume,
            reset
        });
    }

    global.CIEclipseEWO=Object.freeze({
        create,
        config:CONFIG
    });

})(globalThis);