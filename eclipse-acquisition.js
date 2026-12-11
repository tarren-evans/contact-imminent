/* CONTACT IMMINENT // ECLIPSE
 * CI158 DEV20 // FULL-SCREEN THREAT ACQUISITION
 * Immediate identification; no collection dependency.
 * Existing scene API preserved.
 */
(function(global){
    'use strict';

    const ENEMIES=Object.freeze([
        'HOSTILE','IRREGULAR'
    ]);

    const CONFIG=Object.freeze({
        switchRatio:.80
    });

    function visible(c){
        return Boolean(
            c &&
            typeof c.id==='string' &&
            c.id.length &&
            c.active===true &&
            Number.isFinite(c.x) &&
            Number.isFinite(c.y) &&
            Number.isFinite(c.pixelX) &&
            Number.isFinite(c.pixelY) &&
            c.x>=0 && c.x<=1 &&
            c.y>=0 && c.y<=1
        );
    }

    function enemy(c){
        return visible(c) &&
            c.selectable===true &&
            c.revealed===true &&
            ENEMIES.includes(c.affiliation);
    }

    function validGeometry(g){
        return Boolean(
            g &&
            Number.isFinite(g.pixelX) &&
            Number.isFinite(g.pixelY) &&
            Number.isFinite(g.radiusPixels) &&
            g.radiusPixels>0
        );
    }

    function distanceSquared(c,g){
        const dx=c.pixelX-g.pixelX;
        const dy=c.pixelY-g.pixelY;
        return dx*dx+dy*dy;
    }

    function create(contacts){
        if(!contacts ||
           typeof contacts.get!=='function' ||
           typeof contacts.status!=='function'){
            throw new Error(
                'Acquisition requires contact engine'
            );
        }

        let selectedId=null;
        let eligibleIds=[];
        let localIds=[];
        let suspended=false;
        let manualOverride=false;
        let geometry=null;

        const counters={
            assessed:0,
            friendly:0,
            neutral:0,
            hostile:0,
            irregular:0,
            acquired:0,
            lost:0,
            manualCycles:0,
            automaticSwitches:0
        };

        function status(){
            return Object.freeze({
                suspended,
                selectedId,
                manualOverride,
                eligibleIds:Object.freeze(
                    eligibleIds.slice()
                ),
                localIds:Object.freeze(
                    localIds.slice()
                ),
                lastCollected:Object.freeze([]),
                counters:Object.freeze({...counters})
            });
        }

        function invalidate(){
            if(selectedId!==null)counters.lost++;

            selectedId=null;
            manualOverride=false;
            eligibleIds=[];
            localIds=[];
        }

        function refresh(snapshot=null){
            if(suspended || !validGeometry(geometry)){
                invalidate();
                return status();
            }

            const state=snapshot || contacts.status();

            if(state.suspended){
                invalidate();
                return status();
            }

            const radiusSquared=
                geometry.radiusPixels*
                geometry.radiusPixels;

            const candidates=[]; const local=[];

            let nearest=null;
            let nearestDistance=Infinity;
            let selectedDistance=Infinity;

            for(const c of state.contacts){
                if(!enemy(c))continue;

                const d=distanceSquared(c,geometry);

                // Missile eligibility spans the visible battlefield.
                candidates.push({id:c.id,distance:d});

                // Preserve the independent local/EWO envelope.
                if(d<=radiusSquared+1e-9){
                    local.push(c.id);
                }

                if(d<nearestDistance ||
                   (d===nearestDistance &&
                    nearest!==null &&
                    c.id<nearest)){
                    nearest=c.id;
                    nearestDistance=d;
                }

                if(c.id===selectedId){
                    selectedDistance=d;
                }
            }

            candidates.sort((a,b)=>
                a.distance-b.distance ||
                (a.id<b.id ? -1 : a.id>b.id ? 1 : 0)
            );

            eligibleIds=candidates.map(c=>c.id);
            localIds=local.sort();

            if(selectedId!==null &&
               !Number.isFinite(selectedDistance)){
                selectedId=null;
                manualOverride=false;
                counters.lost++;
            }

            if(selectedId===null && nearest!==null){
                selectedId=nearest;
                counters.acquired++;
            }else if(
                !manualOverride &&
                nearest!==null &&
                nearest!==selectedId &&
                nearestDistance<
                    selectedDistance*
                    CONFIG.switchRatio*
                    CONFIG.switchRatio
            ){
                selectedId=nearest;
                counters.automaticSwitches++;
            }

            return status();
        }

        function step(collection){
            if(suspended)return status();

            if(!validGeometry(collection)){
                geometry=null;
                invalidate();
                return status();
            }

            geometry={
                pixelX:collection.pixelX,
                pixelY:collection.pixelY,
                radiusPixels:collection.radiusPixels
            };

            return refresh(contacts.status());
        }

        function getTarget(){
            if(suspended ||
               !validGeometry(geometry) ||
               selectedId===null ||
               contacts.status().suspended){
                return null;
            }

            const c=contacts.get(selectedId);

            if(!enemy(c))return null;

            // Visible, identified enemies remain valid at any range.
            return c;
        }

        function cycleSelection(direction=1){
            if(suspended)return null;

            refresh();

            if(!eligibleIds.length)return null;

            const current=
                eligibleIds.indexOf(selectedId);

            const offset=direction<0 ? -1 : 1;

            const next=(
                current+offset+eligibleIds.length
            )%eligibleIds.length;

            const nextId=eligibleIds[next];

            if(nextId!==selectedId){
                selectedId=nextId;
                manualOverride=true;
                counters.manualCycles++;
            }

            return selectedId;
        }

        function suspend(){
            suspended=true;
            geometry=null;
            invalidate();
            return status();
        }

        function resume(){
            suspended=false;
            return status();
        }

        function reset(){
            selectedId=null;
            eligibleIds=[];
            localIds=[];
            geometry=null;
            suspended=false;
            manualOverride=false;

            for(const key of Object.keys(counters)){
                counters[key]=0;
            }

            return status();
        }

        return Object.freeze({
            step,
            refresh,
            getTarget,
            cycleSelection,
            suspend,
            resume,
            reset,
            status
        });
    }

    global.CIEclipseAcquisition=Object.freeze({
        create,
        config:CONFIG,
        enemyAffiliations:ENEMIES
    });

})(globalThis);