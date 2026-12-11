/* CONTACT IMMINENT // ECLIPSE
 * DEV17 - WRAITH DIFFERENTIAL PROPULSION
 * Presentation only. Never modifies flight state.
 */
(function(global){
    'use strict';

    const CONFIG=Object.freeze({
        idle:.08,
        differential:.45,
        headingRate:180,
        response:.12,
        maxDelta:.05,
        motionThreshold:.015
    });

    function clamp(value,min,max){
        return Math.max(min,Math.min(max,value));
    }

    function finite(value,fallback=0){
        return Number.isFinite(value)
            ? value
            : fallback;
    }

    function create(){
        let left=CONFIG.idle;
        let right=CONFIG.idle;

        let targetLeft=CONFIG.idle;
        let targetRight=CONFIG.idle;

        let angularVelocity=0;
        let movementDemand=0;
        let speed=0;

        let mode='IDLE';

        function status(){
            return {
                left,
                right,
                targetLeft,
                targetRight,
                angularVelocity,
                movementDemand,
                speed,
                mode
            };
        }

        function reset(){
            left=CONFIG.idle;
            right=CONFIG.idle;

            targetLeft=CONFIG.idle;
            targetRight=CONFIG.idle;

            angularVelocity=0;
            movementDemand=0;
            speed=0;

            mode='IDLE';

            return status();
        }

        function step(dt,flight={}){
            const elapsed=clamp(
                finite(dt),
                0,
                CONFIG.maxDelta
            );

            const inputX=finite(flight.inputX);
            const inputY=finite(flight.inputY);

            movementDemand=clamp(
                Math.hypot(inputX,inputY),
                0,
                1
            );

            speed=clamp(
                finite(flight.signedSpeed),
                0,
                1
            );

            angularVelocity=clamp(
                finite(flight.angularVelocity),
                -CONFIG.headingRate,
                CONFIG.headingRate
            );

            const turn=angularVelocity/
                CONFIG.headingRate;

            const base=CONFIG.idle+
                (1-CONFIG.idle)*movementDemand;

            const bias=CONFIG.differential*turn;

            targetLeft=clamp(
                base+bias,
                CONFIG.idle,
                1
            );

            targetRight=clamp(
                base-bias,
                CONFIG.idle,
                1
            );

            if(Math.abs(angularVelocity)>1){
                mode=angularVelocity>0
                    ? 'TURN_RIGHT'
                    : 'TURN_LEFT';
            }else if(
                movementDemand<=CONFIG.motionThreshold &&
                speed>CONFIG.motionThreshold
            ){
                mode='BRAKING';
            }else if(
                movementDemand<=CONFIG.motionThreshold &&
                speed<=CONFIG.motionThreshold
            ){
                mode='IDLE';
            }else if(
                speed<movementDemand-.05
            ){
                mode='ACCELERATING';
            }else{
                mode='CRUISE';
            }

            const alpha=1-Math.exp(
                -elapsed/CONFIG.response
            );

            left+=(
                targetLeft-left
            )*alpha;

            right+=(
                targetRight-right
            )*alpha;

            return status();
        }

        return Object.freeze({
            step,
            status,
            reset,
            suspend:reset
        });
    }

    global.CIEclipsePropulsion=Object.freeze({
        config:CONFIG,
        create
    });

})(globalThis);