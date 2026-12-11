/* CONTACT IMMINENT // ECLIPSE
 * DEV17 - WRAITH REACTION CONTROL SYSTEM
 * Visual telemetry and bounded particle pool.
 * Does not modify flight physics.
 */
(function(global){
    'use strict';

    const CONFIG=Object.freeze({
        maxParticles:48,
        lifetime:.24,
        maxDelta:.05,
        stationInterval:2.4,
        stationPulse:.12,
        motionThreshold:.015,
        accelerationThreshold:.025,
        emissionRate:40,
        stationEmissionRate:24,
        particleSpeed:46,
        speedX:.23205,
        speedY:.20304375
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
        const pool=Array.from(
            {length:CONFIG.maxParticles},
            ()=>({
                active:false,
                x:0,
                y:0,
                dx:0,
                dy:0,
                age:0,
                life:CONFIG.lifetime,
                opacity:0
            })
        );

        let mode='IDLE';
        let intensity=0;
        let exhaustX=0;
        let exhaustY=0;
        let localX=0;
        let localY=0;

        let stationClock=0;
        let stationRemaining=0;
        let stationSide=1;
        let emissionCredit=0;
        let emitted=0;

        function status(){
            return {
                mode,
                intensity,
                exhaustX,
                exhaustY,
                localX,
                localY,
                stationClock,
                stationRemaining,
                emitted,
                capacity:pool.length,
                activeCount:pool.filter(
                    p=>p.active
                ).length
            };
        }

        function particles(){
            return pool.filter(
                p=>p.active
            ).map(p=>({...p}));
        }

        function reset(){
            for(const p of pool){
                p.active=false;
                p.age=0;
                p.opacity=0;
            }

            mode='IDLE';
            intensity=0;
            exhaustX=0;
            exhaustY=0;
            localX=0;
            localY=0;

            stationClock=0;
            stationRemaining=0;
            stationSide=1;
            emissionCredit=0;
            emitted=0;

            return status();
        }

        function emit(x,y,power){
            const p=pool.find(
                item=>!item.active
            );

            if(!p)return false;

            const length=Math.hypot(x,y);

            if(length<1e-8)return false;

            const nx=x/length;
            const ny=y/length;

            p.active=true;

            // Local coordinates in CSS pixels.
            // Final nozzle offsets will be aligned
            // with the existing WRAITH artwork.
            p.x=nx*18;
            p.y=ny*18;

            const speed=CONFIG.particleSpeed*
                (.5+.5*power);

            p.dx=nx*speed;
            p.dy=ny*speed;

            p.age=0;
            p.life=CONFIG.lifetime;
            p.opacity=power;

            emitted++;

            return true;
        }

        function step(dt,flight={}){
            const elapsed=clamp(
                finite(dt),
                0,
                CONFIG.maxDelta
            );

            if(elapsed===0){
                return status();
            }

            for(const p of pool){
                if(!p.active)continue;

                p.age+=elapsed;

                if(p.age>=p.life){
                    p.active=false;
                    p.opacity=0;
                    continue;
                }

                p.x+=p.dx*elapsed;
                p.y+=p.dy*elapsed;

                p.opacity=Math.max(
                    0,
                    1-p.age/p.life
                )*p.opacity/
                    Math.max(
                        1e-8,
                        1-(p.age-elapsed)/p.life
                    );
            }

            const vx=finite(flight.vx);
            const vy=finite(flight.vy);

            const ax=finite(
                flight.accelerationX
            );

            const ay=finite(
                flight.accelerationY
            );

            const heading=finite(
                flight.heading
            )*Math.PI/180;

            const speed=clamp(
                Math.hypot(
                    vx/CONFIG.speedX,
                    vy/CONFIG.speedY
                ),
                0,
                1
            );

            const demand=clamp(
                Math.hypot(
                    finite(flight.inputX),
                    finite(flight.inputY)
                ),
                0,
                1
            );

            const acceleration=Math.hypot(ax,ay);

            const braking=
                speed>CONFIG.motionThreshold &&
                acceleration>
                    CONFIG.accelerationThreshold &&
                vx*ax+vy*ay<0;

            mode='IDLE';
            intensity=0;
            exhaustX=0;
            exhaustY=0;

            if(braking){
                mode='BRAKING';

                intensity=clamp(
                    acceleration/.8,
                    .15,
                    1
                );

                // Exhaust opposes acceleration.
                exhaustX=-ax/acceleration;
                exhaustY=-ay/acceleration;

                stationClock=0;
                stationRemaining=0;

            }else if(
                speed<=CONFIG.motionThreshold &&
                demand<=CONFIG.motionThreshold &&
                Math.abs(
                    finite(flight.angularVelocity)
                )<=1
            ){
                stationClock+=elapsed;

                if(
                    stationClock>=
                    CONFIG.stationInterval-1e-9
                ){
                    stationClock-=
                        CONFIG.stationInterval;

                    stationClock=Math.max(
                        0,stationClock
                    );

                    stationRemaining=
                        CONFIG.stationPulse;

                    stationSide*=-1;
                }

                if(stationRemaining>1e-9){
                    mode='STATION_KEEPING';
                    intensity=.22;

                    // Alternate small lateral
                    // stabilization pulses.
                    exhaustX=
                        Math.cos(heading)*stationSide;

                    exhaustY=
                        Math.sin(heading)*stationSide;

                    stationRemaining=Math.max(
                        0,
                        stationRemaining-elapsed
                    );
                }

            }else{
                stationClock=0;
                stationRemaining=0;

                if(
                    demand>CONFIG.motionThreshold &&
                    acceleration>
                        CONFIG.accelerationThreshold &&
                    speed>CONFIG.motionThreshold
                ){
                    const cross=vx*ay-vy*ax;

                    const lateral=Math.abs(cross)/
                        Math.max(
                            1e-8,
                            Math.hypot(vx,vy)*
                            acceleration
                        );

                    if(lateral>.35){
                        mode='LATERAL_CORRECTION';

                        intensity=clamp(
                            acceleration/.8,
                            .10,
                            .60
                        );

                        exhaustX=-ax/acceleration;
                        exhaustY=-ay/acceleration;
                    }
                }
            }

            // Convert screen-space exhaust direction
            // into the rotating hull's local space.
            localX=
                exhaustX*Math.cos(heading)+
                exhaustY*Math.sin(heading);

            localY=
                -exhaustX*Math.sin(heading)+
                exhaustY*Math.cos(heading);

            if(mode==='IDLE'){
                emissionCredit=0;
            }else{
                const rate=
                    mode==='STATION_KEEPING'
                        ? CONFIG.stationEmissionRate
                        : CONFIG.emissionRate*
                            intensity;

                emissionCredit+=rate*elapsed;

                while(emissionCredit>=1){
                    emissionCredit-=1;

                    emit(
                        localX,
                        localY,
                        intensity
                    );
                }
            }

            return status();
        }

        return Object.freeze({
            step,
            status,
            particles,
            reset,
            suspend:reset
        });
    }

    global.CIEclipseRCS=Object.freeze({
        config:CONFIG,
        create
    });

})(globalThis);