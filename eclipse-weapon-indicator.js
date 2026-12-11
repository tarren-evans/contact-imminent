/* CONTACT IMMINENT // ECLIPSE
 * DEV17 - WRAITH WEAPON DIRECTION INDICATOR
 * Presentation only. No weapon or flight mutations.
 */
(function(global){
    'use strict';

    const SVG_NS='http://www.w3.org/2000/svg';

    const CONFIG=Object.freeze({
        readyColor:'#59d8ed',
        firingColor:'#ff4949',
        secondaryHotColor:'#ff8a65',
        heatDuration:.10,
        maxDelta:.05,
        size:112
    });

    function normalize(value){
        return ((value%360)+360)%360;
    }

    function create(){
        let heading=0;
        let heat=0;
        let visible=false;

        let element=null;
        let vector=null;
        let primary=null;
        let secondary=null;

        function status(){
            return {
                heading,
                heat,
                firing:heat>0,
                visible,
                color:heat>0
                    ? CONFIG.firingColor
                    : CONFIG.readyColor
            };
        }

        function render(){
            if(!element)return;

            const state=status();

            element.style.visibility=
                state.visible?'visible':'hidden';

            vector.setAttribute(
                'transform',
                `rotate(${state.heading} 56 56)`
            );

            primary.setAttribute(
                'stroke',
                state.color
            );

            secondary.setAttribute(
                'stroke',
                state.firing
                    ? CONFIG.secondaryHotColor
                    : CONFIG.readyColor
            );
        }

        function mount(parent){
            if(element)return element;

            if(!parent ||
               typeof parent.appendChild!=='function'){
                return null;
            }

            const doc=parent.ownerDocument;

            if(!doc ||
               typeof doc.createElementNS!=='function'){
                return null;
            }

            element=doc.createElementNS(
                SVG_NS,'svg'
            );

            element.setAttribute(
                'viewBox','0 0 112 112'
            );

            element.setAttribute(
                'aria-hidden','true'
            );

            element.setAttribute(
                'focusable','false'
            );

            element.setAttribute(
                'data-ci-eclipse-weapon-vector','true'
            );

            Object.assign(element.style,{
                position:'absolute',
                left:'50%',
                top:'50%',
                width:CONFIG.size+'px',
                height:CONFIG.size+'px',
                transform:'translate(-50%,-50%)',
                pointerEvents:'none',
                overflow:'visible',
                visibility:'hidden'
            });

            vector=doc.createElementNS(
                SVG_NS,'g'
            );

            primary=doc.createElementNS(
                SVG_NS,'path'
            );

            secondary=doc.createElementNS(
                SVG_NS,'path'
            );

            primary.setAttribute(
                'd','M46 13 L56 5 L66 13'
            );

            secondary.setAttribute(
                'd','M50 19 L56 14 L62 19'
            );

            for(const path of [primary,secondary]){
                path.setAttribute('fill','none');
                path.setAttribute(
                    'stroke-linecap','round'
                );
                path.setAttribute(
                    'stroke-linejoin','round'
                );
            }

            primary.setAttribute(
                'stroke-width','2.6'
            );

            secondary.setAttribute(
                'stroke-width','1.3'
            );

            secondary.setAttribute(
                'opacity','.65'
            );

            vector.appendChild(primary);
            vector.appendChild(secondary);

            element.appendChild(vector);
            parent.appendChild(element);

            render();

            return element;
        }

        function step(dt,input={}){
            const elapsed=Number.isFinite(dt)
                ? Math.max(
                    0,
                    Math.min(CONFIG.maxDelta,dt)
                )
                : 0;

            if(input.visible===false){
                suspend();
                return status();
            }

            visible=true;

            const hull=Number.isFinite(input.hullHeading)
                ? normalize(input.hullHeading)
                : 0;

            const aim=Number.isFinite(input.aimHeading)
                ? normalize(input.aimHeading)
                : hull;

            // The indicator is mounted inside the rotating
            // aircraft container. Compensate for hull heading
            // to retain the absolute weapon direction.
            heading=normalize(aim-hull);

            heat=Math.max(0,heat-elapsed);

            if(input.shotAccepted===true){
                heat=CONFIG.heatDuration;
            }

            render();

            return status();
        }

        function suspend(){
            visible=false;
            heat=0;
            heading=0;
            render();
        }

        function destroy(){
            suspend();

            if(element && element.parentNode){
                element.parentNode.removeChild(element);
            }

            element=null;
            vector=null;
            primary=null;
            secondary=null;
        }

        return Object.freeze({
            mount,
            step,
            status,
            suspend,
            destroy
        });
    }

    global.CIEclipseWeaponIndicator=Object.freeze({
        config:CONFIG,
        create
    });

})(globalThis);