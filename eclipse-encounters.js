/* CONTACT IMMINENT // ECLIPSE
 * CI158 DEV19 // DYNAMIC ENCOUNTER DIRECTOR
 * Frame-driven, bounded orbital encounter scheduling.
 */

(function(global){
    'use strict';

    const CONFIG = Object.freeze({
        initialDelay: 0.6,
        waveInterval: 3.4,
        populationLimit: 18,
        maxDelta: 0.05,
        phaseTwo: 45,
        phaseThree: 120,
        recoveryEvery: 6,
        recoveryMin: 5,
        recoveryMax: 8,
        capacityRetry: 1,
        entryMargin: 0.035
    });

    const AFFILIATIONS = Object.freeze([
        'FRIENDLY','NEUTRAL','HOSTILE','IRREGULAR'
    ]);

    const ENTITIES = Object.freeze([
        'FIGHTER','INTERCEPTOR','TRANSPORT',
        'RECON','DRONE','SATELLITE','CYBER'
    ]);

    const PHASES = Object.freeze([
        Object.freeze({
            name:'PATROL',
            minInterval:3.0,
            maxInterval:4.6,
            minGroup:1,
            maxGroup:2,
            minSpeed:.105,
            maxSpeed:.145,
            edges:Object.freeze(['TOP']),
            weights:Object.freeze([.30,.30,.25,.15])
        }),
        Object.freeze({
            name:'ELEVATED',
            minInterval:2.6,
            maxInterval:4.1,
            minGroup:1,
            maxGroup:3,
            minSpeed:.11,
            maxSpeed:.175,
            edges:Object.freeze(['TOP','LEFT','RIGHT']),
            weights:Object.freeze([.23,.22,.35,.20])
        }),
        Object.freeze({
            name:'CONTESTED',
            minInterval:2.1,
            maxInterval:3.6,
            minGroup:2,
            maxGroup:4,
            minSpeed:.12,
            maxSpeed:.20,
            edges:Object.freeze([
                'TOP','LEFT','RIGHT','BOTTOM'
            ]),
            weights:Object.freeze([.18,.17,.40,.25])
        })
    ]);

    /* BEGIN DEV21 // MISSION OPPOSITION PROFILES */

    const ALL_EDGES=Object.freeze([
        'TOP','LEFT','RIGHT','BOTTOM'
    ]);

    const CAMPAIGN_PHASES=Object.freeze([
        ...PHASES,
        Object.freeze({
            name:'OVERWHELMING',
            minInterval:1.4,
            maxInterval:2.2,
            minGroup:3,
            maxGroup:4,
            minSpeed:.14,
            maxSpeed:.20,
            edges:ALL_EDGES,
            weights:Object.freeze([.05,.05,.60,.30])
        }),
        Object.freeze({
            name:'CRITICAL',
            minInterval:.9,
            maxInterval:1.5,
            minGroup:3,
            maxGroup:4,
            minSpeed:.16,
            maxSpeed:.20,
            edges:ALL_EDGES,
            weights:Object.freeze([.02,.03,.65,.30])
        })
    ]);

    const ARCADE_PHASES=Object.freeze([
        ...PHASES,
        Object.freeze({
            name:'OVERWHELMING',
            minInterval:1.8,
            maxInterval:2.8,
            minGroup:2,
            maxGroup:4,
            minSpeed:.13,
            maxSpeed:.20,
            edges:ALL_EDGES,
            weights:Object.freeze([.12,.13,.48,.27])
        }),
        Object.freeze({
            name:'CRITICAL',
            minInterval:1.4,
            maxInterval:2.2,
            minGroup:3,
            maxGroup:4,
            minSpeed:.14,
            maxSpeed:.20,
            edges:ALL_EDGES,
            weights:Object.freeze([.08,.12,.50,.30])
        })
    ]);

    const PROFILES=Object.freeze({
        DEVELOPMENT:Object.freeze({
            thresholds:Object.freeze([45,120]),
            phases:PHASES
        }),
        CAMPAIGN:Object.freeze({
            thresholds:Object.freeze([30,75,150,240]),
            phases:CAMPAIGN_PHASES
        }),
        ARCADE:Object.freeze({
            thresholds:Object.freeze([60,150,300,600]),
            phases:ARCADE_PHASES
        })
    });

    /* END DEV21 // MISSION OPPOSITION PROFILES */

    const clamp = (v,min,max) =>
        Math.max(min,Math.min(max,v));

    function create(contacts,options={}){
        if(!contacts ||
           typeof contacts.spawn !== 'function' ||
           typeof contacts.status !== 'function'){
            throw new Error(
                'Encounter director requires contact engine'
            );
        }

        const mode=String(options?.mode || 'DEVELOPMENT');

        if(!Object.prototype.hasOwnProperty.call(PROFILES,mode)){
            throw new Error('Invalid ECLIPSE opposition mode');
        }

        const profile=PROFILES[mode];

        const suppliedSeed = options && options.seed;

        const seed = Number.isInteger(suppliedSeed)
            ? suppliedSeed >>> 0
            : Math.floor(Math.random()*4294967296) >>> 0;

        let rng = seed || 0x6D2B79F5;
        let clock = 0;
        let nextWave = CONFIG.initialDelay;
        let wave = 0;
        let spawned = 0;
        let blocked = 0;
        let recoveryWindows = 0;
        let recovering = false;
        let lastWave = null;

        function random(){
            rng ^= rng << 13;
            rng ^= rng >>> 17;
            rng ^= rng << 5;
            rng >>>= 0;
            return rng / 4294967296;
        }

        function range(min,max){
            return min + (max-min)*random();
        }

        function integer(min,max){
            return min + Math.floor(
                random()*(max-min+1)
            );
        }

        function choose(list){
            return list[integer(0,list.length-1)];
        }

        function phaseIndex(){
            if(mode==='DEVELOPMENT'){
                if(clock >= CONFIG.phaseThree)return 2;
                if(clock >= CONFIG.phaseTwo)return 1;
                return 0;
            }

            let index=0;

            for(const threshold of profile.thresholds){
                if(clock+1e-9<threshold)break;
                index++;
            }

            return index;
        }

        function recoveryPolicy(index){
            if(mode==='CAMPAIGN'){
                if(index===4)return {every:0,min:0,max:0};
                if(index===3)return {every:10,min:2,max:3};
                if(index===2)return {every:8,min:3,max:5};
            }

            if(mode==='ARCADE' && index>=3){
                return {every:8,min:4,max:6};
            }

            return {
                every:CONFIG.recoveryEvery,
                min:CONFIG.recoveryMin,
                max:CONFIG.recoveryMax
            };
        }

        function encounterEntity(affiliation){
            if(mode==='DEVELOPMENT'){
                return choose(ENTITIES);
            }

            if(affiliation==='HOSTILE' ||
               affiliation==='IRREGULAR'){
                if(random()<.40)return 'CYBER';

                return choose(
                    ENTITIES.filter(e=>e!=='CYBER')
                );
            }

            return choose(ENTITIES);
        }

        function affiliation(phase){
            let value = random();

            for(let i=0;i<AFFILIATIONS.length;i++){
                value -= phase.weights[i];

                if(value < 0)return AFFILIATIONS[i];
            }

            return AFFILIATIONS[AFFILIATIONS.length-1];
        }

        function entry(edge,lane,spread){
            const margin = CONFIG.entryMargin;
            const position = clamp(lane,.12,.88);

            switch(edge){
                case 'LEFT':
                    return {
                        x:-margin,
                        y:position,
                        heading:spread
                    };

                case 'RIGHT':
                    return {
                        x:1+margin,
                        y:position,
                        heading:Math.PI+spread
                    };

                case 'BOTTOM':
                    return {
                        x:position,
                        y:1+margin,
                        heading:-Math.PI/2+spread
                    };

                default:
                    return {
                        x:position,
                        y:-margin,
                        heading:Math.PI/2+spread
                    };
            }
        }

        function step(dt){
            if(!Number.isFinite(dt) || dt <= 0){
                return status();
            }

            const contactState = contacts.status();

            if(contactState.suspended){
                return status();
            }

            clock += Math.min(dt,CONFIG.maxDelta);

            if(clock + 1e-9 < nextWave){
                return status();
            }

            const population = contactState.activeCount;

            if(!Number.isInteger(population) ||
               population < 0){
                return status();
            }

            const available =
                CONFIG.populationLimit-population;

            if(available <= 0){
                blocked++;
                nextWave = clock+CONFIG.capacityRetry;
                return status();
            }

            recovering = false;

            const phase = profile.phases[phaseIndex()];

            const count = Math.min(
                available,
                integer(phase.minGroup,phase.maxGroup)
            );

            const edge = choose(phase.edges);
            const center = range(.30,.70);
            const spread = range(-.22,.22);
            const speed = range(
                phase.minSpeed,phase.maxSpeed
            );

            const formation = 'WAVE-' +
                String(wave+1).padStart(3,'0');

            let accepted = 0;

            for(let i=0;i<count;i++){
                const lane = center+
                    (i-(count-1)/2)*.15;

                const point = entry(
                    edge,lane,spread
                );

                const alignment=affiliation(phase);

                const contact=contacts.spawn({
                    ...point,
                    speed,
                    affiliation:alignment,
                    entity:encounterEntity(alignment),
                    formation
                });

                if(contact){
                    spawned++;
                    accepted++;
                }
            }

            if(accepted === 0){
                blocked++;
                nextWave = clock+CONFIG.capacityRetry;
                return status();
            }

            wave++;

            lastWave = Object.freeze({
                formation,
                edge,
                count:accepted,
                phase:phase.name,
                speed
            });

            const recovery=recoveryPolicy(phaseIndex());

            if(recovery.every>0 && wave % recovery.every === 0){
                recovering = true;
                recoveryWindows++;

                nextWave = clock+range(
                    recovery.min,
                    recovery.max
                );
            }else{
                nextWave = clock+range(
                    phase.minInterval,
                    phase.maxInterval
                );
            }

            return status();
        }

        function status(){
            return Object.freeze({
                clock,
                nextWave,
                wave,
                spawned,
                seed,
                phase:profile.phases[phaseIndex()].name,
                phaseIndex:phaseIndex(),
                blocked,
                recovering,
                recoveryWindows,
                lastWave
            });
        }

        return Object.freeze({step,status});
    }

    global.CIEclipseEncounters = Object.freeze({
        create,
        config:CONFIG,
        phases:PHASES
    });

})(globalThis);