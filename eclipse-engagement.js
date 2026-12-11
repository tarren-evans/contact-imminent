/* CONTACT IMMINENT // ECLIPSE
 * CI158 BATCH04 // ENGAGEMENT AND DISPOSITION
 * Independent fictional gameplay decision engine.
 * No DOM, timers, storage or controller ownership.
 */
(function(global){
    'use strict';

    const POLICY = Object.freeze({
        FRIENDLY: 'CLEAR',
        NEUTRAL: 'CLEAR',
        HOSTILE: 'INTERCEPT',
        IRREGULAR: 'INTERCEPT'
    });

    const ACTIONS = Object.freeze([
        'CLEAR',
        'INTERCEPT'
    ]);

    function create(contacts,targeting,durability=null){
        if(!contacts ||
           typeof contacts.get !== 'function' ||
           typeof contacts.resolve !== 'function' ||
           typeof contacts.status !== 'function'){
            throw new Error(
                'Engagement requires contact engine'
            );
        }

        if(!targeting ||
           typeof targeting.status !== 'function' ||
           typeof targeting.updateContacts !== 'function'){
            throw new Error(
                'Engagement requires targeting engine'
            );
        }

        if(durability!==null &&
           (!durability ||
            typeof durability.applyHit!=='function' ||
            typeof durability.reconcile!=='function' ||
            typeof durability.get!=='function')){
            throw new Error('Invalid durability authority');
        }

        let suspended = false;
        let lastResult = null;

        const counters = {
            decisions: 0,
            correct: 0,
            incorrect: 0,
            cleared: 0,
            intercepted: 0,
            friendly: 0,
            neutral: 0,
            hostile: 0,
            irregular: 0
        };

        function rejected(reason){
            return Object.freeze({
                accepted: false,
                reason
            });
        }

        function inspect(action){
            if(suspended){
                return rejected('SUSPENDED');
            }

            if(!ACTIONS.includes(action)){
                return rejected('INVALID_ACTION');
            }

            const state = targeting.status();
            const id = state.selectedId;

            if(typeof id !== 'string' ||
               !id.length){
                return rejected('NO_SELECTION');
            }

            if(!state.eligibleIds.includes(id)){
                return rejected('OUT_OF_RANGE');
            }

            const contact = contacts.get(id);

            if(!contact ||
               !contact.active ||
               !contact.selectable){
                return rejected('CONTACT_UNAVAILABLE');
            }

            if(!contact.revealed){
                return rejected('ASSESSMENT_REQUIRED');
            }

            if(!Object.prototype.hasOwnProperty.call(
                POLICY,contact.affiliation
            )){
                return rejected('INVALID_AFFILIATION');
            }

            const geometry = state.collection;

            if(!geometry ||
               !Number.isFinite(geometry.pixelX) ||
               !Number.isFinite(geometry.pixelY) ||
               !Number.isFinite(geometry.radiusPixels) ||
               geometry.radiusPixels <= 0 ||
               !Number.isFinite(contact.pixelX) ||
               !Number.isFinite(contact.pixelY) ||
               contact.x < 0 || contact.x > 1 ||
               contact.y < 0 || contact.y > 1){
                return rejected('INVALID_GEOMETRY');
            }

            const distance = Math.hypot(
                contact.pixelX - geometry.pixelX,
                contact.pixelY - geometry.pixelY
            );

            if(distance > geometry.radiusPixels + 1e-9){
                return rejected('OUT_OF_RANGE');
            }

            return Object.freeze({
                accepted: true,
                id,
                action,
                correct: POLICY[contact.affiliation] === action,
                affiliation: contact.affiliation,
                entity: contact.entity,
                distance,
                disposition: action === 'CLEAR'
                    ? 'CLEARED'
                    : 'INTERCEPTED'
            });
        }

        function engage(action){
            return commitDecision(inspect(action));
        }

        function resolveImpact(impact){
            if(suspended){
                return rejected('SUSPENDED');
            }

            if(!impact ||
               typeof impact !== 'object'){
                return rejected('INVALID_IMPACT');
            }

            if(impact.type === 'UNKNOWN_IMPACT'){
                return rejected('ASSESSMENT_REQUIRED');
            }

            if(impact.type !== 'IMPACT' ||
               !['GUNS','MISSILES'].includes(impact.mode) ||
               typeof impact.projectileId !== 'string' ||
               !impact.projectileId.length ||
               typeof impact.contactId !== 'string' ||
               !impact.contactId.length ||
               !Number.isFinite(impact.x) ||
               !Number.isFinite(impact.y)){
                return rejected('INVALID_IMPACT');
            }

            if(impact.revealed !== true){
                return rejected('ASSESSMENT_REQUIRED');
            }

            const contact = contacts.get(
                impact.contactId
            );

            if(!contact ||
               !contact.active ||
               !contact.selectable){
                return rejected('CONTACT_UNAVAILABLE');
            }

            if(!contact.revealed){
                return rejected('ASSESSMENT_REQUIRED');
            }

            if(!Object.prototype.hasOwnProperty.call(
                POLICY,contact.affiliation
            )){
                return rejected('INVALID_AFFILIATION');
            }

            if(!Number.isFinite(contact.x) ||
               !Number.isFinite(contact.y) ||
               contact.x < 0 || contact.x > 1 ||
               contact.y < 0 || contact.y > 1){
                return rejected('INVALID_GEOMETRY');
            }

            let damageResult=null;

            if(durability){
                if(contacts.status().suspended){
                    return rejected('CONTACTS_SUSPENDED');
                }

                if(!durability.reconcile(
                    contacts.status().contacts
                )){
                    return rejected('DURABILITY_SYNC_FAILED');
                }

                damageResult=durability.applyHit(impact);

                if(!damageResult.accepted){
                    return damageResult;
                }

                if(!damageResult.destroyed){
                    return Object.freeze({
                        ...damageResult,
                        terminal:false,
                        source:'PROJECTILE_DAMAGE'
                    });
                }
            }

            const resolution=commitDecision(Object.freeze({
                accepted: true,
                id: contact.id,
                action: 'INTERCEPT',
                correct:
                    POLICY[contact.affiliation] === 'INTERCEPT',
                affiliation: contact.affiliation,
                entity: contact.entity,
                distance: null,
                disposition: 'INTERCEPTED',
                source: 'PROJECTILE',
                weapon: impact.mode,
                projectileId: impact.projectileId
            }));

            if(!durability || !resolution.accepted){
                return resolution;
            }

            durability.reconcile(contacts.status().contacts);

            return Object.freeze({
                ...resolution,
                terminal:true,
                damageResult
            });
        }

        function commitDecision(decision){
            const action = decision.action;

            if(!decision.accepted){
                return decision;
            }

            const resolved = contacts.resolve(
                decision.id,
                decision.disposition
            );

            if(!resolved){
                return rejected('RESOLUTION_REJECTED');
            }

            counters.decisions++;

            if(decision.correct){
                counters.correct++;
            }else{
                counters.incorrect++;
            }

            if(action === 'CLEAR'){
                counters.cleared++;
            }else{
                counters.intercepted++;
            }

            counters[
                decision.affiliation.toLowerCase()
            ]++;

            lastResult = Object.freeze({
                ...decision,
                contact: resolved,
                sequence: counters.decisions
            });

            targeting.updateContacts(
                contacts.status().contacts
            );

            return lastResult;
        }

        function suspend(){
            suspended = true;
        }

        function resume(){
            suspended = false;
        }

        function reset(){
            suspended = false;
            lastResult = null;

            for(const key of Object.keys(counters)){
                counters[key] = 0;
            }

            return status();
        }

        function status(){
            return Object.freeze({
                suspended,
                lastResult,
                counters: Object.freeze({...counters}),
                accuracy: counters.decisions > 0
                    ? counters.correct / counters.decisions
                    : null
            });
        }

        return Object.freeze({
            inspect,
            engage,
            resolveImpact,
            suspend,
            resume,
            reset,
            status
        });
    }

    global.CIEclipseEngagement = Object.freeze({
        create,
        policy: POLICY,
        actions: ACTIONS
    });

})(globalThis);