'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const sourcePath=process.env.CI_COLLECTION_SOURCE||
    path.join(__dirname,'..','game.js');

const source=fs.readFileSync(sourcePath,'utf8');

const start=source.indexOf('function collect(){');
const end=source.indexOf(
    'function cpDecisionFloat(',start
);

assert.ok(start>=0&&end>start);

const collection=source.slice(start,end);

function fixture(options={}){
    const events=[];
    const timers=[];
    const track={
        id:'AUDIT-001',
        type:'UNKNOWN',
        truth:'HOSTILE',
        done:false,
        collecting:false,
        cyberTrap:!!options.cyber
    };

    const context={
        running:true,
        campaignMission:options.mission||'05-03',
        mirageSiteSel:null,
        mirageTrafficSel:null,
        verdantTrafficSel:null,
        sel:track,
        col:null,
        A:{x:0,y:0},
        pct:0,
        ci:null,
        ct:null,
        score:0,
        campaignIds:0,
        campaignStationaryAssessed:0,
        campaignProximityAssessed:0,
        D:()=>0,
        cpEffectiveISRRadius:()=>100,
        passiveCovered:()=>false,
        cpCyberActive:()=>false,
        cpCyberEligible:()=>true,
        cpCyberTrigger:t=>{
            assert.equal(t,track);
            events.push('CYBER');
        },
        ciRadioMissionCollection:()=>{},
        ciRadioEvent:()=>{},
        ciEnvironmentCollectionCoverageLost:
            ()=>!!options.coverageLost,
        setInterval:()=>1,
        clearInterval:()=>{},
        clearTimeout:()=>{},
        setTimeout:fn=>{
            timers.push(fn);
            return timers.length;
        },
        pulse:type=>{
            assert.equal(type,track.type);
            events.push('PULSE');
        },
        ensureRing:t=>{
            assert.equal(t,track);
            events.push('RING');
        },
        designation:t=>{
            assert.equal(t,track);
            return t.id;
        },
        log:()=>events.push('LOG'),
        sound:()=>events.push('SOUND'),
        tutorialAdvance:()=>{},
        cpCheck0102:()=>{},
        cpCheck0103:()=>{},
        ui:()=>{}
    };

    function cleanup(){
        if(context.col){
            context.col.collecting=false;
        }

        context.col=null;
        context.ci=null;
        context.ct=null;
        context.pct=0;
        context.running=false;
        events.push('MISSION_FINISH');
    }

    context.stopCollect=cleanup;

    context.cpTempestRecordEvidence=t=>{
        assert.equal(t,track);
        events.push('TEMPEST_EVIDENCE');

        if(options.finish==='TEMPEST'){
            cleanup();
        }
    };

    context.cpPolarisRecordEvidence=t=>{
        assert.equal(t,track);
        events.push('POLARIS_EVIDENCE');

        if(options.finish==='POLARIS'){
            cleanup();
        }
    };

    vm.createContext(context);

    vm.runInContext(
        collection+'\ncollect();',
        context
    );

    assert.equal(timers.length,1);

    return {
        context,
        track,
        events,
        complete:()=>timers[0]()
    };
}

for(const area of ['TEMPEST','POLARIS']){
    for(const cyber of [false,true]){
        test(
            area+' synchronous mission completion / '+
            (cyber?'cyber':'conventional'),
            ()=>{
                const f=fixture({
                    finish:area,
                    cyber,
                    mission:area==='TEMPEST'
                        ?'05-03':'06-05'
                });

                assert.doesNotThrow(f.complete);
                assert.equal(f.context.col,null);
                assert.equal(f.context.running,false);
                assert.equal(f.context.score,25);
                assert.equal(f.track.collecting,false);

                assert.equal(
                    f.track.type,
                    cyber?'CYBER':'HOSTILE'
                );

                assert.equal(
                    f.events.filter(
                        e=>e==='MISSION_FINISH'
                    ).length,1
                );

                assert.ok(
                    f.events.indexOf('RING')<
                    f.events.indexOf('MISSION_FINISH')
                );

                assert.equal(f.context.pct,0);
            }
        );
    }
}

for(const cyber of [false,true]){
    test(
        'Ordinary collection / '+
        (cyber?'cyber':'conventional'),
        ()=>{
            const f=fixture({cyber});

            assert.doesNotThrow(f.complete);
            assert.equal(f.context.running,true);
            assert.equal(f.context.col,null);
            assert.equal(f.context.score,25);
            assert.equal(f.context.pct,100);
            assert.equal(f.track.collecting,false);

            assert.equal(
                f.track.type,
                cyber?'CYBER':'HOSTILE'
            );

            for(const event of [
                'TEMPEST_EVIDENCE',
                'POLARIS_EVIDENCE',
                'RING',
                'PULSE'
            ]){
                assert.equal(
                    f.events.filter(
                        e=>e===event
                    ).length,1
                );
            }

            assert.equal(
                f.events.includes('CYBER'),cyber
            );
        }
    );
}

test('Interrupted collection awards no evidence',()=>{
    const f=fixture({coverageLost:true});

    assert.doesNotThrow(f.complete);
    assert.equal(f.context.col,null);
    assert.equal(f.context.score,0);
    assert.equal(f.track.type,'UNKNOWN');

    assert.ok(
        !f.events.includes('TEMPEST_EVIDENCE')
    );

    assert.ok(
        !f.events.includes('POLARIS_EVIDENCE')
    );
});