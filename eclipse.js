/* CONTACT IMMINENT // ECLIPSE
 * CI158 BATCH02 // CINEMATIC SCENE
 * Independent visual prototype.
 */
(function(global){
    'use strict';

    const AIRFRAME =
        'M100 5 L128 36 L194 94 L159 84 L140 104 ' +
        'L119 87 L100 116 L81 87 L60 104 L41 84 ' +
        'L6 94 L72 36 Z';

    const MARKUP = `
        <div class="ci-eclipse-universe" aria-hidden="true"></div>
        <div class="ci-eclipse-nebula" aria-hidden="true"></div>

        <canvas class="ci-eclipse-stars" aria-hidden="true"></canvas>
        <canvas class="ci-eclipse-planet" aria-hidden="true"></canvas>
        <div class="ci-eclipse-light-transit" aria-hidden="true" hidden></div>

        <div class="ci-eclipse-vignette" aria-hidden="true"></div>

        <div class="ci-eclipse-contact-layer" aria-hidden="true"></div>

        <div class="ci-eclipse-targeting-layer" aria-hidden="true">
            <div class="ci-eclipse-collection-ring"></div>
            <div class="ci-eclipse-target-reticle">
                <svg viewBox="0 0 48 48">
                    <circle cx="24" cy="24" r="13"/>
                    <path d="M24 2 V15 M24 33 V46 M2 24 H15 M33 24 H46"/>
                    <circle class="ci-eclipse-reticle-center"
                            cx="24" cy="24" r="1.5"/>
                </svg>
            </div>
        </div>

        <div class="ci-eclipse-wraith" aria-hidden="true">
            <svg viewBox="0 0 200 200">
                <defs>
                    <linearGradient id="ciEclipseHull" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stop-color="#687b8c"/>
                        <stop offset=".45" stop-color="#263746"/>
                        <stop offset="1" stop-color="#0a121d"/>
                    </linearGradient>

                    <linearGradient id="ciEclipseExhaust" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stop-color="#e5faff"/>
                        <stop offset=".2" stop-color="#00aaff"/>
                        <stop offset=".55" stop-color="#995bff" stop-opacity=".7"/>
                        <stop offset="1" stop-color="#995bff" stop-opacity="0"/>
                    </linearGradient>
                </defs>

                <g class="ci-eclipse-exhaust">
                    <path d="M77 94 L94 94 L87 192 Z"
                          fill="url(#ciEclipseExhaust)"/>
                    <path d="M106 94 L123 94 L113 192 Z"
                          fill="url(#ciEclipseExhaust)"/>
                </g>

                <path d="${AIRFRAME}"
                      fill="url(#ciEclipseHull)"
                      stroke="#8ed7e8"
                      stroke-width="1.5"/>

                <path d="M100 5 L100 116"
                      stroke="#8ed7e8"
                      stroke-opacity=".35"/>

                <path d="M100 19 L112 54 L100 73 L88 54 Z"
                      fill="#0a1d30"
                      stroke="#00aaff"/>

                <path d="M100 26 L106 51 L100 60 L94 51 Z"
                      fill="#8ed7e8"
                      fill-opacity=".7"/>

                <path d="M17 88 L72 36 M183 88 L128 36"
                      stroke="#995bff"
                      stroke-width="2"/>

                <path d="M49 82 L77 66 M151 82 L123 66"
                      stroke="#3eff77"
                      stroke-width="1.5"/>

                <circle cx="41" cy="84" r="2" fill="#3eff77"/>
                <circle cx="159" cy="84" r="2" fill="#00aaff"/>
            </svg>
        </div>

        <div class="ci-eclipse-hud" role="group" aria-label="Orbital flight HUD">
            <div>
                <small>CONTACT IMMINENT</small>
                <strong>OA 07 // ECLIPSE</strong>
                <span>ORBITAL INSERTION</span>
            </div>

            <div class="ci-eclipse-hud-right">
                <span class="ci-eclipse-weapon-hud">WEAPON // GUNS</span>
                <div class="ci-eclipse-integrity-hud">
                    <div class="ci-eclipse-integrity-row">
                        <span>SHIELD</span>
                        <span class="ci-eclipse-shield-value">100/100</span>
                    </div>
                    <div class="ci-eclipse-integrity-track">
                        <i class="ci-eclipse-shield-fill"></i>
                    </div>
                    <div class="ci-eclipse-integrity-row">
                        <span>HULL</span>
                        <span class="ci-eclipse-hull-value">100/100</span>
                    </div>
                    <div class="ci-eclipse-integrity-track">
                        <i class="ci-eclipse-hull-fill"></i>
                    </div>
                    <span class="ci-eclipse-integrity-status">OPERATIONAL</span>
                </div>
                <small>ISR-69 // TARTAK WRAITH</small>
                <strong>FLIGHT SYSTEMS ONLINE</strong>
                <span>ORBITAL ENVIRONMENT PROTOTYPE</span>
                <span class="ci-eclipse-fps" hidden aria-hidden="true"></span>
            </div>
        </div>

        <div class="ci-eclipse-footer" role="group" aria-label="Orbital link status">
            <span>SECURE ORBITAL LINK</span>
            <span class="ci-eclipse-status">INITIALIZING</span>
            <span>CI // 07-01</span>
        </div>

        <button type="button"
                class="ci-eclipse-exit">
            PAUSE
        </button>
    `;

    let activeScene = null;

    function normalizeMissionContext(input){
        const mode=String(input?.mode || 'DEVELOPMENT');

        if(mode==='DEVELOPMENT'){
            return Object.freeze({
                mode:'DEVELOPMENT',
                operation:'ECLIPSE',
                missionId:'DEV-07',
                persistence:'NONE',
                persistenceAllowed:false
            });
        }

        if(mode==='ARCADE'){
            return Object.freeze({
                mode:'ARCADE',
                operation:'ECLIPSE',
                missionId:'ARCADE-07',
                persistence:'ARCADE',
                persistenceAllowed:input?.persistenceAllowed===true
            });
        }

        if(mode==='CAMPAIGN'){
            const missionId=String(input?.missionId || '');

            if(missionId!=='07-01'){
                throw new Error('Invalid ECLIPSE campaign mission');
            }

            return Object.freeze({
                mode:'CAMPAIGN',
                operation:'ECLIPSE',
                missionId,
                persistence:'CAMPAIGN',
                persistenceAllowed:input?.persistenceAllowed===true
            });
        }

        throw new Error('Invalid ECLIPSE mission mode');
    }

    function mount(host, options = {}){
        const missionContext=normalizeMissionContext(
            options.missionContext
        );
        if(!host || typeof host.appendChild !== 'function'){
            throw new Error('ECLIPSE requires a scene host');
        }

        if(activeScene){
            throw new Error('An ECLIPSE scene is already active');
        }

        if(!global.CIEclipseRenderer){
            throw new Error('ECLIPSE renderer unavailable');
        }

        if(!global.CIEclipseFlight ||
           !global.CIEclipseWeaponIndicator ||
           !global.CIEclipsePropulsion ||
           !global.CIEclipseRCS){
            throw new Error('ECLIPSE dev17 components unavailable');
        }

        const root = document.createElement('section');
        root.className = 'ci-eclipse-scene';
        root.dataset.missionMode=missionContext.mode;
        root.dataset.missionId=missionContext.missionId;
        root.setAttribute('aria-label', 'ECLIPSE orbital preview');
        root.innerHTML = MARKUP;

        host.appendChild(root);

        /* BEGIN CI158 SHARED DEPLOYMENT COUNTDOWN */
        const deploymentBanner = document.getElementById('banner');
        const deploymentText = document.getElementById('bannerText');

        if(!deploymentBanner || !deploymentText){
            throw new Error('Shared deployment banner unavailable');
        }

        const deploymentParent = deploymentBanner.parentNode;
        const deploymentNext = deploymentBanner.nextSibling;
        let deploymentMs = 0;
        let deploymentComplete = false;
        let deploymentLabel = '';

        root.appendChild(deploymentBanner);
        deploymentBanner.classList.add('ci-eclipse-deployment-banner');
        deploymentBanner.classList.remove('show');

        function deploymentPresent(label, visible){
            if(deploymentLabel !== label){
                deploymentLabel = label;
                deploymentText.textContent = label;
            }
            deploymentBanner.classList.toggle('show',visible);
        }

        function deploymentRelease(){
            deploymentBanner.classList.remove(
                'show','ci-eclipse-deployment-banner'
            );
            deploymentText.textContent = '';

            if(deploymentNext &&
               deploymentNext.parentNode === deploymentParent){
                deploymentParent.insertBefore(
                    deploymentBanner,deploymentNext
                );
            }else{
                deploymentParent.appendChild(deploymentBanner);
            }
        }

        function deploymentAdvance(dt){
            if(deploymentComplete)return false;

            deploymentMs += Math.max(0,dt)*1000;

            if(deploymentMs < 4250){
                const step = Math.floor(deploymentMs/850);
                const within = deploymentMs-step*850;
                deploymentPresent(String(5-step),within<700);
                return true;
            }

            if(deploymentMs < 5150){
                deploymentPresent('SURVIVE',true);
                return true;
            }

            deploymentComplete = true;
            deploymentRelease();

            // CI158 narrative commencement: one-shot notification.
            try{
                options.onDeploymentComplete?.(missionContext);
            }catch(error){
                console.error('ECLIPSE deployment notification',error);
            }

            return false;
        }

        deploymentPresent('5',true);
        /* END CI158 SHARED DEPLOYMENT COUNTDOWN */

        const planet = root.querySelector('.ci-eclipse-planet');
        const stars = root.querySelector('.ci-eclipse-stars');
        const status = root.querySelector('.ci-eclipse-status');
        const ship = root.querySelector('.ci-eclipse-wraith');

        // WRAITH rotates around 50% / 35% of its SVG box.
        // The collection center follows that existing hull pivot.
        let collectionPivotY = 0;

        /* BEGIN CI158 BATCH03 // FLIGHT STATE */

        const flight = global.CIEclipseFlight
            ? global.CIEclipseFlight.create()
            : null;

        const exhaust = root.querySelector('.ci-eclipse-exhaust');

        /* BEGIN DEV17 // WRAITH PRESENTATION */

        const weaponIndicator =
            global.CIEclipseWeaponIndicator.create();

        const propulsion =
            global.CIEclipsePropulsion.create();

        const rcs =
            global.CIEclipseRCS.create();

        const indicatorElement =
            weaponIndicator.mount(ship);

        if(!indicatorElement){
            root.remove();
            throw new Error('WRAITH weapon indicator unavailable');
        }

        // Align with the established hull rotation pivot.
        Object.assign(indicatorElement.style,{
            top:'35%',
            left:'50%',
            width:'112px',
            height:'112px',
            filter:'none'
        });

        const enginePaths = exhaust
            ? Array.from(exhaust.querySelectorAll('path'))
            : [];

        if(enginePaths.length!==2){
            weaponIndicator.destroy();
            root.remove();
            throw new Error('WRAITH engine geometry unavailable');
        }

        exhaust.style.animation='none';
        exhaust.style.transform='none';
        exhaust.style.opacity='1';

        // Scene-level rendering prevents emitted exhaust
        // from inheriting subsequent aircraft rotation.
        const rcsCanvas=document.createElement('canvas');

        rcsCanvas.className='ci-eclipse-rcs-layer';
        rcsCanvas.setAttribute('aria-hidden','true');

        Object.assign(rcsCanvas.style,{
            position:'absolute',
            inset:'0',
            width:'100%',
            height:'100%',
            pointerEvents:'none',
            zIndex:'4'
        });

        // DEV17-RCS-OFF: canvas remains detached.

        const rcsContext=rcsCanvas.getContext('2d');

        if(!rcsContext){
            weaponIndicator.destroy();
            root.remove();
            throw new Error('WRAITH RCS canvas unavailable');
        }

        const rcsVisualPool=Array.from(
            {length:global.CIEclipseRCS.config.maxParticles},
            ()=>({
                active:false,
                x:0,
                y:0,
                dx:0,
                dy:0,
                age:0,
                life:.24,
                opacity:0
            })
        );

        let observedRcsEmissions=0;
        let gunShotAccepted=false;

        function drawPropulsion(state,time){
            const outputs=[state.left,state.right];

            const pulse=reducedMotion()
                ? 1
                : .98+Math.sin(time*16)*.06;

            for(let i=0;i<enginePaths.length;i++){
                const power=Math.max(
                    0,Math.min(1,outputs[i])
                );

                const length=(.10+power*.90)*pulse;

                // Preserve the existing SVG nozzle anchor
                // at y=94 while scaling exhaust length.
                enginePaths[i].setAttribute(
                    'transform',
                    `translate(0 94) scale(1 ${length}) translate(0 -94)`
                );

                enginePaths[i].style.opacity=
                    String(.25+power*.75);
            }
        }

        function clearRcsVisuals(){
            for(const p of rcsVisualPool){
                p.active=false;
            }

            observedRcsEmissions=0;

            rcsContext.setTransform(1,0,0,1,0,0);

            rcsContext.clearRect(
                0,0,rcsCanvas.width,rcsCanvas.height
            );
        }

        function drawRcs(dt,state,flightState,drift){
            const h=flightState.heading*Math.PI/180;

            const centerX=flightState.x*width;

            const centerY=flightState.y*height+
                collectionPivotY+drift;

            // Existing particles remain in scene space.
            for(const p of rcsVisualPool){
                if(!p.active)continue;

                p.age+=dt;

                if(p.age>=p.life){
                    p.active=false;
                    continue;
                }

                p.x+=p.dx*dt;
                p.y+=p.dy*dt;
            }

            if(state.emitted<observedRcsEmissions){
                observedRcsEmissions=0;
            }

            const newCount=Math.min(
                rcsVisualPool.length,
                Math.max(
                    0,state.emitted-observedRcsEmissions
                )
            );

            observedRcsEmissions=state.emitted;

            // Use validated emission timing and direction.
            // Convert new exhaust into scene coordinates
            // exactly once, at emission.
            for(let i=0;i<newCount;i++){
                const p=rcsVisualPool.find(
                    item=>!item.active
                );

                if(!p)break;

                const dx=state.localX*Math.cos(h)-
                    state.localY*Math.sin(h);

                const dy=state.localX*Math.sin(h)+
                    state.localY*Math.cos(h);

                const nozzle=Math.max(
                    12,ship.offsetWidth*.24
                );

                const speed=
                    global.CIEclipseRCS.config.particleSpeed*
                    (.5+.5*state.intensity);

                p.active=true;
                p.x=centerX+dx*nozzle;
                p.y=centerY+dy*nozzle;
                p.dx=dx*speed;
                p.dy=dy*speed;
                p.age=0;
                p.life=global.CIEclipseRCS.config.lifetime;
                p.opacity=state.intensity;
            }

            rcsContext.setTransform(
                ratio,0,0,ratio,0,0
            );

            rcsContext.clearRect(0,0,width,height);

            if(reducedMotion())return;

            rcsContext.fillStyle='#b5edff';

            for(const p of rcsVisualPool){
                if(!p.active)continue;

                const remaining=Math.max(
                    0,1-p.age/p.life
                );

                rcsContext.globalAlpha=
                    p.opacity*remaining;

                rcsContext.beginPath();

                rcsContext.arc(
                    p.x,p.y,
                    .65+remaining*1.1,
                    0,Math.PI*2
                );

                rcsContext.fill();
            }

            rcsContext.globalAlpha=1;
        }

        function suspendPresentation(){
            notifyCombatPropulsion(false,0);
            gunShotAccepted=false;
            weaponIndicator.suspend();
            drawPropulsion(propulsion.suspend(),0);
            rcs.suspend();
            clearRcsVisuals();
        }

        /* END DEV17 // WRAITH PRESENTATION */

        function createWeaponAim(){
            const deadzone = .08;

            let active = false;
            let armed = false;
            let heading = 0;

            function normalize(value){
                return ((value%360)+360)%360;
            }

            function clear(){
                active = false;
                armed = false;
                heading = 0;
            }

            function setInput(horizontal,vertical){
                if(!Number.isFinite(horizontal) ||
                   !Number.isFinite(vertical)){
                    active = false;
                    return false;
                }

                const x = Math.max(-1,Math.min(1,horizontal));
                const y = Math.max(-1,Math.min(1,vertical));

                const magnitude = Math.hypot(x,y);

                if(!armed){
                    if(magnitude<=deadzone){
                        armed = true;
                    }

                    active = false;
                    return false;
                }

                if(magnitude<=deadzone){
                    active = false;
                    return true;
                }

                heading = normalize(
                    Math.atan2(x,-y)*180/Math.PI
                );

                active = true;
                return true;
            }

            function resolve(aircraftHeading){
                const fallback = Number.isFinite(aircraftHeading)
                    ? normalize(aircraftHeading)
                    : 0;

                return active ? heading : fallback;
            }

            function status(){
                return {
                    active,
                    armed,
                    heading
                };
            }

            return Object.freeze({
                setInput,
                resolve,
                clear,
                status
            });
        }

        const weaponAim = createWeaponAim();

        let flightInputArmed = false;

        function setFlightInput(horizontal,vertical){
            if(!flight || !eligible())return false;

            const x = Number.isFinite(horizontal)
                ? horizontal : 0;

            const y = Number.isFinite(vertical)
                ? vertical : 0;

            if(!flightInputArmed){
                if(Math.hypot(x,y) <= .01){
                    flightInputArmed = true;
                }

                flight.clearInput();
                return true;
            }

            flight.setInput(x,y);

            // Left stick controls translation and aircraft orientation.
            if(!flight.status().headingInputArmed){
                flight.setHeadingInput(0,0);
            }

            if(Math.hypot(x,y)>.08){
                flight.setHeadingInput(x,y);
            }else{
                flight.setHeadingInput(0,0);
            }

            return true;
        }

        function clearFlightInput(){
            if(flight){
                flight.clearInput();
                flight.clearHeadingInput();
            }

            flightInputArmed = false;
        }

        /* END CI158 BATCH03 // FLIGHT STATE */

        /* BEGIN CI158 BATCH03 // TARGETING STATE */

        const targeting = global.CIEclipseTargeting
            ? global.CIEclipseTargeting.create()
            : null;

        const targetingLayer = root.querySelector(
            '.ci-eclipse-targeting-layer'
        );

        const collectionRing = root.querySelector(
            '.ci-eclipse-collection-ring'
        );

        const targetReticle = root.querySelector(
            '.ci-eclipse-target-reticle'
        );

        if(!targeting && targetingLayer){
            targetingLayer.hidden = true;
        }

        function setHeadingInput(horizontal, vertical){
            if(!flight || !eligible() || !running){
                weaponAim.clear();
                return false;
            }

            // Retain the public scene interface for controller compatibility.
            // Right stick now controls independent gun orientation.
            return weaponAim.setInput(horizontal,vertical);
        }

        function clearHeadingInput(){
            weaponAim.clear();
            if(targeting)targeting.suspend();
        }

        function cycleTargetSelection(){
            if(!acquisition || !eligible() || !running){
                return null;
            }

            if(ewo.cyberActive())return null;
            return acquisition.cycleSelection(1);
        }


        function drawTargeting(state){
            if(!state || !collectionRing)return;

            const collection = state.collection;
            const diameter = collection.radiusPixels * 2;

            collectionRing.style.width = `${diameter}px`;
            collectionRing.style.height = `${diameter}px`;

            collectionRing.style.transform =
                `translate3d(${collection.pixelX}px, ${collection.pixelY}px, 0) translate(-50%, -50%)`;

            if(targetReticle)targetReticle.hidden = true;
        }

        /* END CI158 BATCH03 // TARGETING STATE */

        /* BEGIN CI158 BATCH04 // ORBITAL CONTACTS */

        const contacts = global.CIEclipseContacts
            ? global.CIEclipseContacts.create()
            : null;

        const encounters = contacts && global.CIEclipseEncounters
            ? global.CIEclipseEncounters.create(contacts,{mode:missionContext.mode})
            : null;

        const contactLayer = root.querySelector(
            '.ci-eclipse-contact-layer'
        );

        const contactNodes = new Map();

        const acquisition =
            contacts && global.CIEclipseAcquisition
                ? global.CIEclipseAcquisition.create(contacts)
                : null;

        function updateAcquisition(){
            if(!acquisition || !targeting)return null;

            const state = acquisition.step(
                ewo.cyberActive()?null:targeting.status().collection
            );

            if(state.lastCollected.length){
                lastCollection =
                    state.lastCollected[
                        state.lastCollected.length-1
                    ];
            }

            return state;
        }

        /* BEGIN CI158 BATCH04 // ENGAGEMENT INTEGRATION */
        const durability=global.CIEclipseDurability.create();

        const engagement =
            contacts && targeting && global.CIEclipseEngagement
                ? global.CIEclipseEngagement.create(
                    contacts,targeting,durability
                )
                : null;

        const triggers = global.CIEclipseTriggers
            ? global.CIEclipseTriggers.create()
            : null;

        const weapons = global.CIEclipseWeapons
            ? global.CIEclipseWeapons.create()
            : null;

        /* BEGIN DEV20 // ENEMY OFFENSIVE SYSTEMS */

        if(!global.CIEclipseEnemyOffense ||
           !global.CIEclipseEnemyProjectiles || !global.CIEclipseIntegrity || !global.CIEclipseDurability){
            weaponIndicator.destroy();
            root.remove();
            throw new Error('ECLIPSE enemy systems unavailable');
        }

        const enemyOffense =
            global.CIEclipseEnemyOffense.create();

        const enemyProjectiles =
            global.CIEclipseEnemyProjectiles.create();

        const integrity=global.CIEclipseIntegrity.create();
        const ewo=global.CIEclipseEWO.create();
        let ewoHeld=false;
        let ewoQueued=false;
        let ewoInputArmed=false;
        let lastEwoHudKey='';
        let ewoPulseVisible=false;

        let combatDefeated=false;
        let sortieSeconds=0;
        let lastSurvivalSecond=-1;
        let missionOutcome=null;
        let outcomeActionTaken=false;
        let lastIntegrityHudKey='';

        const integrityHud=root.querySelector('.ci-eclipse-integrity-hud');
        const shieldValue=root.querySelector('.ci-eclipse-shield-value');
        const hullValue=root.querySelector('.ci-eclipse-hull-value');
        const shieldFill=root.querySelector('.ci-eclipse-shield-fill');
        const hullFill=root.querySelector('.ci-eclipse-hull-fill');
        const integrityStatus=root.querySelector('.ci-eclipse-integrity-status');

        function drawIntegrityHud(){
            const state=integrity.status();
            const shield=Math.ceil(state.shield);
            const hull=Math.ceil(state.hull);
            const key=shield+':'+hull+':'+state.defeated;

            if(key===lastIntegrityHudKey)return;
            lastIntegrityHudKey=key;

            shieldValue.textContent=shield+'/100';
            hullValue.textContent=hull+'/100';
            shieldFill.style.transform='scaleX('+(shield/100)+')';
            hullFill.style.transform='scaleX('+(hull/100)+')';

            integrityHud.dataset.critical=hull<=30?'true':'false';

            integrityStatus.textContent=state.defeated
                ? 'WRAITH LOST'
                : hull<=30?'CRITICAL':'OPERATIONAL';
        }

        /* BEGIN DEV21 // EWO DEFENSIVE SYSTEM */

        const ewoHud=document.createElement('span');
        ewoHud.className='ci-eclipse-ewo-hud';
        ewoHud.textContent='RB EWO READY';
        ewoHud.dataset.phase='READY';
        integrityHud.appendChild(ewoHud);

        const survivalHud=document.createElement('span');
        survivalHud.className='ci-eclipse-survival-hud';
        survivalHud.textContent='SURVIVAL 00:00';
        const commandHud=document.createElement('div');
        commandHud.className='ci-eclipse-command-hud';

        const commandPause=root.querySelector('.ci-eclipse-exit');

        /* CI158 ORBITAL QUICK AUDIO */
if(typeof options.getAudioState==="function" &&
   typeof options.onAudioCycle==="function"){
    const commandAudio=document.createElement("button");
    commandAudio.type="button";
    commandAudio.className="ci-eclipse-audio";
    commandAudio.innerHTML=`
        <svg viewBox="0 0 24 24" width="18" height="18"
             fill="none" stroke="currentColor" stroke-width="1.7"
             stroke-linecap="round" stroke-linejoin="round"
             aria-hidden="true">
            <path d="M3 9h4l5-5v16l-5-5H3z"/>
            <path class="ci-eclipse-audio-wave" d="M15 8a6 6 0 0 1 0 8"/>
            <path class="ci-eclipse-audio-wave-outer" d="M18 5a10 10 0 0 1 0 14"/>
            <path class="ci-eclipse-audio-cross" d="m16 9 6 6m0-6-6 6"/>
        </svg>`;
    function refreshCommandAudio(){
        const state=options.getAudioState();
        commandAudio.dataset.audioState=state;
        const label=state==="off"?"AUDIO OFF":state==="sfx"?"SFX ONLY":"AUDIO ON";
        commandAudio.setAttribute("aria-label",label+" - change audio mode");
        commandAudio.title=label;
    }
    commandAudio.addEventListener("pointerdown",event=>{
        event.stopPropagation();
    });
    commandAudio.addEventListener("pointerup",event=>{
        event.stopPropagation();
    });
    commandAudio.addEventListener("click",event=>{
        event.preventDefault();
        event.stopPropagation();
        options.onAudioCycle();
        refreshCommandAudio();
    });
    refreshCommandAudio();
    commandHud.appendChild(commandAudio);
}
/* END CI158 ORBITAL QUICK AUDIO */
commandHud.appendChild(survivalHud);
        commandHud.appendChild(commandPause);
        root.appendChild(commandHud);

        function wholeSurvivalSeconds(value){
            return Number.isFinite(value)
                ? Math.max(0,Math.floor(value+1e-9))
                : 0;
        }

        function formatSurvivalTime(value){
            const total=wholeSurvivalSeconds(value);
            const hours=Math.floor(total/3600);
            const minutes=Math.floor((total%3600)/60);
            const seconds=total%60;

            const pair=n=>String(n).padStart(2,'0');

            return hours>0
                ? pair(hours)+':'+pair(minutes)+':'+pair(seconds)
                : pair(minutes)+':'+pair(seconds);
        }

        function drawSurvivalHud(){
            const seconds=wholeSurvivalSeconds(sortieSeconds);

            if(seconds===lastSurvivalSecond)return;

            lastSurvivalSecond=seconds;
            survivalHud.textContent=
                'SURVIVAL '+formatSurvivalTime(seconds);
        }

        const ewoPulse=document.createElement('div');
        ewoPulse.className='ci-eclipse-ewo-pulse';
        ewoPulse.setAttribute('aria-hidden','true');
        ewoPulse.hidden=true;
        root.appendChild(ewoPulse);

        function clearEwoInput(){
            ewoHeld=false;
            ewoQueued=false;
            ewoInputArmed=false;
        }

        function setEwoInput(held){
            if(!running || !eligible()){
                clearEwoInput();
                return false;
            }

            if(held!==true){
                ewoHeld=false;
                ewoInputArmed=true;
                return false;
            }

            if(!ewoInputArmed || ewoHeld){
                return false;
            }

            ewoHeld=true;
            ewoInputArmed=false;
            ewoQueued=true;
            return true;
        }

        function hideEwoPulse(){
            if(!ewoPulseVisible)return;

            ewoPulseVisible=false;
            ewoPulse.hidden=true;
        }

        function showEwoPulse(geometry){
            const diameter=geometry.outerRadiusPixels*2;

            ewoPulse.style.left=geometry.pixelX+'px';
            ewoPulse.style.top=geometry.pixelY+'px';
            ewoPulse.style.width=diameter+'px';
            ewoPulse.style.height=diameter+'px';

            ewoPulse.hidden=false;
            ewoPulseVisible=true;
        }

        function drawEwoHud(state){
            const seconds=Math.max(
                0,Math.ceil(state.cooldown-1e-9)
            );

            const label=state.cyberRemaining>0
                ? 'CYBER INTERFERENCE '+Math.ceil(state.cyberRemaining)+'s // EWO'
                : state.phase==='READY'
                ? (touchAvailable()
                    ? 'AUTO EWO READY'
                    : 'RB EWO READY')
                : state.phase==='ACTIVE'
                    ? 'EWO ACTIVE '+Math.max(0,Math.ceil(state.activeRemaining-1e-9))+'s'
                    : 'EWO RECHARGING '+seconds+'s';

            const key=state.phase+':'+label;

            if(key===lastEwoHudKey)return;

            lastEwoHudKey=key;
            ewoHud.textContent=label;
            ewoHud.dataset.phase=state.phase;
            ewoHud.style.color=state.cyberRemaining>0?'#d58aff':'';
        }

        function advanceEwo(dt,list,geometry){
            let state=ewo.status();

            ewo.reconcile(list);

            if(touchDefenseRequested(list,geometry,state)){
                ewoQueued=true;
            }

            if(ewoQueued){
                ewoQueued=false;

                if(!combatDefeated && eligible()){
                    const activation=ewo.activate(
                        geometry,width,height,list,
                        enemyProjectiles.status().projectiles
                    );

                    if(activation.accepted){
                        enemyProjectiles.disruptMissiles(
                            activation.missileIds
                        );

                        ewoPulse.style.borderColor='';
                        ewoPulse.style.boxShadow='';
                        showEwoPulse(activation.geometry);
                    }
                }

                state=ewo.status();
            }

            if(ewoPulseVisible){
                if(state.pulseRemaining<=0){
                    hideEwoPulse();
                }else{
                    const progress=1-Math.min(
                        1,state.pulseRemaining/
                        global.CIEclipseEWO.config.pulseDuration
                    );

                    ewoPulse.style.transform=
                        'translate(-50%,-50%) scale('+
                        (.15+.85*progress)+')';

                    ewoPulse.style.opacity=
                        String(1-progress);
                }
            }

            drawEwoHud(state);
        }

        /* END DEV21 // EWO DEFENSIVE SYSTEM */

        function advanceEnemyCombat(dt,list,phase){
            if(missionOutcome || combatDefeated)return [];
            if(!targeting || width<2 || height<2){
                return [];
            }

            const geometry=targeting.status().collection;

            const player={
                x:geometry.pixelX/width,
                y:geometry.pixelY/height
            };

            // Resolve EWO before incoming collision processing.
            advanceEwo(dt,list,geometry);

            // Advance recharge before processing new collisions.
            integrity.step(dt);

            const incomingState=enemyProjectiles.step(dt,player);

            for(const event of incomingState.events){
                if(event.type==='PLAYER_IMPACT'){
                    integrity.applyHit(event);
                    if(event.mode==='MISSILES'){
                        notifyCombatAudio('EXPLOSION','PLAYER');
                    }
                }
            }

            drawIntegrityHud();

            if(integrity.status().defeated){
                combatDefeated=true;
                return [];
            }

            // Only surviving contacts may launch new attacks.
            const attacks=enemyOffense.step(
                dt,list,player,phase,ewo.isSuppressed
            );

            for(const request of attacks.requests){
                if(request.mode==='CYBER'){
                    const source=list.find(
                        c=>c.id===request.sourceId
                    );

                    if(!source ||
                       !source.active ||
                       !source.revealed ||
                       !source.selectable ||
                       source.entity!=='CYBER' ||
                       !['HOSTILE','IRREGULAR'].includes(
                           source.affiliation
                       ) ||
                       !Number.isFinite(source.x) ||
                       !Number.isFinite(source.y) ||
                       source.x<0 || source.x>1 ||
                       source.y<0 || source.y>1 ||
                       !Number.isFinite(source.pixelX) ||
                       !Number.isFinite(source.pixelY) ||
                       Math.hypot(
                           source.pixelX-geometry.pixelX,
                           source.pixelY-geometry.pixelY
                       )>Math.min(width,height)*.65){
                        continue;
                    }

                    if(ewo.receiveCyber(request.sourceId)){
                        acquisition?.step(null);
                        missilePending=false;missileTargetId=null;
                        notifyCombatAudio('CYBER','ENEMY');
                        showEwoPulse(geometry);
                        ewoPulse.style.borderColor='#c65cff';
                        ewoPulse.style.boxShadow='0 0 18px #c65cff';
                        ewoPulse.style.opacity='1';
                        ewoPulse.style.transform='translate(-50%,-50%) scale(1)';
                        drawEwoHud(ewo.status());
                    }
                    continue;
                }
                const launched=enemyProjectiles.launch(request);
                if(launched?.accepted===true){
                    notifyCombatAudio(request.mode,'ENEMY');
                }
            }

            return enemyProjectiles.status().projectiles;
        }

        /* END DEV20 // ENEMY OFFENSIVE SYSTEMS */

        const weaponHud = root.querySelector(
            '.ci-eclipse-weapon-hud'
        );

        const projectileLayer = document.createElement('div');
        projectileLayer.className = 'ci-eclipse-projectile-layer';
        projectileLayer.setAttribute('aria-hidden','true');
        root.appendChild(projectileLayer);

        const projectileNodes = new Map();

        /* BEGIN DEV18 // LOCALIZED IMPACT EFFECTS */
        const impactEffects = global.CIEclipseEffects
            ? global.CIEclipseEffects.create(projectileLayer)
            : null;
        /* END DEV18 // LOCALIZED IMPACT EFFECTS */

        let lastWeaponResult = null;
        let lastImpactResult = null;

        function drawWeaponHud(){
            if(!weaponHud || !weapons)return;

            const text = touchAvailable()
                ? 'AIM // AUTO GUNS + MISSILES'
                : 'RT GUNS // LT MISSILES';

            if(weaponHud.textContent !== text){
                weaponHud.textContent = text;
            }

            if(weaponHud.dataset.mode !== 'GUNS'){
                weaponHud.dataset.mode = 'GUNS';
            }
        }


        function drawProjectiles(list,incoming=[]){
            const visible = new Set();

            for(const p of list){
                if(p.x < 0 || p.x > 1 ||
                   p.y < 0 || p.y > 1)continue;

                visible.add(p.id);

                let node = projectileNodes.get(p.id);

                if(!node){
                    node = document.createElement('div');
                    node.className = 'ci-eclipse-projectile';
                    node.dataset.mode = p.mode;
                    projectileLayer.appendChild(node);
                    projectileNodes.set(p.id,node);
                }

                const angle = Math.atan2(
                    p.dx,-p.dy
                )*180/Math.PI;

                node.style.transform =
                    `translate3d(${p.pixelX}px,${p.pixelY}px,0) translate(-50%,-50%) rotate(${angle}deg)`;
            }

            // Reuse the existing projectile DOM layer.
            // Enemy keys are namespaced independently.
            for(const p of incoming){
                if(p.x<0 || p.x>1 ||
                   p.y<0 || p.y>1)continue;

                const id='enemy:'+p.id;
                visible.add(id);

                let node=projectileNodes.get(id);

                if(!node){
                    node=document.createElement('div');
                    node.className='ci-eclipse-projectile';
                    node.dataset.mode=p.mode;
                    node.dataset.owner='ENEMY';
                    projectileLayer.appendChild(node);
                    projectileNodes.set(id,node);
                }

                const angle=(p.heading * 180 / Math.PI + 90);

                node.style.transform=
                    `translate3d(${p.x*width}px,${p.y*height}px,0) translate(-50%,-50%) rotate(${angle}deg)`;
            }

            for(const [id,node] of projectileNodes){
                if(!visible.has(id)){
                    node.remove();
                    projectileNodes.delete(id);
                }
            }
        }

        let combatArmed = false;
        let gunHeld = false;
        let missilePending = false;
        let missileHeld = false;
        let missileTargetId = null;

        function clearTriggerInput(){
            combatArmed = false;
            gunHeld = false;
            missilePending = false;
            missileHeld = false;
            missileTargetId = null;

            if(triggers)triggers.suspend();
        }

        function cycleWeapon(){
            return null;
        }

        function setTriggerInput(left,right){
            if(!acquisition || !weapons || !flight ||
               !eligible() || !running){
                clearTriggerInput();
                return null;
            }

            if(!combatArmed){
                if(!left && !right){
                    combatArmed = true;
                }
                return null;
            }

            gunHeld = Boolean(right);

            if(left && !missileHeld){
                const target = acquisition.getTarget();

                missilePending = Boolean(target);
                missileTargetId = target
                    ? target.id : null;
            }

            missileHeld = Boolean(left);

            return null;
        }

        /* BEGIN CI158 ORBITAL COMBAT AUDIO ROUTER */

        function notifyCombatAudio(kind,owner='PLAYER'){
            try{
                options.onCombatAudio?.(kind,owner);
            }catch(_){}
        }

        function notifyCombatPropulsion(active,power=0){
            try{
                options.onCombatPropulsion?.(active,power);
            }catch(_){}
        }

        function stopCombatAudio(){
            try{
                options.onCombatAudioStop?.();
            }catch(_){}
        }

/* END CI158 ORBITAL COMBAT AUDIO ROUTER */

        function advanceCombatInput(){
            gunShotAccepted=false;
            if(!combatArmed || !weapons ||
               !flight || !targeting || !acquisition){
                return;
            }

            if(!weapons.setViewport(width,height)){
                return;
            }

            const geometry = targeting.status().collection;

            const origin = {
                x:geometry.pixelX/width,
                y:geometry.pixelY/height,
                heading:flight.status().heading
            };

            // DEV22: reuse the existing missile queue.
            touchQueueMissile();

            if(ewo.cyberActive()){missilePending=false;missileTargetId=null;}
            if(missilePending){
                missilePending = false;

                const target = acquisition.getTarget();

                if(target &&
                   target.id === missileTargetId){
                    weapons.setMode('MISSILES');

                    lastWeaponResult = weapons.fire(
                        origin,target
                    );
                    if(lastWeaponResult?.accepted===true){
                        notifyCombatAudio('MISSILES','PLAYER');
                    }
                }

                missileTargetId = null;
            }

            if(gunHeld &&
               weapons.status().cooldowns.GUNS <= 1e-9){
                weapons.setMode('GUNS');

                lastWeaponResult = weapons.fire(
                    {
                        ...origin,
                        heading:weaponAim.resolve(origin.heading)
                    },
                    null
                );

                gunShotAccepted=
                    lastWeaponResult?.accepted===true;
                if(gunShotAccepted){
                    notifyCombatAudio('GUNS','PLAYER');
                }
            }
        }

/* END CI158 BATCH04 // ENGAGEMENT INTEGRATION */

        /* BEGIN CI158 BATCH04 // COLLECTION AND REVELATION */

        const affiliationOutlines = Object.freeze({
            FRIENDLY: 'M3 8 H45 V40 H3 Z',
            NEUTRAL: 'M5 5 H43 V43 H5 Z',
            HOSTILE: 'M24 1 L47 24 L24 47 L1 24 Z',
            IRREGULAR: 'M24 2 L45 17 L37 44 H11 L3 17 Z'
        });

        const entitySilhouettes = Object.freeze({
            FIGHTER:
                'M24 8 L28 20 L39 33 L28 29 L24 38 L20 29 L9 33 L20 20 Z',
            INTERCEPTOR:
                'M24 5 L29 19 L36 37 L24 30 L12 37 L19 19 Z',
            TRANSPORT:
                'M21 8 H27 L29 20 L41 26 V31 L29 28 L28 39 H20 L19 28 L7 31 V26 L19 20 Z',
            RECON:
                'M24 7 L27 18 L40 23 L40 27 L27 26 L28 38 H20 L21 26 L8 27 V23 L21 18 Z',
            DRONE:
                'M24 10 L39 29 L29 26 L24 36 L19 26 L9 29 Z',
            SATELLITE:
                'M19 15 H29 V33 H19 Z M5 19 H16 V29 H5 Z M32 19 H43 V29 H32 Z M16 22 H19 V26 H16 Z M29 22 H32 V26 H29 Z',
            CYBER:
                'M19 7 H29 L32 13 L40 17 V31 L32 35 L29 41 H19 L16 35 L8 31 V17 L16 13 Z M26 12 L15 26 H23 L21 36 L34 21 H26 Z'
        });

        let lastCollection = null;

        function collectContact(){
            // Manual assessment retired.
            return null;
        }


        function updateContactIdentity(node,contact){
            const identity = contact.revealed
                ? contact.affiliation + ':' + contact.entity
                : 'UNKNOWN';

            if(node.dataset.identity === identity){
                return;
            }

            node.dataset.identity = identity;
            node.dataset.entity = contact.revealed
                ? contact.entity.toLowerCase()
                : 'unknown';

            node.classList.toggle(
                'is-cyber-threat',
                contact.revealed &&
                contact.entity==='CYBER' &&
                ['HOSTILE','IRREGULAR'].includes(
                    contact.affiliation
                )
            );

            node.dataset.affiliation = contact.revealed
                ? contact.affiliation.toLowerCase()
                : 'unknown';

            const outline = node.querySelector(
                '.ci-eclipse-contact-outline'
            );

            const question = node.querySelector(
                '.ci-eclipse-contact-question'
            );

            const silhouette = node.querySelector(
                '.ci-eclipse-contact-entity'
            );

            if(contact.revealed){
                outline.setAttribute(
                    'd',
                    affiliationOutlines[contact.affiliation] ||
                    'M24 5 L43 24 L24 43 L5 24 Z'
                );

                question.style.display = 'none';

                silhouette.setAttribute(
                    'd',
                    entitySilhouettes[contact.entity] || ''
                );

                silhouette.style.display = '';
            }else{
                outline.setAttribute(
                    'd','M24 5 L43 24 L24 43 L5 24 Z'
                );

                question.style.display = '';
                silhouette.style.display = 'none';
            }
        }

        /* END CI158 BATCH04 // COLLECTION AND REVELATION */

        /* BEGIN DEV20 // TARGET HEALTH PRESENTATION */

        const targetHealthViews=new WeakMap();
        const ewoInterferenceViews=new WeakMap();

        function updateEwoInterference(node,contact){
            const affected=ewo.isDegraded(contact.id);

            if(ewoInterferenceViews.get(node)===affected){
                return;
            }

            ewoInterferenceViews.set(node,affected);

            node.classList.toggle(
                'is-ewo-degraded',affected
            );
        }

        function updateTargetHealth(node,contact){
            const target=durability.get(contact.id);

            const fraction=
                contact.revealed===true &&
                target &&
                !target.destroyed &&
                Number.isFinite(target.fraction)
                    ? Math.max(0,Math.min(1,target.fraction))
                    : 1;

            let view=targetHealthViews.get(node);

            if(fraction>=1 || fraction<=0){
                if(view && !view.track.hidden){
                    view.track.hidden=true;
                }

                return;
            }

            if(!view){
                const track=document.createElement('div');
                const fill=document.createElement('i');

                track.className='ci-eclipse-target-health';
                fill.className='ci-eclipse-target-health-fill';

                track.setAttribute('aria-hidden','true');
                track.appendChild(fill);
                node.appendChild(track);

                view={
                    track,
                    fill,
                    fraction:null,
                    critical:null
                };

                targetHealthViews.set(node,view);
            }

            if(view.track.hidden){
                view.track.hidden=false;
            }

            if(view.fraction!==fraction){
                view.fill.style.transform=
                    `scaleX(${fraction})`;

                view.fraction=fraction;
            }

            const critical=fraction<=.30;

            if(view.critical!==critical){
                view.track.dataset.critical=String(critical);
                view.critical=critical;
            }
        }

        /* END DEV20 // TARGET HEALTH PRESENTATION */

        function drawContacts(list, targetingState){
            if(!contactLayer)return;

            const visible = new Set();
            const local = new Set(
                acquisition ? acquisition.status().localIds : []
            );

            const selected = acquisition
                ? acquisition.status().selectedId : null;

            for(const contact of list){
                if(contact.x < 0 || contact.x > 1 ||
                   contact.y < 0 || contact.y > 1){
                    continue;
                }

                visible.add(contact.id);

                let node = contactNodes.get(contact.id);

                if(!node){
                    node = document.createElement('div');
                    node.className = 'ci-eclipse-orbital-contact';

                    node.innerHTML = `
                        <svg viewBox="0 0 48 48">
                            <path class="ci-eclipse-contact-outline"
                                  d="M24 5 L43 24 L24 43 L5 24 Z"/>
                            <text class="ci-eclipse-contact-question"
                                  x="24" y="30">?</text>
                            <path class="ci-eclipse-contact-entity"
                                  fill-rule="evenodd"/>
                            <path class="ci-eclipse-contact-selection"
                                  d="M2 13 V2 H13 M35 2 H46 V13
                                     M46 35 V46 H35 M13 46 H2 V35"/>
                        </svg>`;

                    contactLayer.appendChild(node);
                    contactNodes.set(contact.id,node);
                }

                updateContactIdentity(node,contact);
                updateTargetHealth(node,contact);
                updateEwoInterference(node,contact);

                node.style.transform =
                    `translate3d(${contact.pixelX}px, ${contact.pixelY}px, 0) translate(-50%, -50%)`;

                node.classList.toggle(
                    'is-local',local.has(contact.id)
                );

                node.classList.toggle(
                    'is-selected',selected === contact.id
                );
            }

            for(const [id,node] of contactNodes){
                if(!visible.has(id)){
                    node.remove();
                    contactNodes.delete(id);
                }
            }
        }

        /* END CI158 BATCH04 // ORBITAL CONTACTS */
        const exit = root.querySelector('.ci-eclipse-exit');

        const ctx = stars.getContext('2d');

        let renderer = null;
        let observer = null;
        let raf = null;
        let disposed = false;
        let running = false;
        let manuallyPaused = false;
        let pauseRevision = 0;
        let pageHidden = false;
        let lastTime = null;
        let elapsed = 0;
        let width = 0;
        let height = 0;
        let ratio = 1;
        let frameCount = 0;

        /* BEGIN CI158 ECLIPSE // FPS INSTRUMENTATION */

        let fpsWindowStart = null;
        let fpsPreviousFrame = null;
        let fpsIntervals = 0;
        let fpsValue = null;
        let fpsElement = null;
        let fpsPreference = false;
        let fpsPreferenceChecked = -Infinity;

        function eclipseFpsEnabled(){
            try{
                const preferences = JSON.parse(
                    global.localStorage.getItem(
                        'ci.display.preferences.v1'
                    ) || '{}'
                );

                return preferences?.fpsCounter === true;
            }catch(error){
                return false;
            }
        }

        function eclipseFpsReset(){
            fpsWindowStart = null;
            fpsPreviousFrame = null;
            fpsIntervals = 0;
            fpsValue = null;

            if(fpsElement){
                fpsElement.hidden = true;
                fpsElement.textContent = '';
            }
        }

        function eclipseFpsTick(now){
            if(!Number.isFinite(now))return;

            if(now - fpsPreferenceChecked >= 1000){
                fpsPreference = eclipseFpsEnabled();
                fpsPreferenceChecked = now;
            }

            if(!fpsPreference || document.hidden){
                eclipseFpsReset();
                return;
            }

            if(!fpsElement){
                fpsElement = root.querySelector(
                    '.ci-eclipse-fps'
                );
            }

            if(!fpsElement)return;

            if(
                fpsPreviousFrame === null ||
                now <= fpsPreviousFrame ||
                now - fpsPreviousFrame > 250
            ){
                eclipseFpsReset();

                fpsWindowStart = now;
                fpsPreviousFrame = now;
                return;
            }

            fpsPreviousFrame = now;
            fpsIntervals++;

            const duration = now - fpsWindowStart;

            if(duration >= 1000){
                fpsValue = Math.round(
                    fpsIntervals * 1000 / duration
                );

                fpsElement.textContent =
                    'FPS // ' + fpsValue;

                fpsElement.hidden = false;

                fpsWindowStart = now;
                fpsIntervals = 0;
            }
        }

        /* END CI158 ECLIPSE // FPS INSTRUMENTATION */
        let contextLost = false;

        const motion = global.matchMedia
            ? global.matchMedia('(prefers-reduced-motion: reduce)')
            : null;

        const starData = Array.from({length: 120}, (_, i) => ({
            x: ((i * 137 + 19) % 997) / 997,
            y: ((i * 293 + 47) % 991) / 991,
            radius: i % 11 === 0 ? 1.35 : .65,
            speed: .004 + (i % 5) * .003,
            alpha: .25 + (i % 7) * .09
        }));

        function reducedMotion(){
            return !!(motion && motion.matches);
        }

        function setStatus(value){
            if(status.textContent !== value){
                status.textContent = value;
            }
        }

        function resize(){
            if(disposed) return;

            const bounds = root.getBoundingClientRect();

            width = Math.max(2, bounds.width);
            height = Math.max(2, bounds.height);

            collectionPivotY = ship.offsetHeight * 0.35;

            if(impactEffects){
                impactEffects.setViewport(width,height);
                impactEffects.setReducedMotion(reducedMotion());
            }

            if(contacts)contacts.setViewport(width,height);
            enemyOffense.setViewport(width,height);
            enemyProjectiles.setViewport(width,height);

            if(targeting){
                targeting.setViewport(width, height);
                drawTargeting(targeting.status());
            }

            ratio = Math.min(
                global.devicePixelRatio || 1,
                1.25
            );

            stars.width = Math.round(width * ratio);
            stars.height = Math.round(height * ratio);

            rcsCanvas.width=1;
            rcsCanvas.height=1;

            rcs.suspend();
            clearRcsVisuals();

            // Keep the indicator proportional to the
            // responsive WRAITH artwork.
            const indicatorSize=Math.max(
                100,ship.offsetWidth*1.18
            );

            indicatorElement.style.width=
                `${indicatorSize}px`;

            indicatorElement.style.height=
                `${indicatorSize}px`;

            if(renderer){
                renderer.resize(width, height, ratio);
            }
        }


        /* BEGIN DEV28 // CYBER ORBITAL TRANSIT */

        const lightTransit =
            root.querySelector('.ci-eclipse-light-transit');

        const lightSatelliteArt = '<svg class="ci-ambient-satellite-art" viewBox="0 0 120 80" aria-hidden="true" focusable="false"><g transform="rotate(-24 60 40)" stroke-linejoin="round" stroke-linecap="round"><path d="M10 25H42V55H10Z M78 25H110V55H78Z" fill="#09232e" stroke="#4cdef7" stroke-width="1.5"/><path d="M20 25V55 M31 25V55 M89 25V55 M100 25V55 M10 35H42 M10 45H42 M78 35H110 M78 45H110" fill="none" stroke="#238ba6" stroke-width=".8"/><path d="M42 38H48 M72 38H78 M42 42H48 M72 42H78" fill="none" stroke="#76e8ff" stroke-width="1.5"/><path d="M52 25H68L74 32V49L67 55H53L46 49V32Z" fill="#0a202c" stroke="#55dff8" stroke-width="1.6"/><path d="M54 31H66V43H54Z" fill="#103a4a" stroke="#36b6d3" stroke-width="1"/><path d="M60 33L64 37L60 41L56 37Z" fill="#8ceeff"/><path d="M50 47H70 M54 51H66" fill="none" stroke="#42cbe5" stroke-width="1"/><path d="M60 25V14L65 10 M55 18H65" fill="none" stroke="#6de8ff" stroke-width="1.5"/><path d="M54 55V61 M66 55V61 M52 61H68" fill="none" stroke="#4cdef7" stroke-width="1.4"/><circle cx="50" cy="32" r="1.2" fill="#a5f5ff"/><circle cx="70" cy="32" r="1.2" fill="#a5f5ff"/></g></svg>';

        const lightRetroSource =
            document.querySelector('.globe-retro-station > i');

        const lightRetroArt = lightRetroSource
            ? lightRetroSource.cloneNode(true)
            : null;

        if(lightRetroArt){
            lightRetroArt.removeAttribute('id');
            lightRetroArt.removeAttribute('title');
            lightRetroArt.removeAttribute('aria-label');

            lightRetroArt.querySelectorAll('[id]').forEach(
                el=>el.removeAttribute('id')
            );

            lightRetroArt.querySelectorAll('text,title').forEach(
                el=>el.remove()
            );
        }

        let lightTransitCycle=-1;
        let lightTransitTime=-1;

        function drawLightTransit(time){
            // DEV28: synchronize with the existing game frame.
            // Skip unchanged time during reduced-motion rendering.
            if(time===lightTransitTime)return;

            lightTransitTime=time;

            const cycle=Math.floor(time/32);
            const local=time-cycle*32;

            // Twelve seconds of transit, twenty seconds idle.
            const progress=local/12;

            if(progress>=1){
                if(!lightTransit.hidden){
                    lightTransit.hidden=true;
                }
                return;
            }

            if(cycle!==lightTransitCycle){
                lightTransitCycle=cycle;

                const retro=cycle%2===1 && lightRetroArt;

                lightTransit.classList.toggle(
                    'ci-eclipse-light-retro',Boolean(retro)
                );

                if(retro){
                    const station=document.createElement('div');

                    station.className=
                        'globe-retro-station ci-light-retro-copy';

                    station.setAttribute('aria-hidden','true');

                    station.appendChild(
                        lightRetroArt.cloneNode(true)
                    );

                    lightTransit.replaceChildren(station);
                }else{
                    lightTransit.innerHTML=lightSatelliteArt;
                }
            }

            const direction=cycle%2===0?1:-1;

            const x=direction===1
                ? -.12+progress*1.24
                : 1.12-progress*1.24;

            const y=.48+Math.sin(progress*Math.PI)*.12;

            lightTransit.style.transform=
                'translate3d('+(x*width).toFixed(3)+'px,'+
                (y*height).toFixed(3)+'px,0) translate(-50%,-50%)';

            if(lightTransit.hidden){
                lightTransit.hidden=false;
            }
        }

        /* END DEV28 // CYBER ORBITAL TRANSIT */
        function drawStars(time){
            drawLightTransit(time);
            if(!ctx) return;

            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            ctx.clearRect(0, 0, width, height);

            for(const star of starData){
                // DEV24 // Depth using the existing star population.
                const near = star.radius > 1;
                const y = ((star.y + time * star.speed
                    * (near ? 1.15 : 0.65)) % 1)
                    * height;

                ctx.globalAlpha = Math.min(
                    1, star.alpha * (near ? 1.12 : 0.72)
                );
                ctx.fillStyle = near ? '#f0f5ff' : '#afc7e8';

                ctx.beginPath();
                ctx.arc(
                    star.x * width,
                    y,
                    star.radius,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }

            ctx.globalAlpha = 1;
        }

        /* BEGIN DEV22 TOUCH INPUT */

        const touchConfig=Object.freeze({
            deadzone:.08,
            enemyThreshold:2,
            projectileThreshold:2
        });

        const touchCapable=
            Number(global.navigator?.maxTouchPoints || 0)>0 ||
            global.matchMedia?.('(pointer: coarse)')?.matches===true;

        let physicalInputOwner=true;
        let touchNeedsNeutral=true;

        function updateTouchOwnershipLayout(){
            root.classList.toggle(
                'ci-eclipse-touch-owner',
                touchCapable && !physicalInputOwner
            );
        }

        const touchLayer=document.createElement('div');
        touchLayer.className='ci-eclipse-touch-layer';
        touchLayer.hidden=true;

        const touchSticks=[];

        function touchAvailable(){
            return touchCapable &&
                !physicalInputOwner &&
                deploymentComplete &&
                running &&
                eligible() &&
                document.hasFocus();
        }

        function resetTouchStick(stick){
            const pointer=stick.pointer;

            stick.pointer=null;
            stick.x=0;
            stick.y=0;

            stick.knob.style.transform='translate(-50%,-50%)';

            if(pointer!==null){
                try{
                    if(stick.base.hasPointerCapture(pointer)){
                        stick.base.releasePointerCapture(pointer);
                    }
                }catch(error){}
            }
        }

        function clearTouchInput(){
            for(const stick of touchSticks){
                resetTouchStick(stick);
            }

            touchNeedsNeutral=true;
        }

        function createTouchStick(side,label){
            const base=document.createElement('div');
            const knob=document.createElement('div');

            base.className='ci-eclipse-touch-stick is-'+side;
            base.setAttribute('aria-label',label);

            knob.className='ci-eclipse-touch-knob';

            base.appendChild(knob);
            touchLayer.appendChild(base);

            const stick={
                base,
                knob,
                pointer:null,
                x:0,
                y:0,
                cx:0,
                cy:0,
                radius:1
            };

            touchSticks.push(stick);

            function update(event){
                const dx=(event.clientX-stick.cx)/stick.radius;
                const dy=(event.clientY-stick.cy)/stick.radius;
                const divisor=Math.max(1,Math.hypot(dx,dy));

                stick.x=dx/divisor;
                stick.y=dy/divisor;

                stick.knob.style.transform=
                    'translate(-50%,-50%) translate('+
                    (stick.x*stick.radius)+'px,'+
                    (stick.y*stick.radius)+'px)';
            }

            base.addEventListener('pointerdown',event=>{
                if(event.pointerType!=='touch' ||
                   !touchAvailable() ||
                   touchNeedsNeutral ||
                   stick.pointer!==null)return;

                event.preventDefault();
                event.stopPropagation();

                const bounds=base.getBoundingClientRect();

                stick.cx=bounds.left+bounds.width/2;
                stick.cy=bounds.top+bounds.height/2;
                stick.radius=Math.max(1,bounds.width*.32);
                stick.pointer=event.pointerId;

                try{
                    base.setPointerCapture(event.pointerId);
                }catch(error){
                    resetTouchStick(stick);
                    return;
                }

                update(event);
            });

            base.addEventListener('pointermove',event=>{
                if(stick.pointer!==event.pointerId)return;

                event.preventDefault();
                event.stopPropagation();

                if(!touchAvailable()){
                    resetTouchStick(stick);
                    return;
                }

                update(event);
            });

            function release(event){
                if(stick.pointer!==event.pointerId)return;

                resetTouchStick(stick);

                if(side==='right' && !physicalInputOwner){
                    setHeadingInput(0,0);
                    setTriggerInput(false,false);
                    missilePending=false;
                    missileTargetId=null;
                }

                if(side==='left' && !physicalInputOwner){
                    setFlightInput(0,0);
                }
            }

            base.addEventListener('pointerup',release);
            base.addEventListener('pointercancel',release);
            base.addEventListener('lostpointercapture',release);

            return stick;
        }

        const touchLeft=createTouchStick('left','Flight');
        const touchRight=createTouchStick('right','Aim and fire');

        root.appendChild(touchLayer);

        function setPhysicalInputOwner(connected){
            const next=connected===true;

            if(next===physicalInputOwner)return;

            physicalInputOwner=next;
            updateTouchOwnershipLayout();
            clearPauseCombatInput();
            touchLayer.hidden=true;
        }

        function touchAimActive(){
            return touchAvailable() &&
                !touchNeedsNeutral &&
                touchRight.pointer!==null &&
                Math.hypot(touchRight.x,touchRight.y)>
                    touchConfig.deadzone;
        }

        function advanceTouchInput(){
            const available=touchAvailable();

            if(!available){
                if(!physicalInputOwner &&
                   (!touchNeedsNeutral || !touchLayer.hidden)){
                    clearPauseCombatInput();
                }

                touchLayer.hidden=true;
                return;
            }

            if(touchNeedsNeutral){
                setFlightInput(0,0);
                setHeadingInput(0,0);
                setTriggerInput(false,false);
                setEwoInput(false);

                touchNeedsNeutral=false;
                touchLayer.hidden=false;
                return;
            }

            touchLayer.hidden=false;

            setFlightInput(touchLeft.x,touchLeft.y);
            setHeadingInput(touchRight.x,touchRight.y);

            setTriggerInput(false,touchAimActive());
        }

        function touchQueueMissile(){
            if(!touchAimActive() ||
               !combatArmed ||
               !gunHeld ||
               missilePending ||
               weapons.status().cooldowns.MISSILES>1e-9){
                return false;
            }

            const target=acquisition.getTarget();

            if(!target ||
               target.selectable!==true ||
               target.revealed!==true ||
               !['HOSTILE','IRREGULAR'].includes(target.affiliation) ||
               !acquisition.status().eligibleIds.includes(target.id)){
                return false;
            }

            missilePending=true;
            missileTargetId=target.id;

            return true;
        }

        function touchDefenseRequested(list,geometry,state){
            if(!touchAvailable() ||
               touchNeedsNeutral ||
               state.phase!=='READY' ||
               state.suspended ||
               !geometry ||
               width<2 || height<2 ||
               !Number.isFinite(geometry.radiusPixels) ||
               geometry.radiusPixels<=0){
                return false;
            }

            const radiusSquared=
                geometry.radiusPixels*geometry.radiusPixels;

            function nearby(item){
                if(!item ||
                   !Number.isFinite(item.x) ||
                   !Number.isFinite(item.y) ||
                   item.x<0 || item.x>1 ||
                   item.y<0 || item.y>1)return false;

                const dx=item.x*width-geometry.pixelX;
                const dy=item.y*height-geometry.pixelY;

                return dx*dx+dy*dy<=radiusSquared;
            }

            let enemies=0;

            for(const contact of list){
                if(contact.revealed===true &&
                   ['HOSTILE','IRREGULAR'].includes(contact.affiliation) &&
                   ['FIGHTER','INTERCEPTOR','DRONE','CYBER'].includes(contact.entity) &&
                   nearby(contact)){
                    if(contact.entity==='CYBER'&&ewo.cyberActive())return true;
                    enemies++;

                    if(enemies>=touchConfig.enemyThreshold){
                        return true;
                    }
                }
            }

            let threats=0;

            for(const projectile of enemyProjectiles.status().projectiles){
                if(nearby(projectile)){
                    threats++;

                    if(threats>=touchConfig.projectileThreshold){
                        return true;
                    }
                }
            }

            return false;
        }

        /* END DEV22 TOUCH INPUT */

        function eligible(){
            return !disposed && !combatDefeated && !manuallyPaused &&
                !document.hidden &&
                !pageHidden &&
                !contextLost;
        }

        /* BEGIN DEV21 // MANUAL PAUSE */

        function stopPausedFrame(){
            lastTime=null;
            if(raf!==null){
                global.cancelAnimationFrame(raf);
                raf=null;
            }
        }

        function clearPauseCombatInput(){
            clearTouchInput();
            touchLayer.hidden=true;
            flightInputArmed=false;
            if(flight){
                flight.clearInput();
                flight.clearHeadingInput();
            }
            weaponAim.clear();
            clearTriggerInput();
            clearEwoInput();
        }


        function openPause(){
            if(missionOutcome || combatDefeated)return false;
            if(!eligible() || manuallyPaused)return false;

            manuallyPaused=true;
            pauseRevision++;

            stopPausedFrame();
            clearPauseCombatInput();

            root.classList.add('ci-eclipse-manually-paused');
            exit.hidden=true;

            return true;
        }

        function resumePause(){
            if(missionOutcome || combatDefeated)return false;
            if(disposed || !manuallyPaused ||
               document.hidden || pageHidden || contextLost){
                return false;
            }

            manuallyPaused=false;
            pauseRevision++;


            root.classList.remove('ci-eclipse-manually-paused');
            exit.hidden=false;

            clearPauseCombatInput();
            lastTime=null;
            eclipseFpsReset();

            // A normal manual pause preserves running=true.
            // Genuine lifecycle suspension sets running=false.
            if(!running){
                schedule();
            }else if(raf===null && eligible()){
                raf=global.requestAnimationFrame(frame);
            }

            exit.blur();
            return true;
        }


        function togglePause(){
            return manuallyPaused ? resumePause() : openPause();
        }


        /* END DEV21 // MANUAL PAUSE */

        function suspend(){
            stopCombatAudio();
            clearTouchInput();
            touchLayer.hidden=true;
            if(manuallyPaused && !disposed && !contextLost){
                stopPausedFrame();
                clearPauseCombatInput();
                return;
            }
            if(impactEffects)impactEffects.suspend();
            suspendPresentation();
            weaponAim.clear();
            clearTriggerInput();
            if(engagement)engagement.suspend();
            if(acquisition)acquisition.suspend();
            if(weapons)weapons.suspend();
            enemyOffense.suspend();
            enemyProjectiles.suspend();
            integrity.suspend();
            ewo.suspend();
            clearEwoInput();
            hideEwoPulse();
            durability.suspend();
            drawProjectiles([]);
            if(flight)flight.suspend();
            if(targeting)targeting.suspend();
            if(contacts)contacts.suspend();
            flightInputArmed = false;
            eclipseFpsReset();
            running = false;
            lastTime = null;

            if(raf !== null){
                global.cancelAnimationFrame(raf);
                raf = null;
            }
        }

        function schedule(){
            if(missionOutcome || combatDefeated)return;
            if(!eligible() || raf !== null) return;

            if(contacts)contacts.resume();
            if(acquisition)acquisition.resume();
            if(weapons)weapons.resume();
            if(impactEffects)impactEffects.resume();
            if(engagement)engagement.resume();

            // schedule() is also called after every frame.
            // Resume enemy engines only on a lifecycle transition.
            if(!running){
                enemyOffense.resume();
                enemyProjectiles.resume();
                integrity.resume(); durability.resume();
                ewo.resume();
                clearEwoInput();
            }

            running = true;
            raf = global.requestAnimationFrame(frame);
        }

        function frame(now){
            raf = null;
            if(missionOutcome || combatDefeated)return;

            if(manuallyPaused)return;

            if(!eligible()){
                suspend();
                return;
            }

            const dt = lastTime === null
                ? 0
                : Math.min(.05, Math.max(0, (now - lastTime) / 1000));

            lastTime = now;

            if(!deploymentComplete){
                clearPauseCombatInput();

                if(deploymentAdvance(dt)){
                    if(!reducedMotion())elapsed += dt;
                    drawStars(elapsed);
                    if(renderer)renderer.render({time:elapsed});
                    schedule();
                    return;
                }

                // Require fresh neutral input after deployment.
                clearPauseCombatInput();
                lastTime = null;
                schedule();
                return;
            }

            advanceTouchInput();

            sortieSeconds += dt;
            drawSurvivalHud();

            const flightState = flight
                ? flight.step(dt)
                : null;

            // Targeting updates after the WRAITH transform so
            // the collection geometry follows the rendered hull.

            if(!reducedMotion()){
                elapsed += dt;
            }

            drawStars(elapsed);

            if(renderer){
                renderer.render({time: elapsed});

                const state = renderer.status();

                setStatus(
                    state.failed ? 'EARTH TEXTURE ERROR' :
                    state.ready ? 'ORBITAL LINK ESTABLISHED' :
                    'ESTABLISHING ORBITAL LINK'
                );
            }

            if(flightState){
                const offsetX = (flightState.x - .50) * width;
                const offsetY = (flightState.y - .59) * height;

                const drift = reducedMotion()
                    ? 0
                    : Math.sin(elapsed * .7) * 2;

                const heading = flightState.heading;

                ship.style.transform =
                    `translate3d(calc(-50% + ${offsetX}px), ${offsetY + drift}px, 0) rotate(${heading}deg)`;

                if(targeting){
                    targeting.setShipPosition(
                        flightState.x,
                        flightState.y +
                            (collectionPivotY + drift) / height
                    );
                }

                const propulsionState=
                    propulsion.step(dt,flightState);
                notifyCombatPropulsion(
                    deploymentComplete && !manuallyPaused &&
                    !missionOutcome && !combatDefeated,
                    propulsionState.movementDemand
                );

                drawPropulsion(
                    propulsionState,elapsed
                );

                // DEV17-RCS-OFF:
                // RCS simulation and rendering disabled
                // for native performance isolation.
            }else{
                const drift = reducedMotion()
                    ? 0
                    : Math.sin(elapsed * .7) * 2;

                const bank = reducedMotion()
                    ? 0
                    : Math.sin(elapsed * .45) * 1.4;

                ship.style.transform =
                    `translate(-50%, ${drift}px) rotate(${bank}deg)`;
            }

            const encounterState=encounters
                ? encounters.step(dt)
                : null;

            /* CI158 contextual soundtrack notification */
            if(typeof options.onSoundtrackTick==='function'){
                try{
                    options.onSoundtrackTick(
                        dt,encounterState?.phase || 'PATROL'
                    );
                }catch(error){
                    console.error('ECLIPSE soundtrack notification',error);
                }
            }

            // Advance defensive timing exactly once per frame.
            ewo.step(dt);

            const contactState = contacts
                ? contacts.step(
                    dt,flightState,ewo.movementMultiplier
                )
                : null;

            if(contactState){
                durability.reconcile(contactState.contacts);
            }

            updateAcquisition();

            let liveContacts = contacts
                ? contacts.status().contacts : [];

            advanceCombatInput();

            if(flightState){
                weaponIndicator.step(dt,{
                    hullHeading:flightState.heading,
                    aimHeading:weaponAim.resolve(
                        flightState.heading
                    ),
                    shotAccepted:gunShotAccepted,
                    visible:true
                });
            }else{
                weaponIndicator.suspend();
            }

            if(impactEffects){
                impactEffects.setReducedMotion(reducedMotion());
                impactEffects.step(dt);
            }

            if(weapons){
                weapons.setViewport(width,height);

                const weaponState = weapons.step(
                    dt,liveContacts
                );

                if(impactEffects){
                    for(const event of weaponState.events){
                        if(event.type === 'IMPACT' ||
                           event.type === 'UNKNOWN_IMPACT'){
                            impactEffects.emit(event);
                        }
                    }
                }

                if(engagement){
                    for(const impact of weaponState.events){
                        if(impact.type === 'IMPACT' ||
                           impact.type === 'UNKNOWN_IMPACT'){
                            lastImpactResult =
                                engagement.resolveImpact(impact);
                            if(lastImpactResult?.accepted===true &&
                               (impact.mode==='MISSILES' ||
                                lastImpactResult.terminal===true)){
                                notifyCombatAudio('EXPLOSION','ENEMY');
                            }
                            if(lastImpactResult?.accepted===true &&
                               lastImpactResult.terminal===true &&
                               lastImpactResult.correct===true){
                                try{
                                    options.onEnemyDestroyed?.(lastImpactResult.affiliation);
                                }catch(_){}
                            }
                            // BEGIN DEV18 // DESTRUCTION PRESENTATION
                            if(lastImpactResult &&
                               lastImpactResult.accepted &&
                               lastImpactResult.terminal===true &&
                               impactEffects &&
                               typeof impactEffects.emitDestruction === 'function'){
                                impactEffects.emitDestruction(lastImpactResult);
                            }
                            // END DEV18 // DESTRUCTION PRESENTATION

                            /* CI158 IMMEDIATE ENGAGEMENT TERMINATION */
                            if(terminateEngagementViolation())return;
                            /* END CI158 IMMEDIATE ENGAGEMENT TERMINATION */
                        }
                    }
                }

                if(contacts){
                    liveContacts = contacts.status().contacts;
                }

                if(terminateEngagementViolation())return;

                const incoming=advanceEnemyCombat(
                    dt,
                    liveContacts,
                    encounterState?.phase || 'PATROL'
                );

                if(combatDefeated){
                    captureMissionOutcome();
                    suspend();
                    drawIntegrityHud();
                    setStatus('WRAITH LOST');
                    showMissionOutcome();
                    return;
                }

                drawProjectiles(
                    weaponState.projectiles,
                    incoming
                );

                drawWeaponHud();
            }

            let targetingState = null;
            if(targeting){
                targeting.updateContacts(liveContacts);
                targetingState = targeting.step(dt);
                drawTargeting(targetingState);
            }

            if(acquisition)acquisition.refresh();
            drawContacts(liveContacts,targetingState);

            frameCount++;
            eclipseFpsTick(now);

            schedule();
        }

        /* BEGIN DEV20 // MISSION OUTCOME */

        let missionPersistenceStatus='UNCONFIRMED';

        function missionOutcomePresentation(context,status,result){
            if(result?.outcome==="INTELLIGENCE_FAILURE"){
                return {
                    kicker:context.mode+" // OA ECLIPSE",
                    title:"INTELLIGENCE FAILURE",
                    narrative:"A friendly or neutral contact was destroyed. Command has terminated orbital operations.",
                    status:"ENGAGEMENT VIOLATION // SORTIE DISQUALIFIED",
                    confirmed:false
                };
            }

            const mode=context.mode;

            if(mode==='CAMPAIGN'){
                const complete=
                    status==='CAMPAIGN_COMPLETE' ||
                    status==='CAMPAIGN_ALREADY_COMPLETE';

                return {
                    kicker:'CAMPAIGN 07 // OA ECLIPSE // 07-01',
                    title:'WRAITH LOST',
                    narrative:'Orbital opposition overwhelmed WRAITH. The interception sortie has terminated.',
                    status:status==='CAMPAIGN_COMPLETE'
                        ?'CAMPAIGN COMPLETE // ARCADE UNLOCKED'
                        :status==='CAMPAIGN_ALREADY_COMPLETE'
                        ?'CAMPAIGN REPLAY // COMPLETION RETAINED'
                        :status==='NON_PERSISTENT'
                        ?'DEVELOPMENT ACCESS // PROGRESSION DISABLED'
                        :'CAMPAIGN COMPLETION NOT CONFIRMED',
                    confirmed:complete
                };
            }

            if(mode==='ARCADE'){
                return {
                    kicker:'ARCADE // OA ECLIPSE',
                    title:'WRAITH LOST',
                    narrative:'Endless orbital operations terminated. Review sortie performance below.',
                    status:status==='ARCADE_NEW_RECORD'
                        ?'NEW PERSONAL SURVIVAL RECORD'
                        :status==='ARCADE_RECORD_RETAINED'
                        ?'PERSONAL BEST RETAINED'
                        :status==='NON_PERSISTENT'
                        ?'DEVELOPMENT ACCESS // RECORDS DISABLED'
                        :'SURVIVAL RECORD NOT CONFIRMED',
                    confirmed:
                        status==='ARCADE_NEW_RECORD' ||
                        status==='ARCADE_RECORD_RETAINED'
                };
            }

            return {
                kicker:'DEVELOPMENT // OA ECLIPSE',
                title:'WRAITH LOST',
                narrative:'Orbital systems test terminated.',
                status:'TEST SORTIE // PROGRESSION DISABLED',
                confirmed:false
            };
        }

        /* CI158 ORBITAL ENGAGEMENT INTEGRITY */
        function engagementIntegrityFailed(){
            if(missionContext.mode==='ARCADE')return false;
            const counters=durability.status().counters;
            return (counters.friendlyDestroyed || 0)>0 ||
                   (counters.neutralDestroyed || 0)>0;
        }

        function terminateEngagementViolation(){
            if(missionOutcome)return true;
            if(!engagementIntegrityFailed())return false;
            combatDefeated=true;
            captureMissionOutcome();
            suspend();
            drawIntegrityHud();
            integrityStatus.textContent="INTELLIGENCE FAILURE";
            setStatus("INTELLIGENCE FAILURE");
            showMissionOutcome();
            return true;
        }
        /* END CI158 ORBITAL ENGAGEMENT INTEGRITY */

        function captureMissionOutcome(){
            if(missionOutcome)return missionOutcome;

            const player=integrity.status();

            const violation=engagementIntegrityFailed();

            if(!violation && !player.defeated)return null;

            const decisions=engagement
                ? engagement.status().counters : {};

            const targets=durability.status().counters;
            const damage=player.counters;
            const cyber=ewo.status().counters;
            const incoming=enemyProjectiles.status().counters;

            missionOutcome=Object.freeze({
                outcome:violation?"INTELLIGENCE_FAILURE":"DEFEAT",
                terminationReason:violation
                    ?"PROTECTED CONTACT DESTROYED"
                    :"HULL DEPLETED",
                shieldRemaining:player.shield,
                hullRemaining:player.hull,
                missionContext,
                seconds:wholeSurvivalSeconds(sortieSeconds),
                correct:decisions.correct || 0,
                incorrect:decisions.incorrect || 0,
                destroyed:targets.destroyed || 0,
                hostileDestroyed:targets.hostileDestroyed || 0,
                irregularDestroyed:targets.irregularDestroyed || 0,
                friendlyDestroyed:targets.friendlyDestroyed || 0,
                neutralDestroyed:targets.neutralDestroyed || 0,
                damageInflicted:Math.round(targets.damage || 0),
                shieldDamage:Math.round(damage.shieldDamage || 0),
                hullDamage:Math.round(damage.hullDamage || 0),
                hitsReceived:damage.hits || 0,
                ewoActivations:cyber.activations || 0,
                missilesDisrupted:incoming.disrupted || 0,
                suppressionEvents:cyber.suppressionSelections || 0,
                degradationEvents:cyber.degradationSelections || 0
            });

            if(typeof options.onOutcome==='function'){
                try{
                    missionPersistenceStatus=options.onOutcome(missionOutcome) || 'UNCONFIRMED';
                }catch(error){
                    console.error('ECLIPSE outcome persistence:',error);
                }
            }

            return missionOutcome;
        }

        function activateOutcomeAction(action){
            if(disposed || !missionOutcome || outcomeActionTaken){
                return false;
            }

            if(action!=='REDEPLOY' && action!=='EXIT'){
                return false;
            }

            outcomeActionTaken=true;

            if(action==='REDEPLOY' &&
               typeof options.onRedeploy==='function'){
                options.onRedeploy();
            }else{
                onExit();
            }

            return true;
        }

        function showMissionOutcome(){
            if(root.querySelector('.ci-eclipse-aar'))return;

            const result=captureMissionOutcome();
            if(!result)return;

            const survivalTime=formatSurvivalTime(
                result.seconds
            );

            if(result.outcome==="DEFEAT"){
                notifyCombatAudio('EXPLOSION','PLAYER');
                ship.classList.add('ci-eclipse-wraith-destroyed');
            }

            if(targetingLayer)targetingLayer.hidden=true;

            exit.hidden=true;

            const presentation=missionOutcomePresentation(
                result.missionContext,
                missionPersistenceStatus,
                result
            );

            if(typeof options.onShowOutcome==='function'){
                try{
                    if(options.onShowOutcome(
                        result,
                        presentation,
                        activateOutcomeAction
                    )===true){
                        return;
                    }
                }catch(error){
                    console.error('ECLIPSE AAR handoff:',error);
                }
            }

            const overlay=document.createElement('div');
            overlay.className='ci-eclipse-aar ci-eclipse-command-popup';
            overlay.setAttribute('role','dialog');
            overlay.setAttribute('aria-modal','true');
            overlay.setAttribute(
                'aria-label',
                'ECLIPSE after action review'
            );

            overlay.innerHTML=`
                <div class="ci-eclipse-aar-panel menupanel ci-popup-panel ci-popup-structured ci-results-popup">
                    <header class="ci-eclipse-command-header">
                        <div class="menu-kicker">${presentation.kicker}</div>
                        <div class="menu-title small">AFTER ACTION REVIEW</div>
                        <div class="ci-eclipse-command-sub">${presentation.title}</div>
                    </header>
                    <div class="ci-eclipse-command-body" data-ci-menu-scroll>
                        <p class="brief-copy">${presentation.narrative}</p>
                        <div class="ci-eclipse-result-status ${presentation.confirmed?'confirmed':''}">
                            ${presentation.status}
                        </div>
                    <div class="ci-eclipse-aar-stats result-body">
                        <span>SURVIVAL TIME</span>
                        <strong>${survivalTime}</strong>
                        <span>CORRECT ENGAGEMENTS</span>
                        <strong>${result.correct}</strong>
                        <span>INCORRECT ENGAGEMENTS</span>
                        <strong>${result.incorrect}</strong>
                        <span>TARGETS DESTROYED</span>
                        <strong>${result.destroyed}</strong>
                        ${(result.outcome==="INTELLIGENCE_FAILURE"||result.friendlyDestroyed>0||result.neutralDestroyed>0)?`
                        <span>FRIENDLY CONTACTS DESTROYED</span>
                        <strong>${result.friendlyDestroyed}</strong>
                        <span>NEUTRAL CONTACTS DESTROYED</span>
                        <strong>${result.neutralDestroyed}</strong>
                        <span>SHIELD REMAINING</span>
                        <strong>${Math.ceil(result.shieldRemaining)}%</strong>
                        <span>HULL REMAINING</span>
                        <strong>${Math.ceil(result.hullRemaining)}%</strong>
                        `:""}
                        <span>DAMAGE INFLICTED</span>
                        <strong>${result.damageInflicted}</strong>
                        <span>SHIELD DAMAGE</span>
                        <strong>${result.shieldDamage}</strong>
                        <span>HULL DAMAGE</span>
                        <strong>${result.hullDamage}</strong>
                        <span>HITS RECEIVED</span>
                        <strong>${result.hitsReceived}</strong>
                        <span class="ci-eclipse-aar-cyber">EWO ACTIVATIONS</span>
                        <strong>${result.ewoActivations}</strong>
                        <span class="ci-eclipse-aar-cyber">MISSILES DISRUPTED</span>
                        <strong>${result.missilesDisrupted}</strong>
                        <span class="ci-eclipse-aar-cyber">SUPPRESSION EVENTS</span>
                        <strong>${result.suppressionEvents}</strong>
                        <span class="ci-eclipse-aar-cyber">DEGRADATION EVENTS</span>
                        <strong>${result.degradationEvents}</strong>
                    </div>
                    </div><div class="ci-eclipse-aar-actions ci-eclipse-command-footer">
                        <button type="button" class="menu-primary" data-action="REDEPLOY">
                            REDEPLOY
                        </button>
                        <button type="button" class="menu-secondary active" data-action="EXIT">
                            RETURN TO OPERATIONS
                        </button>
                    </div>
                </div>`;

            root.appendChild(overlay);

            const redeploy=overlay.querySelector(
                '[data-action="REDEPLOY"]'
            );

            const leave=overlay.querySelector(
                '[data-action="EXIT"]'
            );

            redeploy.addEventListener('click',()=>{
                activateOutcomeAction('REDEPLOY');
            });

            leave.addEventListener('click',()=>{
                activateOutcomeAction('EXIT');
            });

            redeploy.focus({preventScroll:true});
        }

        /* END DEV20 // MISSION OUTCOME */

        function onVisibility(){
            if(eligible()){
                schedule();
            }else{
                suspend();
            }
        }

        function onPageHide(){
            pageHidden = true;
            suspend();
        }

        function onPageShow(){
            pageHidden = false;
            onVisibility();
        }

        function onContextLost(event){
            event.preventDefault();
            contextLost = true;
            suspend();
            setStatus('ORBITAL RENDERER INTERRUPTED');
        }

        function onContextRestored(){
            if(disposed) return;

            try{
                if(renderer) renderer.dispose();

                renderer = global.CIEclipseRenderer.create(planet);
                contextLost = false;

                resize();
                onVisibility();
            }catch(error){
                contextLost = true;
                setStatus('ORBITAL RENDERER UNAVAILABLE');
            }
        }

        function onExit(){
            dispose();

            if(typeof options.onExit === 'function'){
                options.onExit();
            }
        }

        function dispose(){
            stopCombatAudio();
            if(!deploymentComplete){
                deploymentComplete=true;
                deploymentRelease();
            }
            if(disposed) return;

            disposed = true;
            suspend();

            document.removeEventListener(
                'visibilitychange', onVisibility
            );

            global.removeEventListener('pagehide', onPageHide);
            global.removeEventListener('pageshow', onPageShow);
            global.removeEventListener('resize', resize);

            planet.removeEventListener(
                'webglcontextlost', onContextLost
            );

            planet.removeEventListener(
                'webglcontextrestored', onContextRestored
            );

            exit.removeEventListener('click', openPause);

            if(observer) observer.disconnect();
            if(renderer) renderer.dispose();

            if(contacts)contacts.reset();
            if(acquisition)acquisition.reset();
            if(engagement)engagement.reset();
            if(weapons)weapons.reset();
            enemyOffense.reset();
            enemyProjectiles.reset();
            integrity.reset();
            ewo.reset();
            clearEwoInput();
            hideEwoPulse();
            durability.reset();
            drawProjectiles([]);
            lastWeaponResult = null;
            lastImpactResult = null;
            if(triggers)triggers.reset();
            contactNodes.clear();

            if(impactEffects)impactEffects.destroy();
            weaponIndicator.destroy();
            rcsCanvas.remove();

            root.remove();
            activeScene = null;
        }

        try{
            if(!ctx){
                throw new Error('ECLIPSE starfield canvas unavailable');
            }

            renderer = global.CIEclipseRenderer.create(planet);

            document.addEventListener(
                'visibilitychange', onVisibility
            );

            global.addEventListener('pagehide', onPageHide);
            global.addEventListener('pageshow', onPageShow);
            global.addEventListener('resize', resize);

            planet.addEventListener(
                'webglcontextlost', onContextLost
            );

            planet.addEventListener(
                'webglcontextrestored', onContextRestored
            );

            exit.addEventListener('click', ()=>{
                if(!eligible())return;

                root.dispatchEvent(new CustomEvent(
                    'ci-eclipse-command-hold-request',
                    {bubbles:true}
                ));
            });

            if(typeof ResizeObserver !== 'undefined'){
                observer = new ResizeObserver(resize);
                observer.observe(root);
            }

            resize();

            activeScene = Object.freeze({
                dispose,
                togglePause,
                paused:()=>manuallyPaused,
                pauseRevision:()=>pauseRevision,
                setEwoInput,
                clearEwoInput,
                ewoStatus:()=>ewo.status(),
                outcome:()=>missionOutcome,
                activateOutcomeAction,
                setPhysicalInputOwner,
                setFlightInput,
                clearFlightInput,
                setHeadingInput,
                clearHeadingInput,
                cycleTargetSelection,
                collectContact,
                cycleWeapon,
                setTriggerInput,
            clearTriggerInput,
                status: () => ({
                    running,
                    disposed,
                    contextLost,
                    elapsed,
                    frameCount,
                    fps: fpsValue,
                    flight: flight ? flight.status() : null,
                    weaponAim: weaponAim.status(),
                    weaponIndicator: weaponIndicator.status(),
                    propulsion: propulsion.status(),
                    rcs: rcs.status(),
                    rcsVisualCount: rcsVisualPool.filter(
                        p=>p.active
                    ).length,
                    flightInputArmed,
                    targeting: targeting ? targeting.status() : null,
                    contacts: contacts ? contacts.status() : null,
                    lastCollection,
                    engagement: engagement ? engagement.status() : null,
                    triggers: triggers ? triggers.status() : null,
                    weapons: weapons ? weapons.status() : null,
                    lastWeaponResult,
                    lastImpactResult,
                    encounters: encounters ? encounters.status() : null,
                    width,
                    height,
                    renderer: renderer ? renderer.status() : null
                })
            });

            schedule();

            return activeScene;

        }catch(error){
            dispose();
            throw error;
        }
    }

    global.CIEclipse = Object.freeze({
        mount,
        active: () => activeScene
    });

})(typeof window !== 'undefined' ? window : globalThis);