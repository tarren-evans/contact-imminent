/* CONTACT IMMINENT // ECLIPSE
 * CI158 BATCH04 // WEAPON-AWARE TRIGGER ARBITRATION
 * Independent controller gesture state machine.
 * No timers, polling, DOM or persistence.
 */
(function(global){
    'use strict';

    const WEAPONS = Object.freeze([
        'GUNS','MISSILES','CYBER'
    ]);

    function create(){
        let armed = false;
        let mode = 'IDLE';
        let selectedId = null;
        let cancelled = false;
        let weaponMode = null;
        let freeFire = false;

        function clearGesture(){
            mode = 'IDLE';
            selectedId = null;
            cancelled = false;
            weaponMode = null;
            freeFire = false;
        }

        function suspend(){
            armed = false;
            clearGesture();
        }

        function status(){
            return Object.freeze({
                armed,
                mode,
                selectedId,
                cancelled,
                dualActive: mode === 'DUAL',
                weaponMode,
                freeFire
            });
        }

        function update(
            left,right,selection=null,weapon=null
        ){
            if(typeof left !== 'boolean' ||
               typeof right !== 'boolean' ||
               (weapon !== null &&
                !WEAPONS.includes(weapon))){
                suspend();
                return null;
            }

            const currentId =
                typeof selection === 'string' &&
                selection.length > 0
                    ? selection : null;

            if(!armed){
                if(!left && !right){
                    armed = true;
                    clearGesture();
                }

                return null;
            }

            if(mode === 'DUAL'){
                if(!left && !right){
                    clearGesture();
                }

                return null;
            }

            if(left && right){
                mode = 'DUAL';
                selectedId = null;
                cancelled = true;
                weaponMode = null;
                freeFire = false;
                return null;
            }

            if(mode === 'IDLE'){
                if(left || right){
                    mode = left
                        ? 'CLEAR' : 'INTERCEPT';

                    weaponMode = right ? weapon : null;

                    freeFire =
                        mode === 'INTERCEPT' &&
                        weaponMode === 'GUNS';

                    selectedId = freeFire
                        ? null : currentId;

                    cancelled =
                        !freeFire &&
                        selectedId === null;
                }

                return null;
            }

            if(!freeFire &&
               currentId !== selectedId){
                cancelled = true;
            }

            if(mode === 'INTERCEPT' &&
               weapon !== weaponMode){
                cancelled = true;
            }

            const ownDown =
                mode === 'CLEAR' ? left : right;

            const otherDown =
                mode === 'CLEAR' ? right : left;

            if(otherDown){
                mode = 'DUAL';
                selectedId = null;
                cancelled = true;
                weaponMode = null;
                freeFire = false;
                return null;
            }

            if(ownDown){
                return null;
            }

            let result = null;

            if(!cancelled &&
               (freeFire || selectedId !== null)){
                const action = {
                    action: mode,
                    id: selectedId
                };

                if(weaponMode !== null){
                    action.weapon = weaponMode;
                }

                result = Object.freeze(action);
            }

            clearGesture();

            return result;
        }

        function reset(){
            suspend();
            return status();
        }

        return Object.freeze({
            update,
            suspend,
            reset,
            status
        });
    }

    global.CIEclipseTriggers = Object.freeze({
        create
    });

})(globalThis);