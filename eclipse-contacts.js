/* CONTACT IMMINENT
 * CI158 // ECLIPSE // ORBITAL CONTACT ENGINE
 * Independent, frame-driven contact lifecycle.
 */
(function(global){
    'use strict';

    const CONFIG = Object.freeze({
        maxContacts: 48,
        maxDelta: 0.05,
        exitMargin: 0.12,
        defaultSpeed: 0.09,
        maxSpeed: 0.65,
        maxLifetime: 180
    });

    const AFFILIATIONS = Object.freeze([
        'FRIENDLY',
        'NEUTRAL',
        'HOSTILE',
        'IRREGULAR'
    ]);

    const ENTITIES = Object.freeze([
        'FIGHTER',
        'INTERCEPTOR',
        'TRANSPORT',
        'RECON',
        'DRONE',
        'SATELLITE',
        'CYBER'
    ]);

    const DISPOSITIONS = Object.freeze([
        'CLEARED',
        'INTERCEPTED',
        'NEUTRALIZED'
    ]);

    const clamp = (v,min,max) =>
        Math.max(min,Math.min(max,v));

    // DEV19: bounded, frame-driven contact maneuvering.
    const MANEUVER = Object.freeze({
        entryTime:1.5,
        turnRate:1.35,
        speedResponse:1.8,
        departureAge:24,
        orbitRadius:.24,
        pursuitBreakDistance:.14
    });

    function angleDelta(target,current){
        return Math.atan2(
            Math.sin(target-current),
            Math.cos(target-current)
        );
    }

    function profile(contact){
        if(contact.entity==='TRANSPORT' ||
           contact.entity==='SATELLITE'){
            return 'TRANSIT';
        }

        if(contact.entity==='RECON' ||
           contact.entity==='CYBER'){
            return 'ORBIT';
        }

        if(contact.entity==='DRONE'){
            return 'EVADE';
        }

        if(contact.affiliation==='HOSTILE' ||
           contact.affiliation==='IRREGULAR'){
            return 'PURSUIT';
        }

        return 'TRANSIT';
    }

    function maneuver(contact,dt,width,height,player){
        const m=contact.maneuver;

        if(!m || m.baseSpeed<=0)return;

        const x=contact.x;
        const y=contact.y;
        const age=contact.age;

        const visible=x>=.08 && x<=.92 &&
                      y>=.08 && y<=.92;

        if(!m.entered){
            if(age<MANEUVER.entryTime || !visible)return;
            m.entered=true;
            m.enteredAt=age;
        }

        const t=age-m.enteredAt;
        const shortSide=Math.min(width,height);

        let desired=m.initialHeading;
        let speed=m.baseSpeed;

        // A finite maneuvering window prevents indefinite
        // occupation of the encounter population.
        if(age>=m.departureAge && m.exitHeading===null){
            const edges=[
                {distance:x*width,heading:Math.PI},
                {distance:(1-x)*width,heading:0},
                {distance:y*height,heading:-Math.PI/2},
                {distance:(1-y)*height,heading:Math.PI/2}
            ];

            edges.sort((a,b)=>a.distance-b.distance);
            m.exitHeading=edges[0].heading;
        }

        if(m.exitHeading!==null){
            desired=m.exitHeading;
            speed=m.baseSpeed*1.15;
        }else if(x<.06 || x>.94 ||
                 y<.06 || y>.94){
            // Return toward the visible play area.
            desired=Math.atan2(
                (.5-y)*height,
                (.5-x)*width
            );
        }else if(m.profile==='TRANSIT'){
            desired=m.initialHeading+
                Math.sin(t*.72+m.phase)*.32;

            speed=m.baseSpeed*(
                .96+.08*Math.sin(t*.8+m.phase)
            );
        }else if(m.profile==='EVADE'){
            desired=m.initialHeading+
                Math.sin(t*1.5+m.phase)*.95;

            speed=m.baseSpeed*(
                1.05+.20*Math.sin(t*1.2+m.phase)
            );
        }else if(m.profile==='ORBIT'){
            const dx=(x-m.centerX)*width;
            const dy=(y-m.centerY)*height;
            const radius=Math.hypot(dx,dy)/shortSide;
            const radial=Math.atan2(dy,dx);

            desired=radial+m.direction*(
                Math.PI/2+
                clamp(
                    (radius-MANEUVER.orbitRadius)*3,
                    -.8,.8
                )
            );

            speed=m.baseSpeed*.85;
        }else if(m.profile==='PURSUIT'){
            const validPlayer=player &&
                Number.isFinite(player.x) &&
                Number.isFinite(player.y);

            const tx=validPlayer?player.x:.5;
            const ty=validPlayer?player.y:.59;

            const dx=(tx-x)*width;
            const dy=(ty-y)*height;
            const distance=Math.hypot(dx,dy)/shortSide;
            const bearing=Math.atan2(dy,dx);

            if(distance<MANEUVER.pursuitBreakDistance &&
               age>=m.breakUntil){
                m.breakUntil=age+1.8;
                m.breakHeading=bearing+
                    m.direction*Math.PI*.75;
            }

            if(age<m.breakUntil){
                desired=m.breakHeading;
                speed=m.baseSpeed*1.20;
            }else{
                desired=bearing+
                    Math.sin(t*1.1+m.phase)*.20;
                speed=m.baseSpeed*1.10;
            }
        }

        const rate=m.profile==='TRANSIT'
            ? .55 : MANEUVER.turnRate;

        contact.heading+=clamp(
            angleDelta(desired,contact.heading),
            -rate*dt,rate*dt
        );

        const response=1-Math.exp(
            -MANEUVER.speedResponse*dt
        );

        contact.speed=clamp(
            contact.speed+(speed-contact.speed)*response,
            0,CONFIG.maxSpeed
        );
    }

    function create(){
        const contacts = new Map();

        let width = 2;
        let height = 2;
        let sequence = 0;
        let suspended = false;

        const counters = {
            spawned: 0,
            collected: 0,
            resolved: 0,
            escaped: 0
        };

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

        function snapshot(contact){
            return Object.freeze({
                id: contact.id,
                x: contact.x,
                y: contact.y,
                pixelX: contact.x * width,
                pixelY: contact.y * height,
                active: true,
                selectable: true,
                revealed: contact.revealed,
                affiliation: contact.revealed
                    ? contact.affiliation : 'UNKNOWN',
                entity: contact.revealed
                    ? contact.entity : 'UNKNOWN',
                heading: contact.heading,
                age: contact.age,
                formation: contact.formation
            });
        }

        function spawn(spec = {}){
            if(suspended ||
               !spec ||
               typeof spec !== 'object' ||
               contacts.size >= CONFIG.maxContacts){
                return null;
            }

            const affiliation = spec.affiliation || 'NEUTRAL';
            const entity = spec.entity || 'DRONE';

            if(!AFFILIATIONS.includes(affiliation) ||
               !ENTITIES.includes(entity)){
                return null;
            }

            const x = spec.x === undefined ? 0.5 : spec.x;
            const y = spec.y === undefined ? -0.06 : spec.y;

            if(!Number.isFinite(x) ||
               !Number.isFinite(y) ||
               x < -CONFIG.exitMargin ||
               x > 1 + CONFIG.exitMargin ||
               y < -CONFIG.exitMargin ||
               y > 1 + CONFIG.exitMargin){
                return null;
            }

            const heading = spec.heading === undefined
                ? Math.PI / 2 : spec.heading;

            const speed = spec.speed === undefined
                ? CONFIG.defaultSpeed : spec.speed;

            if(!Number.isFinite(heading) ||
               !Number.isFinite(speed) ||
               speed < 0 ||
               speed > CONFIG.maxSpeed){
                return null;
            }

            let id;

            if(spec.id !== undefined){
                if(typeof spec.id !== 'string' ||
                   !spec.id.trim() ||
                   spec.id.length > 64 ||
                   contacts.has(spec.id)){
                    return null;
                }

                id = spec.id;
            } else {
                do {
                    id = 'ECL-' + String(++sequence)
                        .padStart(4,'0');
                } while(contacts.has(id));
            }

            const contact = {
                id,
                x,
                y,
                heading,
                speed,
                affiliation,
                entity,
                revealed: true,
                age: 0,
                formation: typeof spec.formation === 'string'
                    ? spec.formation.slice(0,64) : null
            };

            // Director-generated contacts opt into
            // maneuvering. Existing manual fixtures do not.
            if(contact.formation &&
               /^WAVE-\d+$/.test(contact.formation)){
                let hash=2166136261;

                for(let i=0;i<id.length;i++){
                    hash=Math.imul(
                        hash^id.charCodeAt(i),16777619
                    );
                }

                const fraction=(hash>>>0)/4294967296;

                contact.maneuver={
                    profile:profile(contact),
                    baseSpeed:speed,
                    initialHeading:heading,
                    phase:fraction*Math.PI*2,
                    direction:fraction<.5?-1:1,
                    centerX:.38+fraction*.24,
                    centerY:.38+(1-fraction)*.24,
                    entered:false,
                    enteredAt:0,
                    departureAge:MANEUVER.departureAge+
                        fraction*8,
                    exitHeading:null,
                    breakUntil:0,
                    breakHeading:heading
                };
            }

            contacts.set(id,contact);
            counters.spawned++;

            return snapshot(contact);
        }

        function step(dt,player=null,movementMultiplier=null){
            if(suspended ||
               !Number.isFinite(dt) ||
               dt <= 0){
                return status();
            }

            const delta = clamp(dt,0,CONFIG.maxDelta);
            const shortSide = Math.min(width,height);

            for(const contact of contacts.values()){
                maneuver(contact,delta,width,height,player);

                // Apply temporary interference to displacement
                // without mutating speed or maneuver profiles.
                let multiplier=1;

                if(typeof movementMultiplier==='function' &&
                   contact.revealed===true &&
                   (contact.affiliation==='HOSTILE' ||
                    contact.affiliation==='IRREGULAR') &&
                   (contact.entity==='FIGHTER' ||
                    contact.entity==='INTERCEPTOR' ||
                    contact.entity==='DRONE')){
                    const value=movementMultiplier(contact.id);

                    if(Number.isFinite(value) &&
                       value>=0 && value<=1){
                        multiplier=value;
                    }
                }

                const distance =
                    contact.speed * shortSide * delta * multiplier;

                contact.x +=
                    Math.cos(contact.heading) *
                    distance / width;

                contact.y +=
                    Math.sin(contact.heading) *
                    distance / height;

                contact.age += delta;

                const margin = CONFIG.exitMargin;

                if(contact.x < -margin ||
                   contact.x > 1 + margin ||
                   contact.y < -margin ||
                   contact.y > 1 + margin ||
                   contact.age >= CONFIG.maxLifetime){
                    contacts.delete(contact.id);
                    counters.escaped++;
                }
            }

            return status();
        }

        function collect(id,geometry){
            if(suspended || !geometry){
                return null;
            }

            const contact = contacts.get(id);

            if(!contact || contact.revealed){
                return null;
            }

            const {
                pixelX,
                pixelY,
                radiusPixels
            } = geometry;

            if(!Number.isFinite(pixelX) ||
               !Number.isFinite(pixelY) ||
               !Number.isFinite(radiusPixels) ||
               radiusPixels <= 0){
                return null;
            }

            const distance = Math.hypot(
                contact.x * width - pixelX,
                contact.y * height - pixelY
            );

            if(distance > radiusPixels){
                return null;
            }

            contact.revealed = true;
            counters.collected++;

            return snapshot(contact);
        }

        function resolve(id,disposition){
            if(suspended ||
               !DISPOSITIONS.includes(disposition)){
                return null;
            }

            const contact = contacts.get(id);

            if(!contact || !contact.revealed){
                return null;
            }

            const result = Object.freeze({
                ...snapshot(contact),
                active: false,
                selectable: false,
                disposition
            });

            contacts.delete(id);
            counters.resolved++;

            return result;
        }

        function get(id){
            const contact = contacts.get(id);
            return contact ? snapshot(contact) : null;
        }

        function status(){
            return Object.freeze({
                contacts: Object.freeze(
                    Array.from(contacts.values(),snapshot)
                ),
                activeCount: contacts.size,
                suspended,
                counters: Object.freeze({...counters})
            });
        }

        function suspend(){
            suspended = true;
        }

        function resume(){
            suspended = false;
        }

        function reset(){
            contacts.clear();
            sequence = 0;
            suspended = false;

            for(const key of Object.keys(counters)){
                counters[key] = 0;
            }

            return status();
        }

        return Object.freeze({
            setViewport,
            spawn,
            step,
            collect,
            resolve,
            get,
            status,
            suspend,
            resume,
            reset
        });
    }

    global.CIEclipseContacts = Object.freeze({
        create,
        config: CONFIG,
        affiliations: AFFILIATIONS,
        entities: ENTITIES,
        dispositions: DISPOSITIONS
    });

})(globalThis);