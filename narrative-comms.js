/* CONTACT IMMINENT // CHARACTER COMMUNICATIONS
 * Nonblocking, campaign-only narrative presentation.
 * One dismissal timeout. No polling, audio or input hooks.
 */
(function(root){
    'use strict';

    const DURATION_MS = 5000;

    const PORTRAITS = Object.freeze({
        COLE:'assets/narrative/portraits/cole.webp',
        VOSS:'assets/narrative/portraits/voss.webp',
        REYES:'assets/narrative/portraits/reyes.webp',
        MERCER:'assets/narrative/portraits/mercer.webp',
        AEGIS:'assets/narrative/portraits/aegis.webp'
    });

    function own(object,key){
        return Object.prototype.hasOwnProperty.call(
            object,key
        );
    }

    function resolveCue(data,mission){
        if(!own(data.communications,mission)){
            return null;
        }

        const entry = data.communications[mission];

        if(!entry || typeof entry!=='object'){
            return null;
        }

        const speaker = entry.speaker;
        const text = entry.text;

        if(typeof speaker!=='string' ||
           typeof text!=='string' ||
           !text.trim() ||
           !own(data.characters,speaker)){
            return null;
        }

        const character = data.characters[speaker];

        if(!character ||
           typeof character.name!=='string'){
            return null;
        }

        const key = Object.keys(PORTRAITS).find(
            name=>speaker.toUpperCase()===name ||
                character.name.toUpperCase()
                    .split(/\s+/).includes(name)
        );

        if(!key) return null;

        return Object.freeze({
            mission,
            speaker,
            name:character.name,
            callsign:key==='COLE'?'WATCHMAN':key,
            text,
            portrait:PORTRAITS[key]
        });
    }

    function createComms(options){
        options = options || {};

        const data = options.data;
        const progress = options.progress;
        const doc = options.document;

        if(!data || !data.communications ||
           !data.characters || !data.reports){
            throw new Error('Narrative data unavailable');
        }

        if(!progress ||
           typeof progress.communicationsEnabled!=='function'){
            throw new Error('Narrative preference unavailable');
        }

        if(!doc || typeof doc.createElement!=='function'){
            throw new Error('Document unavailable');
        }

        const schedule = options.schedule ||
            ((fn,ms)=>setTimeout(fn,ms));

        const cancel = options.cancel ||
            (id=>clearTimeout(id));

        const canPresent = options.canPresent ||
            (()=>true);

        const mount = options.mount ||
            (()=>doc.body);

        let active = null;
        let node = null;
        let timer = null;
        let generation = 0;
        let session = null;
        let destroyed = false;

        const shown = new Set();

        function element(tag,className,text){
            const result = doc.createElement(tag);

            if(className) result.className = className;

            if(text!==undefined){
                result.textContent = String(text);
            }

            return result;
        }

        function snapshot(){
            if(!active) return null;

            return {
                mission:active.mission,
                speaker:active.speaker,
                session:session.id
            };
        }

        function dismiss(){
            generation++;

            if(timer!==null){
                cancel(timer);
                timer = null;
            }

            if(node){
                node.remove();
                node = null;
            }

            const existed = active!==null;

            active = null;

            return existed;
        }

        function authorized(evidence){
            return Boolean(
                evidence &&
                evidence.mode==='campaign' &&
                evidence.authorized===true &&
                evidence.simulated===false &&
                evidence.developer===false &&
                evidence.bypass===false &&
                typeof evidence.session==='string' &&
                evidence.session.trim() &&
                typeof evidence.mission==='string' &&
                own(data.reports,evidence.mission)
            );
        }

        function begin(evidence){
            if(destroyed || !authorized(evidence) ||
               evidence.event!=='deployment'){
                return false;
            }

            if(session &&
               session.id===evidence.session){
                return session.mission===evidence.mission;
            }

            dismiss();
            shown.clear();

            session = {
                id:evidence.session,
                mission:evidence.mission
            };

            return true;
        }

        function show(evidence){
            if(destroyed ||
               !session ||
               !authorized(evidence) ||
               evidence.event!=='communication' ||
               evidence.session!==session.id ||
               evidence.mission!==session.mission){
                return false;
            }

            if(!progress.communicationsEnabled() ||
               !canPresent() ||
               doc.hidden===true ||
               active ||
               shown.has(evidence.mission)){
                return false;
            }

            const cue = resolveCue(data,evidence.mission);
            const parent = mount();

            if(!cue || !parent ||
               typeof parent.appendChild!=='function'){
                return false;
            }

            const panel = element(
                'div','ci-comms-overlay'
            );

            panel.id = 'ci-narrative-comms';

            panel.setAttribute('role','status');
            panel.setAttribute('aria-live','polite');
            panel.setAttribute('aria-atomic','true');

            const portrait = element(
                'img','ci-comms-portrait'
            );

            portrait.alt = '';
            portrait.draggable = false;
            portrait.src = cue.portrait;

            portrait.addEventListener('error',()=>{
                portrait.hidden = true;
            });

            const content = element(
                'div','ci-comms-content'
            );

            content.appendChild(element(
                'div','ci-comms-channel',
                'ISDC // SECURE COMMS'
            ));

            content.appendChild(element(
                'div','ci-comms-speaker',
                cue.name.toUpperCase()
            ));

            content.appendChild(element(
                'div','ci-comms-message',
                cue.text
            ));

            panel.appendChild(portrait);
            panel.appendChild(content);

            parent.appendChild(panel);

            node = panel;
            active = cue;

            const token = ++generation;

            try{
                timer = schedule(()=>{
                    if(token!==generation) return;

                    timer = null;
                    dismiss();
                },DURATION_MS);
            }catch(error){
                dismiss();
                return false;
            }

            shown.add(evidence.mission);

            return true;
        }

        function refresh(){
            if(active &&
               (!progress.communicationsEnabled() ||
                !canPresent() ||
                doc.hidden===true)){
                dismiss();
            }
        }

        function end(){
            dismiss();
            session = null;
            shown.clear();
        }

        function onVisibility(){
            if(doc.hidden===true){
                dismiss();
            }
        }

        function destroy(){
            if(destroyed) return;

            end();

            destroyed = true;

            doc.removeEventListener(
                'visibilitychange',onVisibility
            );
        }

        doc.addEventListener(
            'visibilitychange',onVisibility
        );

        return Object.freeze({
            begin,
            show,
            dismiss,
            refresh,
            end,
            destroy,
            snapshot,
            isActive:()=>active!==null
        });
    }

    const api = Object.freeze({
        createComms,
        resolveCue,
        DURATION_MS
    });

    if(typeof module==='object' && module.exports){
        module.exports = api;
    }else{
        root.CI_NARRATIVE_COMMS = api;
    }
})(typeof globalThis!=='undefined'?globalThis:this);
