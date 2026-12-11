/* CONTACT IMMINENT // ECLIPSE
 * CI158 BATCH04 // FICTIONAL ARCADE WEAPON SYSTEMS
 * Independent frame-driven gameplay simulation.
 * No DOM, timers, persistence or controller ownership.
 */
(function(global){
    'use strict';

    const MODES = Object.freeze([
        'GUNS',
        'MISSILES',
        'CYBER'
    ]);

    const CONFIG = Object.freeze({
        maxDelta: 0.05,
        maxProjectiles: 64,
        gunSpeed: 1.8,
        missileSpeed: 0.9,
        gunCooldown: 0.20,
        gunHalfSpacing: 1/90,
        missileCooldown: 0.85,
        gunLifetime: 1.5,
        missileLifetime: 3.0,
        collisionRadius: 0.022,
        exitMargin: 0.06
    });

    function validContact(c){
        return Boolean(
            c &&
            typeof c.id === 'string' &&
            c.id.length &&
            c.active === true &&
            Number.isFinite(c.x) &&
            Number.isFinite(c.y) &&
            c.x >= 0 && c.x <= 1 &&
            c.y >= 0 && c.y <= 1
        );
    }

    function segmentHit(ax,ay,bx,by,cx,cy,radius){
        const dx = bx-ax;
        const dy = by-ay;
        const lengthSquared = dx*dx+dy*dy;

        const t = lengthSquared > 0
            ? Math.max(0,Math.min(1,
                ((cx-ax)*dx+(cy-ay)*dy)/lengthSquared
            ))
            : 0;

        return Math.hypot(
            ax+t*dx-cx,
            ay+t*dy-cy
        ) <= radius ? t : null;
    }

    function create(){
        let width = 2;
        let height = 2;
        let mode = 'GUNS';
        let suspended = false;
        let sequence = 0;
        let impactSequence = 0;
        let projectiles = [];
        let lastEvents = [];

        const cooldowns = {
            GUNS: 0,
            MISSILES: 0
        };

        const counters = {
            launched: 0,
            gunShots: 0,
            missileShots: 0,
            impacts: 0,
            unknownImpacts: 0,
            missed: 0,
            cancelled: 0
        };

        function reject(reason){
            return Object.freeze({
                accepted: false,
                reason
            });
        }

        function setViewport(w,h){
            if(!Number.isFinite(w) ||
               !Number.isFinite(h) ||
               w < 2 || h < 2){
                return false;
            }

            width = w;
            height = h;
            return true;
        }

        function setMode(next){
            if(suspended || !MODES.includes(next)){
                return false;
            }

            mode = next;
            return true;
        }

        function cycleMode(){
            if(suspended)return mode;

            mode = MODES[
                (MODES.indexOf(mode)+1)%MODES.length
            ];

            return mode;
        }

        function snapshot(p){
            return Object.freeze({
                ...p,
                pixelX: p.x*width,
                pixelY: p.y*height
            });
        }

        function fire(origin,selected=null){
            if(suspended)return reject('SUSPENDED');

            if(mode === 'CYBER'){
                return reject('CYBER_NOT_ENABLED');
            }

            if(!origin ||
               !Number.isFinite(origin.x) ||
               !Number.isFinite(origin.y) ||
               !Number.isFinite(origin.heading) ||
               origin.x < 0 || origin.x > 1 ||
               origin.y < 0 || origin.y > 1){
                return reject('INVALID_ORIGIN');
            }

            if(cooldowns[mode] > 1e-9){
                return reject('COOLDOWN');
            }

            // DEV19: reserve both slots before firing.
            const requiredSlots=mode==='GUNS'?2:1;

            if(projectiles.length+requiredSlots >
               CONFIG.maxProjectiles){
                return reject('CAPACITY');
            }

            if(mode === 'MISSILES'){
                if(!validContact(selected) ||
                   !selected.selectable){
                    return reject('SELECTION_REQUIRED');
                }

                if(!selected.revealed){
                    return reject('ASSESSMENT_REQUIRED');
                }
            }

            const angle = origin.heading*Math.PI/180;

            const projectile = {
                id: 'PRJ-'+String(++sequence),
                mode,
                x: origin.x,
                y: origin.y,
                dx: Math.sin(angle),
                dy: -Math.cos(angle),
                age: 0,
                targetId: mode === 'MISSILES'
                    ? selected.id : null
            };

            // DEV19: paired parallel gun trajectories.
            // Offsets are perpendicular to independent aim
            // and aspect-correct in viewport pixel space.
            const volley=[projectile];

            if(mode==='GUNS'){
                const halfSpacing=
                    Math.min(width,height)*
                    CONFIG.gunHalfSpacing;

                const offsetX=
                    Math.cos(angle)*halfSpacing/width;

                const offsetY=
                    Math.sin(angle)*halfSpacing/height;

                projectile.x=origin.x-offsetX;
                projectile.y=origin.y-offsetY;

                const second={
                    ...projectile,
                    id:'PRJ-'+String(++sequence),
                    x:origin.x+offsetX,
                    y:origin.y+offsetY
                };

                volley.push(second);
            }

            projectiles.push(...volley);

            cooldowns[mode] = mode === 'GUNS'
                ? CONFIG.gunCooldown
                : CONFIG.missileCooldown;

            counters.launched++;

            if(mode === 'GUNS'){
                counters.gunShots++;
            }else{
                counters.missileShots++;
            }

            return Object.freeze({
                accepted: true,
                projectile: snapshot(projectile),
                projectiles: Object.freeze(
                    volley.map(snapshot)
                )
            });
        }

        function event(type,p,contact=null){
            return Object.freeze({
                type,
                owner: 'PLAYER',
                impactSequence:
                    type === 'IMPACT' ||
                    type === 'UNKNOWN_IMPACT'
                        ? ++impactSequence : null,
                projectileId: p.id,
                mode: p.mode,
                contactId: contact ? contact.id : null,
                revealed: contact
                    ? contact.revealed === true : false,
                x: p.x,
                y: p.y
            });
        }

        function step(dt,list=[]){
            lastEvents = [];

            if(suspended ||
               !Number.isFinite(dt) ||
               dt <= 0){
                return status();
            }

            const delta = Math.min(dt,CONFIG.maxDelta);
            const shortSide = Math.min(width,height);
            const radius = CONFIG.collisionRadius*shortSide;

            const contacts = Array.isArray(list)
                ? list.filter(validContact)
                : [];

            for(const key of Object.keys(cooldowns)){
                cooldowns[key] = Math.max(
                    0,cooldowns[key]-delta
                );
            }

            const remaining = [];

            for(const p of projectiles){
                let candidates = contacts;

                if(p.mode === 'MISSILES'){
                    const target = contacts.find(
                        c => c.id === p.targetId &&
                             c.revealed === true
                    );

                    if(!target){
                        counters.missed++;
                        lastEvents.push(event('MISS',p));
                        continue;
                    }

                    candidates = [target];

                    const tx = (target.x-p.x)*width;
                    const ty = (target.y-p.y)*height;
                    const distance = Math.hypot(tx,ty);

                    if(distance > 1e-9){
                        p.dx = tx/distance;
                        p.dy = ty/distance;
                    }
                }

                const speed = p.mode === 'GUNS'
                    ? CONFIG.gunSpeed
                    : CONFIG.missileSpeed;

                const lifetime = p.mode === 'GUNS'
                    ? CONFIG.gunLifetime
                    : CONFIG.missileLifetime;

                const travelTime = Math.min(
                    delta,Math.max(0,lifetime-p.age)
                );

                const ax = p.x*width;
                const ay = p.y*height;
                const bx = ax+p.dx*speed*shortSide*travelTime;
                const by = ay+p.dy*speed*shortSide*travelTime;

                let hit = null;
                let hitTime = Infinity;

                for(const contact of candidates){
                    const t = segmentHit(
                        ax,ay,bx,by,
                        contact.x*width,
                        contact.y*height,
                        radius
                    );

                    if(t !== null &&
                       (t < hitTime ||
                        (t === hitTime &&
                         hit && contact.id < hit.id))){
                        hit = contact;
                        hitTime = t;
                    }
                }

                p.age += travelTime;

                if(hit){
                    p.x = (ax+(bx-ax)*hitTime)/width;
                    p.y = (ay+(by-ay)*hitTime)/height;

                    counters.impacts++;

                    if(!hit.revealed){
                        counters.unknownImpacts++;
                    }

                    lastEvents.push(event(
                        hit.revealed
                            ? 'IMPACT'
                            : 'UNKNOWN_IMPACT',
                        p,hit
                    ));

                    continue;
                }

                p.x = bx/width;
                p.y = by/height;

                const margin = CONFIG.exitMargin;

                if(p.age >= lifetime-1e-9 ||
                   p.x < -margin ||
                   p.x > 1+margin ||
                   p.y < -margin ||
                   p.y > 1+margin){
                    counters.missed++;
                    lastEvents.push(event('MISS',p));
                    continue;
                }

                remaining.push(p);
            }

            projectiles = remaining;
            return status();
        }

        function suspend(){
            suspended = true;
            counters.cancelled += projectiles.length;
            projectiles = [];
            lastEvents = [];
        }

        function resume(){
            suspended = false;
        }

        function reset(){
            mode = 'GUNS';
            suspended = false;
            sequence = 0;
            impactSequence = 0;
            projectiles = [];
            lastEvents = [];

            for(const key of Object.keys(cooldowns)){
                cooldowns[key] = 0;
            }

            for(const key of Object.keys(counters)){
                counters[key] = 0;
            }

            return status();
        }

        function status(){
            return Object.freeze({
                mode,
                suspended,
                cooldowns: Object.freeze({...cooldowns}),
                counters: Object.freeze({...counters}),
                projectiles: Object.freeze(
                    projectiles.map(snapshot)
                ),
                events: Object.freeze([...lastEvents])
            });
        }

        return Object.freeze({
            setViewport,
            setMode,
            cycleMode,
            fire,
            step,
            suspend,
            resume,
            reset,
            status
        });
    }

    global.CIEclipseWeapons = Object.freeze({
        create,
        modes: MODES,
        config: CONFIG
    });

})(globalThis);