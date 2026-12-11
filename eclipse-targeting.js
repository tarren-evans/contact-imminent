/* CONTACT IMMINENT // ECLIPSE
 * CI158 BATCH03 // INDEPENDENT TARGETING ENGINE
 * No DOM ownership, timers, storage or controller polling.
 */
(function(global){
    'use strict';

    const CONFIG = Object.freeze({
        initialX: .50,
        initialY: .35,
        reticleSpeed: .65,
        collectionRadius: .18,
        edgeMargin: .035,
        maxDelta: .05,
        neutralThreshold: .01
    });

    function finite(value, fallback = 0){
        return Number.isFinite(value)
            ? value
            : fallback;
    }

    function clamp(value, min, max){
        return Math.max(min, Math.min(max, value));
    }

    function create(){
        let width = 1;
        let height = 1;
        let x = CONFIG.initialX;
        let y = CONFIG.initialY;

        let inputX = 0;
        let inputY = 0;
        let inputArmed = false;

        let shipX = .50;
        let shipY = .59;

        let selectedId = null;
        let eligibleIds = [];

        function shortSide(){
            return Math.min(width, height);
        }

        function radiusPixels(){
            return shortSide() *
                CONFIG.collectionRadius;
        }

        function containReticle(){
            const margin =
                shortSide() * CONFIG.edgeMargin;

            x = clamp(
                x,
                margin / width,
                1 - margin / width
            );

            y = clamp(
                y,
                margin / height,
                1 - margin / height
            );
        }

        function setViewport(w, h){
            if(!Number.isFinite(w) ||
               !Number.isFinite(h) ||
               w <= 0 || h <= 0){
                return false;
            }

            if(width !== w || height !== h){
                eligibleIds = [];
                selectedId = null;
            }

            width = w;
            height = h;

            containReticle();
            return true;
        }

        function setShipPosition(horizontal, vertical){
            if(!Number.isFinite(horizontal) ||
               !Number.isFinite(vertical)){
                return false;
            }

            shipX = clamp(horizontal, 0, 1);
            shipY = clamp(vertical, 0, 1);

            // Require a fresh contact-range evaluation.
            eligibleIds = [];

            return true;
        }

        function clearInput(){
            inputX = 0;
            inputY = 0;
        }

        function setInput(horizontal, vertical){
            let ix = clamp(finite(horizontal), -1, 1);
            let iy = clamp(finite(vertical), -1, 1);

            const magnitude = Math.hypot(ix, iy);

            if(!inputArmed){
                if(magnitude <= CONFIG.neutralThreshold){
                    inputArmed = true;
                }

                clearInput();
                return false;
            }

            if(magnitude <= CONFIG.neutralThreshold){
                clearInput();
                return true;
            }

            if(magnitude > 1){
                ix /= magnitude;
                iy /= magnitude;
            }

            inputX = ix;
            inputY = iy;

            return true;
        }

        function setReticlePosition(horizontal, vertical){
            if(!Number.isFinite(horizontal) ||
               !Number.isFinite(vertical)){
                return false;
            }

            x = clamp(horizontal, 0, 1);
            y = clamp(vertical, 0, 1);

            containReticle();
            return true;
        }

        function distanceToShip(horizontal, vertical){
            if(!Number.isFinite(horizontal) ||
               !Number.isFinite(vertical)){
                return Infinity;
            }

            return Math.hypot(
                (horizontal - shipX) * width,
                (vertical - shipY) * height
            );
        }

        function withinCollectionRange(horizontal, vertical){
            return distanceToShip(
                horizontal,
                vertical
            ) <= radiusPixels() + 1e-9;
        }

        function updateContacts(contacts){
            const next = [];
            const seen = new Set();

            if(Array.isArray(contacts)){
                for(const contact of contacts){
                    if(!contact ||
                       contact.active === false ||
                       contact.selectable === false){
                        continue;
                    }

                    if(typeof contact.id !== 'string' ||
                       !contact.id.trim() ||
                       seen.has(contact.id)){
                        continue;
                    }

                    if(!Number.isFinite(contact.x) ||
                       !Number.isFinite(contact.y) ||
                       contact.x < 0 || contact.x > 1 ||
                       contact.y < 0 || contact.y > 1){
                        continue;
                    }

                    if(!withinCollectionRange(
                        contact.x,
                        contact.y
                    )){
                        continue;
                    }

                    seen.add(contact.id);
                    next.push(contact.id);
                }
            }

            // Stable ordering prevents selection jumps
            // as moving contacts change their distance.
            next.sort();

            eligibleIds = next;

            if(selectedId !== null &&
               !eligibleIds.includes(selectedId)){
                selectedId = null;
            }

            return eligibleIds.slice();
        }

        function cycleSelection(direction = 1){
            if(!eligibleIds.length){
                selectedId = null;
                return null;
            }

            const current =
                eligibleIds.indexOf(selectedId);

            const reverse = direction < 0;

            let next;

            if(current < 0){
                next = reverse
                    ? eligibleIds.length - 1
                    : 0;
            }else{
                next = (
                    current +
                    (reverse ? -1 : 1) +
                    eligibleIds.length
                ) % eligibleIds.length;
            }

            selectedId = eligibleIds[next];

            return selectedId;
        }

        function clearSelection(){
            selectedId = null;
        }

        function getSelectedId(){
            return eligibleIds.includes(selectedId)
                ? selectedId
                : null;
        }

        function step(delta){
            const dt = clamp(
                finite(delta),
                0,
                CONFIG.maxDelta
            );

            if(dt > 0){
                const movement =
                    shortSide() *
                    CONFIG.reticleSpeed *
                    dt;

                x += inputX * movement / width;
                y += inputY * movement / height;

                containReticle();
            }

            return status();
        }

        function suspend(){
            clearInput();
            inputArmed = false;
            selectedId = null;
            eligibleIds = [];
        }

        function reset(){
            suspend();

            x = CONFIG.initialX;
            y = CONFIG.initialY;

            shipX = .50;
            shipY = .59;

            containReticle();
        }

        function status(){
            const radius = radiusPixels();

            return {
                reticle: {
                    x,
                    y,
                    pixelX: x * width,
                    pixelY: y * height
                },
                collection: {
                    x: shipX,
                    y: shipY,
                    pixelX: shipX * width,
                    pixelY: shipY * height,
                    radiusPixels: radius,
                    radiusX: radius / width,
                    radiusY: radius / height
                },
                selectedId: getSelectedId(),
                eligibleIds: eligibleIds.slice(),
                inputArmed,
                width,
                height
            };
        }

        reset();

        return Object.freeze({
            reset,
            suspend,
            setViewport,
            setShipPosition,
            setInput,
            clearInput,
            setReticlePosition,
            distanceToShip,
            withinCollectionRange,
            updateContacts,
            cycleSelection,
            clearSelection,
            getSelectedId,
            step,
            status
        });
    }

    global.CIEclipseTargeting = Object.freeze({
        create,
        config: CONFIG
    });

})(typeof window !== 'undefined'
    ? window
    : globalThis);