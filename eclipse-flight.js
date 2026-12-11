/* CONTACT IMMINENT // ECLIPSE
 * CI158 BATCH03 // WRAITH FLIGHT PHYSICS
 * Independent deterministic flight model.
 */
(function(global){
    'use strict';

    const CONFIG = Object.freeze({
        startX: .50,
        startY: .59,

        minX: .05,
        maxX: .95,
        minY: .10,
        maxY: .85,

        speedX: 0.23205,
        speedY: 0.20304375,

        startHeading: 0,
        headingRate: 180,
        headingDeadzone: .01,

        acceleration: 0.30,
        deceleration: 0.24,

        // DEV18: directional momentum retention.
        turnResponse: .46,
        turnMinSpeed: .08,
        turnMinInput: .08,

        bankMax: 28,
        bankResponse: .12,

        cruiseThrust: .42,
        maxThrust: 1,
        thrustResponse: .15,

        cruiseSpeed: .18,
        reverseSpeed: .20,
        throttleDeadzone: .08,

        maxDelta: .05
    });

    function clamp(value,min,max){
        return Math.max(min,Math.min(max,value));
    }

    function finite(value,fallback = 0){
        return Number.isFinite(value) ? value : fallback;
    }

    function approach(current,target,dt,response){
        return target +
            (current-target)*Math.exp(-dt/response);
    }

    function normalizeHeading(value){
        return ((value % 360) + 360) % 360;
    }

    function headingDifference(current,target){
        return ((target-current+540)%360)-180;
    }

    function create(){
        let x;
        let y;
        let signedSpeed;
        let vx;
        let vy;
        let bank;
        let thrust;
        let distance;
        let inputX;
        let inputY;
        let heading;
        let targetHeading;
        let headingInputArmed;

        function reset(){
            signedSpeed = 0;
            x = CONFIG.startX;
            y = CONFIG.startY;

            vx = 0;
            vy = 0;
            bank = 0;

            thrust = CONFIG.cruiseThrust;
            distance = 0;

            inputX = 0;
            inputY = 0;

            heading = CONFIG.startHeading;
            targetHeading = CONFIG.startHeading;
            headingInputArmed = false;
        }

        function setInput(horizontal,vertical){
            let ix = clamp(finite(horizontal),-1,1);
            let iy = clamp(finite(vertical),-1,1);

            const magnitude = Math.hypot(ix,iy);

            if(magnitude > 1){
                ix /= magnitude;
                iy /= magnitude;
            }

            inputX = ix;
            inputY = iy;
        }

        function setHeadingInput(horizontal,vertical){
            if(!Number.isFinite(horizontal) ||
               !Number.isFinite(vertical)){
                return false;
            }

            const ix = clamp(horizontal,-1,1);
            const iy = clamp(vertical,-1,1);
            const magnitude = Math.hypot(ix,iy);

            if(!headingInputArmed){
                if(magnitude <= CONFIG.headingDeadzone){
                    headingInputArmed = true;
                }

                return false;
            }

            if(magnitude <= CONFIG.headingDeadzone){
                return true;
            }

            targetHeading = normalizeHeading(
                Math.atan2(ix,-iy)*180/Math.PI
            );

            return true;
        }

        function clearHeadingInput(){
            targetHeading = heading;
            headingInputArmed = false;
        }

        function clearInput(){
            inputX = 0;
            inputY = 0;
        }

        function suspend(){
            signedSpeed = 0;
            clearInput();
            clearHeadingInput();

            vx = 0;
            vy = 0;
            bank = 0;

            thrust = CONFIG.cruiseThrust;
        }

        function step(delta){
            const dt = clamp(
                finite(delta),
                0,
                CONFIG.maxDelta
            );

            if(dt === 0)return status();

            const turn = headingDifference(
                heading,targetHeading
            );

            const turnLimit = CONFIG.headingRate * dt;

            heading = normalizeHeading(
                heading + clamp(
                    turn,-turnLimit,turnLimit
                )
            );

            const targetVX = inputX * CONFIG.speedX;
            const targetVY = inputY * CONFIG.speedY;

            let responseX =
                Math.abs(targetVX) > Math.abs(vx)
                    ? CONFIG.acceleration
                    : CONFIG.deceleration;

            let responseY =
                Math.abs(targetVY) > Math.abs(vy)
                    ? CONFIG.acceleration
                    : CONFIG.deceleration;

            // BEGIN DEV18 // DIRECTIONAL MOMENTUM
            // Normalize velocity to the movement envelope.
            // Keep heading and translation independent.
            const motionX = vx / CONFIG.speedX;
            const motionY = vy / CONFIG.speedY;

            const motion = Math.hypot(motionX,motionY);
            const demand = Math.hypot(inputX,inputY);

            if(motion > CONFIG.turnMinSpeed &&
               demand > CONFIG.turnMinInput){

                const alignment = clamp(
                    (motionX*inputX + motionY*inputY) /
                    (motion*demand),
                    -1,1
                );

                // Zero for aligned travel, increasing
                // through perpendicular and reverse input.
                const severity = clamp(1-alignment,0,1);

                // Avoid affecting minor course corrections.
                const blend = clamp(
                    (severity-.03)/.97,
                    0,1
                );

                responseX +=
                    (CONFIG.turnResponse-responseX)*blend;

                responseY +=
                    (CONFIG.turnResponse-responseY)*blend;
            }
            // END DEV18 // DIRECTIONAL MOMENTUM

            const previousVX = vx;
            const previousVY = vy;

            vx = approach(vx,targetVX,dt,responseX);
            vy = approach(vy,targetVY,dt,responseY);

            x += targetVX*dt +
                (previousVX-targetVX)*responseX*
                (1-Math.exp(-dt/responseX));

            y += targetVY*dt +
                (previousVY-targetVY)*responseY*
                (1-Math.exp(-dt/responseY));

            x = clamp(x,CONFIG.minX,CONFIG.maxX);
            y = clamp(y,CONFIG.minY,CONFIG.maxY);

            if(
                (x <= CONFIG.minX && vx < 0) ||
                (x >= CONFIG.maxX && vx > 0)
            ){
                vx = 0;
            }

            if(
                (y <= CONFIG.minY && vy < 0) ||
                (y >= CONFIG.maxY && vy > 0)
            ){
                vy = 0;
            }


            // Preserve dev15 telemetry contract.
            // Hybrid speed represents normalized translation magnitude.
            signedSpeed = clamp(
                Math.hypot(
                    vx / CONFIG.speedX,
                    vy / CONFIG.speedY
                ),
                0,
                1
            );

            const targetBank = clamp(
                vx / CONFIG.speedX,
                -1,
                1
            ) * CONFIG.bankMax;

            bank = approach(
                bank,
                targetBank,
                dt,
                CONFIG.bankResponse
            );

            const maneuver = clamp(
                Math.hypot(inputX,inputY),
                0,
                1
            );

            const targetThrust =
                CONFIG.cruiseThrust +
                maneuver *
                (CONFIG.maxThrust-CONFIG.cruiseThrust);

            thrust = approach(
                thrust,
                targetThrust,
                dt,
                CONFIG.thrustResponse
            );

            distance += dt;

            return status();
        }

        function status(){
            return {
                x,
                y,
                vx,
                vy,
                bank,
                thrust,
                distance,
                signedSpeed,
                inputX,
                inputY,
                heading,
                targetHeading,
                headingInputArmed
            };
        }

        reset();

        return Object.freeze({
            reset,
            setInput,
            clearInput,
            setHeadingInput,
            clearHeadingInput,
            suspend,
            step,
            status
        });
    }

    global.CIEclipseFlight = Object.freeze({
        create,
        config: CONFIG
    });

})(typeof window !== 'undefined' ? window : globalThis);

/* BEGIN CI158 DEV17 // PROPULSION TELEMETRY */
(function(global){
    'use strict';

    const base = global.CIEclipseFlight;

    if(!base || typeof base.create !== 'function'){
        throw new Error('ECLIPSE flight engine unavailable');
    }

    function create(...args){
        const flight = base.create(...args);

        let angularVelocity = 0;
        let accelerationX = 0;
        let accelerationY = 0;

        function clearTelemetry(){
            angularVelocity = 0;
            accelerationX = 0;
            accelerationY = 0;
        }

        function status(){
            return {
                ...flight.status(),
                angularVelocity,
                accelerationX,
                accelerationY
            };
        }

        function step(dt){
            const before = flight.status();

            const after = flight.step(dt);

            const effectiveDt = Number.isFinite(dt)
                ? Math.max(
                    0,
                    Math.min(base.config.maxDelta,dt)
                )
                : 0;

            if(effectiveDt > 0){
                const difference =
                    ((after.heading-before.heading+540)%360)-180;

                angularVelocity = difference/effectiveDt;

                accelerationX =
                    (after.vx-before.vx)/effectiveDt;

                accelerationY =
                    (after.vy-before.vy)/effectiveDt;
            }else{
                clearTelemetry();
            }

            return status();
        }

        function reset(...values){
            const result = flight.reset(...values);
            clearTelemetry();
            return result;
        }

        function suspend(...values){
            const result = flight.suspend(...values);
            clearTelemetry();
            return result;
        }

        return Object.freeze({
            ...flight,
            step,
            status,
            reset,
            suspend
        });
    }

    global.CIEclipseFlight = Object.freeze({
        ...base,
        create
    });

})(globalThis);
/* END CI158 DEV17 // PROPULSION TELEMETRY */
