/* CONTACT IMMINENT // ECLIPSE
 * CI158 DEV20 // PLAYER INTEGRITY
 * Independent frame-driven arcade gameplay state.
 * No DOM, timers, storage or controller ownership.
 */
(function(global){
    'use strict';

    const CONFIG=Object.freeze({
        maxShield:100,
        maxHull:100,
        rechargeDelay:5,
        rechargeRate:10,
        maxDelta:.05,
        gunDamage:8,
        missileDamage:30
    });

    function create(){
        let shield=CONFIG.maxShield;
        let hull=CONFIG.maxHull;
        let rechargeDelay=0;
        let suspended=false;
        let defeated=false;
        let revision=0;
        let lastHit=null;

        let lastImpactSequence=0;

        const counters={
            hits:0,
            shieldDamage:0,
            hullDamage:0,
            shieldRestored:0,
            defeats:0
        };

        function status(){
            return Object.freeze({
                shield,
                hull,
                maxShield:CONFIG.maxShield,
                maxHull:CONFIG.maxHull,
                rechargeDelay,
                suspended,
                defeated,
                revision,
                lastHit,
                lastImpactSequence,
                counters:Object.freeze({...counters})
            });
        }

        function reject(reason){
            return Object.freeze({
                accepted:false,
                reason
            });
        }

        function applyHit(event){
            if(suspended)return reject('SUSPENDED');
            if(defeated)return reject('DEFEATED');

            if(!event ||
               event.type!=='PLAYER_IMPACT' ||
               event.owner!=='ENEMY' ||
               !Number.isSafeInteger(event.impactSequence) ||
               event.impactSequence<=0 ||
               typeof event.projectileId!=='string' ||
               !event.projectileId.trim() ||
               event.projectileId.length>128 ||
               !['GUNS','MISSILES'].includes(event.mode)){
                return reject('INVALID_IMPACT');
            }

            if(event.impactSequence<=lastImpactSequence){
                return reject('DUPLICATE_IMPACT');
            }

            // Consume enemy impacts in producer emission order.
            // Constant memory; no finite hit-history capacity.
            // The projectile producer and integrity reset together.

            const damage=event.mode==='GUNS'
                ? CONFIG.gunDamage
                : CONFIG.missileDamage;

            lastImpactSequence=event.impactSequence;

            const absorbed=Math.min(shield,damage);
            const penetrating=Math.min(
                hull,damage-absorbed
            );

            shield-=absorbed;
            hull-=penetrating;

            rechargeDelay=CONFIG.rechargeDelay;

            counters.hits++;
            counters.shieldDamage+=absorbed;
            counters.hullDamage+=penetrating;

            if(hull<=0){
                hull=0;
                defeated=true;
                counters.defeats++;
            }

            revision++;

            lastHit=Object.freeze({
                accepted:true,
                projectileId:event.projectileId,
                impactSequence:event.impactSequence,
                mode:event.mode,
                damage,
                shieldDamage:absorbed,
                hullDamage:penetrating,
                shield,
                hull,
                defeated,
                sequence:counters.hits
            });

            return lastHit;
        }

        function step(dt){
            if(suspended ||
               defeated ||
               !Number.isFinite(dt) ||
               dt<=0){
                return status();
            }

            let delta=Math.min(dt,CONFIG.maxDelta);

            if(rechargeDelay>0){
                const waiting=Math.min(
                    rechargeDelay,delta
                );

                rechargeDelay=Math.max(
                    0,rechargeDelay-waiting
                );

                if(rechargeDelay<1e-9){
                    rechargeDelay=0;
                }

                delta-=waiting;
            }

            if(delta>1e-9 &&
               rechargeDelay===0 &&
               shield<CONFIG.maxShield){

                const restored=Math.min(
                    CONFIG.maxShield-shield,
                    CONFIG.rechargeRate*delta
                );

                shield+=restored;
                counters.shieldRestored+=restored;
                revision++;
            }

            return status();
        }

        function suspend(){
            suspended=true;
        }

        function resume(){
            suspended=false;
        }

        function reset(){
            shield=CONFIG.maxShield;
            hull=CONFIG.maxHull;
            rechargeDelay=0;
            suspended=false;
            defeated=false;
            lastHit=null;
            lastImpactSequence=0;

            for(const key of Object.keys(counters)){
                counters[key]=0;
            }

            revision++;

            return status();
        }

        return Object.freeze({
            applyHit,
            step,
            suspend,
            resume,
            reset,
            status
        });
    }

    global.CIEclipseIntegrity=Object.freeze({
        create,
        config:CONFIG
    });

})(globalThis);