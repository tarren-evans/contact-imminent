/* CONTACT IMMINENT // ECLIPSE
 * CI158 DEV20 // TARGET DURABILITY
 * Independent bounded damage authority.
 * No DOM, timers, storage or scoring ownership.
 */
(function(global){
    'use strict';

    const HULL=Object.freeze({
        DRONE:20,
        FIGHTER:60,
        INTERCEPTOR:90,
        RECON:40,
        CYBER:50,
        TRANSPORT:120,
        SATELLITE:80
    });

    const DAMAGE=Object.freeze({
        GUNS:10,
        MISSILES:60
    });

    const CONFIG=Object.freeze({
        maxContacts:48
    });

    const AFFILIATIONS=Object.freeze([
        'FRIENDLY',
        'NEUTRAL',
        'HOSTILE',
        'IRREGULAR'
    ]);

    const owns=(object,key)=>
        Object.prototype.hasOwnProperty.call(object,key);

    function validContact(contact){
        return Boolean(
            contact &&
            typeof contact.id==='string' &&
            contact.id.trim().length>0 &&
            contact.id.length<=64 &&
            contact.active===true &&
            contact.selectable===true &&
            contact.revealed===true &&
            owns(HULL,contact.entity) &&
            AFFILIATIONS.includes(contact.affiliation) &&
            Number.isFinite(contact.age) &&
            contact.age>=0
        );
    }

    function create(){
        const targets=new Map();

        let suspended=false;
        let lastImpactSequence=0;
        let revision=0;

        const counters={
            registered:0,
            departed:0,
            hits:0,
            damage:0,
            destroyed:0,
            hostileDestroyed:0,
            irregularDestroyed:0,
            friendlyDestroyed:0,
            neutralDestroyed:0
        };

        function reject(reason){
            return Object.freeze({
                accepted:false,
                reason
            });
        }

        function snapshot(target){
            return Object.freeze({
                id:target.id,
                entity:target.entity,
                affiliation:target.affiliation,
                hull:target.hull,
                maxHull:target.maxHull,
                fraction:target.hull/target.maxHull,
                destroyed:target.hull===0,
                revision:target.revision
            });
        }

        function register(contact){
            const target={
                id:contact.id,
                entity:contact.entity,
                affiliation:contact.affiliation,
                age:contact.age,
                hull:HULL[contact.entity],
                maxHull:HULL[contact.entity],
                revision:++revision
            };

            targets.set(target.id,target);
            counters.registered++;

            return target;
        }

        // Synchronize against the authoritative active
        // contact inventory, including off-screen contacts.
        function reconcile(list){
            if(suspended || !Array.isArray(list) ||
               list.length>CONFIG.maxContacts){
                return false;
            }

            const active=new Map();

            for(const contact of list){
                if(!validContact(contact) ||
                   active.has(contact.id)){
                    return false;
                }

                active.set(contact.id,contact);
            }

            for(const [id,target] of targets){
                const contact=active.get(id);

                if(!contact ||
                   contact.entity!==target.entity ||
                   contact.affiliation!==target.affiliation ||
                   contact.age<target.age){
                    targets.delete(id);
                    counters.departed++;
                    revision++;
                }
            }

            for(const contact of active.values()){
                const target=targets.get(contact.id);

                if(target){
                    target.age=contact.age;
                }else{
                    register(contact);
                }
            }

            return true;
        }

        function get(id){
            const target=targets.get(id);

            return target?snapshot(target):null;
        }

        function applyHit(impact){
            if(suspended)return reject('SUSPENDED');

            if(!impact ||
               impact.type!=='IMPACT' ||
               impact.owner!=='PLAYER' ||
               impact.revealed!==true ||
               !owns(DAMAGE,impact.mode) ||
               typeof impact.contactId!=='string' ||
               typeof impact.projectileId!=='string' ||
               !/^PRJ-[1-9]\d*$/.test(impact.projectileId) ||
               !Number.isSafeInteger(
                   Number(impact.projectileId.slice(4))
               ) ||
               !Number.isSafeInteger(impact.impactSequence) ||
               impact.impactSequence<=0 ||
               !Number.isFinite(impact.x) ||
               !Number.isFinite(impact.y)){
                return reject('INVALID_IMPACT');
            }

            if(impact.impactSequence<=lastImpactSequence){
                return reject('REPLAY');
            }

            const target=targets.get(impact.contactId);

            if(!target)return reject('CONTACT_UNAVAILABLE');

            if(target.hull===0){
                return reject('ALREADY_DESTROYED');
            }

            const before=target.hull;
            const damage=Math.min(before,DAMAGE[impact.mode]);

            target.hull=before-damage;
            target.revision=++revision;

            lastImpactSequence=impact.impactSequence;

            counters.hits++;
            counters.damage+=damage;

            const destroyed=target.hull===0;

            if(destroyed){
                counters.destroyed++;
                counters[target.affiliation.toLowerCase()+'Destroyed']++;
            }

            return Object.freeze({
                accepted:true,
                contactId:target.id,
                projectileId:impact.projectileId,
                impactSequence:impact.impactSequence,
                mode:impact.mode,
                affiliation:target.affiliation,
                entity:target.entity,
                before,
                damage,
                hull:target.hull,
                maxHull:target.maxHull,
                destroyed,
                target:snapshot(target)
            });
        }

        function status(){
            return Object.freeze({
                suspended,
                tracked:targets.size,
                revision,
                lastImpactSequence,
                counters:Object.freeze({...counters}),
                targets:Object.freeze(
                    Array.from(targets.values(),snapshot)
                )
            });
        }

        function suspend(){
            suspended=true;
        }

        function resume(){
            suspended=false;
        }

        function reset(){
            targets.clear();

            suspended=false;
            lastImpactSequence=0;
            revision=0;

            for(const key of Object.keys(counters)){
                counters[key]=0;
            }

            return status();
        }

        return Object.freeze({
            reconcile,
            get,
            applyHit,
            status,
            suspend,
            resume,
            reset
        });
    }

    global.CIEclipseDurability=Object.freeze({
        create,
        hull:HULL,
        damage:DAMAGE,
        config:CONFIG
    });

})(globalThis);