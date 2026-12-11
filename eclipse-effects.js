/* CONTACT IMMINENT // ECLIPSE
 * DEV18 // LOCALIZED COMBAT IMPACT EFFECTS
 * Presentation only. No gameplay authority.
 * No canvas, timers or independent animation loop.
 */
(function(global){
    'use strict';

    const CONFIG=Object.freeze({
        maxEffects:16,
        maxDelta:.05,
        GUN_DESTRUCTION:Object.freeze({
            duration:.42,
            size:32,
            scale:2.2,
            background:
                'radial-gradient(circle,#fff 0%,#fff1bc 14%,#ffc35b 30%,rgba(238,94,29,.8) 44%,transparent 55%,rgba(255,183,70,.65) 60%,transparent 68%)'
        }),
        MISSILE_DESTRUCTION:Object.freeze({
            duration:.55,
            size:44,
            scale:2.4,
            background:
                'radial-gradient(circle,#fff 0%,#fff1bc 16%,#ffb63c 32%,rgba(235,74,24,.85) 46%,transparent 56%,rgba(255,165,50,.75) 62%,transparent 72%)'
        }),
        GUNS:Object.freeze({
            duration:.12,
            size:12,
            scale:1.8,
            background:
                'radial-gradient(circle,#fff 0%,#bafaff 24%,rgba(0,220,255,.65) 48%,transparent 72%)'
        }),
        MISSILES:Object.freeze({
            duration:.22,
            size:24,
            scale:2,
            background:
                'radial-gradient(circle,#fff4cf 0%,#ffc052 26%,rgba(232,106,34,.75) 50%,transparent 73%)'
        })
    });

    function create(parent){
        if(!parent ||
           typeof parent.appendChild!=='function' ||
           !parent.ownerDocument){
            throw new Error('Impact effects require a parent layer');
        }

        const doc=parent.ownerDocument;

        let width=2;
        let height=2;
        let activeCount=0;
        let emitted=0;
        let dropped=0;
        let suspended=false;
        let disposed=false;
        let reducedMotion=false;

        const pool=Array.from(
            {length:CONFIG.maxEffects},
            ()=>({
                node:null,
                active:false,
                age:0,
                x:0,
                y:0,
                mode:null,
                projectileId:null
            })
        );

        function makeNode(slot){
            if(slot.node)return slot.node;

            const node=doc.createElement('div');

            node.className='ci-eclipse-impact';
            node.setAttribute('aria-hidden','true');

            Object.assign(node.style,{
                position:'absolute',
                top:'0',
                left:'0',
                pointerEvents:'none',
                borderRadius:'50%',
                transformOrigin:'center',
                display:'none'
            });

            parent.appendChild(node);
            slot.node=node;

            return node;
        }

        function validImpact(event){
            return Boolean(
                event &&
                (
                    event.type==='IMPACT' ||
                    event.type==='UNKNOWN_IMPACT'
                ) &&
                (
                    event.mode==='GUNS' ||
                    event.mode==='MISSILES'
                ) &&
                typeof event.projectileId==='string' &&
                event.projectileId.length>0 &&
                typeof event.contactId==='string' &&
                event.contactId.length>0 &&
                Number.isFinite(event.x) &&
                Number.isFinite(event.y) &&
                event.x>=0 && event.x<=1 &&
                event.y>=0 && event.y<=1
            );
        }

        function render(slot){
            const config=CONFIG[slot.mode];

            const progress=Math.min(
                1,slot.age/config.duration
            );

            const scale=reducedMotion
                ? 1
                : 1+(config.scale-1)*progress;

            slot.node.style.transform=
                `translate3d(${slot.x*width}px,${slot.y*height}px,0) translate(-50%,-50%) scale(${scale})`;

            slot.node.style.opacity=
                String(1-progress);
        }

        function release(slot){
            if(!slot.active)return;

            slot.active=false;
            slot.age=0;
            slot.mode=null;
            slot.projectileId=null;

            slot.node.style.display='none';

            activeCount--;
        }

        function clear(){
            if(activeCount===0)return;

            for(const slot of pool){
                if(slot.active)release(slot);
            }
        }

        function setViewport(w,h){
            if(disposed ||
               !Number.isFinite(w) ||
               !Number.isFinite(h) ||
               w<2 || h<2){
                return false;
            }

            if(w===width && h===height){
                return true;
            }

            width=w;
            height=h;

            if(activeCount){
                for(const slot of pool){
                    if(slot.active)render(slot);
                }
            }

            return true;
        }

        function setReducedMotion(value){
            if(disposed)return false;

            const next=value===true;

            if(next===reducedMotion)return true;

            reducedMotion=next;

            if(activeCount){
                for(const slot of pool){
                    if(slot.active)render(slot);
                }
            }

            return true;
        }

        function emit(event){
            if(!validImpact(event))return false;

            return emitVisual(
                event.mode,
                event.projectileId,
                event.x,
                event.y
            );
        }

        function emitDestruction(result){
            if(!result ||
               result.accepted!==true ||
               result.action!=='INTERCEPT' ||
               result.disposition!=='INTERCEPTED' ||
               result.source!=='PROJECTILE' ||
               !['GUNS','MISSILES'].includes(result.weapon) ||
               typeof result.projectileId!=='string' ||
               !result.projectileId.length ||
               typeof result.id!=='string' ||
               !result.id.length){
                return false;
            }

            const contact=result.contact;

            if(!contact ||
               contact.id!==result.id ||
               contact.active!==false ||
               contact.selectable!==false ||
               contact.revealed!==true ||
               contact.disposition!=='INTERCEPTED' ||
               !Number.isFinite(contact.x) ||
               !Number.isFinite(contact.y) ||
               contact.x<0 || contact.x>1 ||
               contact.y<0 || contact.y>1){
                return false;
            }

            const mode=result.weapon==='GUNS'
                ? 'GUN_DESTRUCTION'
                : 'MISSILE_DESTRUCTION';

            return emitVisual(
                mode,
                'destruction:'+result.projectileId,
                contact.x,
                contact.y
            );
        }

        function emitVisual(mode,projectileId,x,y){
            if(disposed || suspended)return false;

            if(pool.some(slot=>
                slot.active &&
                slot.projectileId===projectileId
            )){
                return false;
            }

            const slot=pool.find(
                item=>!item.active
            );

            if(!slot){
                dropped++;
                return false;
            }

            const config=CONFIG[mode];
            const node=makeNode(slot);

            slot.active=true;
            slot.age=0;
            slot.x=x;
            slot.y=y;
            slot.mode=mode;
            slot.projectileId=projectileId;

            node.dataset.mode=mode;

            node.style.width=config.size+'px';
            node.style.height=config.size+'px';
            node.style.background=config.background;

            render(slot);

            node.style.display='block';

            activeCount++;
            emitted++;

            return true;
        }

        function step(dt){
            if(disposed ||
               suspended ||
               activeCount===0 ||
               !Number.isFinite(dt) ||
               dt<=0){
                return activeCount;
            }

            const delta=Math.min(
                dt,CONFIG.maxDelta
            );

            for(const slot of pool){
                if(!slot.active)continue;

                slot.age+=delta;

                if(slot.age>=
                   CONFIG[slot.mode].duration-1e-9){
                    release(slot);
                }else{
                    render(slot);
                }
            }

            return activeCount;
        }

        function suspend(){
            suspended=true;
            clear();
        }

        function resume(){
            if(disposed)return false;
            suspended=false;
            return true;
        }

        function reset(){
            if(disposed)return false;

            clear();
            emitted=0;
            dropped=0;
            suspended=false;

            return true;
        }

        function destroy(){
            if(disposed)return;

            suspend();

            for(const slot of pool){
                if(slot.node){
                    slot.node.remove();
                    slot.node=null;
                }
            }

            disposed=true;
        }

        function status(){
            return {
                activeCount,
                emitted,
                dropped,
                allocated:pool.filter(
                    slot=>slot.node!==null
                ).length,
                suspended,
                disposed,
                reducedMotion,
                width,
                height
            };
        }

        return Object.freeze({
            setViewport,
            setReducedMotion,
            emit,
            emitDestruction,
            step,
            clear,
            suspend,
            resume,
            reset,
            destroy,
            status
        });
    }

    global.CIEclipseEffects=Object.freeze({
        config:CONFIG,
        create
    });

})(globalThis);