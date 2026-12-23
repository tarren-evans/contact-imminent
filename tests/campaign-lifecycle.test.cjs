'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(
    path.join(__dirname,'..','game.js'),'utf8'
);

// Extract complete top-level function declarations
// directly from the current runtime source.

function extract(name){
    const marker='function '+name+'(';
    const begin=source.indexOf(marker);

    assert.ok(begin>=0,'Missing function: '+name);

    const open=source.indexOf('{',begin);
    let depth=0;

    for(let i=open;i<source.length;i++){
        if(source[i]==='{')depth++;
        if(source[i]==='}')depth--;

        if(depth===0){
            return source.slice(begin,i+1);
        }
    }

    throw new Error('Unclosed function: '+name);
}

function contact(id,overrides={}){
    return {
        id,
        truth:'NEUTRAL',
        type:'UNKNOWN',
        done:false,
        dead:false,
        ci157ActiveAgeMs:119950,
        intel:{observations:0},
        ...overrides
    };
}

function lifecycle(mission,contacts,overrides={}){
    const events=[];

    const context=vm.createContext({
        campaignMission:mission,
        running:true,
        campaignFinished:false,
        window:{
            CP_PAUSED:false,
            CP_MENU:false
        },
        document:{hidden:false},
        T:contacts,
        sel:null,
        col:null,
        parms:()=>({gap:7.5,cap:7}),
        ensureRing:()=>{},
        rec:(kind,message)=>events.push({
            kind,message
        }),
        polarisEvidence:new Set(),
        polarisRepeatTracks:new Set(),
        ...overrides
    });

    vm.runInContext(
        extract('cpPolarisId')+'\n'+
        extract('ci157ArcadeContactLifecycle'),
        context
    );

    return {
        context,
        events,
        step(dt=.05){
            context.ci157ArcadeContactLifecycle(dt);
        }
    };
}

function population(first){
    return [
        first,
        ...Array.from({length:6},(_,i)=>
            contact('H'+i,{truth:'HOSTILE'})
        )
    ];
}

for(let i=1;i<=5;i++){
    const mission='06-0'+i;

    test(mission+' saturated routine departure',()=>{
        const t=contact('N1');
        const sim=lifecycle(mission,population(t));

        sim.step();

        assert.equal(t.done,true);
        assert.equal(t.ci157Departed,true);
        assert.equal(sim.events.length,1);
        assert.equal(
            sim.context.T.filter(t=>!t.done).length,
            6
        );
    });

    test(mission+' no departure below ceiling',()=>{
        const t=contact('N1');

        lifecycle(mission,[t]).step();

        assert.equal(t.done,false);
    });

    for(const [name,properties] of [
        ['hostile',{truth:'HOSTILE'}],
        ['irregular',{truth:'IRREGULAR'}],
        ['cyber trap',{cyberTrap:true}],
        ['classified cyber',{type:'CYBER'}],
        ['classified friendly',{type:'FRIENDLY'}],
        ['observed',{intel:{observations:1}}],
        ['manual collection',{collecting:true}],
        ['NAI collection',{naiSince:1}],
        ['priority NAI',{priorityNAISince:1}],
        ['hostile collection',{hostileCollect:true}]
    ]){
        test(mission+' protects '+name,()=>{
            const t=contact('N1',properties);

            lifecycle(mission,population(t)).step();

            assert.equal(t.done,false);
        });
    }

    test(mission+' selected contact protected',()=>{
        const t=contact('N1');

        lifecycle(mission,population(t),{
            sel:t
        }).step();

        assert.equal(t.done,false);
    });

    test(mission+' evidence protected',()=>{
        const t=contact('N1');

        lifecycle(mission,population(t),{
            polarisEvidence:new Set(['N1'])
        }).step();

        assert.equal(t.done,false);
    });

    test(mission+' repeated observation protected',()=>{
        const t=contact('N1');

        lifecycle(mission,population(t),{
            polarisRepeatTracks:new Set(['N1'])
        }).step();

        assert.equal(t.done,false);
    });

    test(mission+' paused lifecycle frozen',()=>{
        const t=contact('N1');

        lifecycle(mission,population(t),{
            window:{
                CP_PAUSED:true,
                CP_MENU:false
            }
        }).step();

        assert.equal(t.done,false);
        assert.equal(t.ci157ActiveAgeMs,119950);
    });
}

test('POLARIS retires only enough traffic to reopen capacity',()=>{
    const tracks=Array.from(
        {length:7},
        (_,i)=>contact('N'+i)
    );

    lifecycle('06-05',tracks).step();

    assert.equal(
        tracks.filter(t=>t.done).length,1
    );
});

test('Arcade routine departure preserved',()=>{
    const t=contact('N1');

    lifecycle('ARCADE',[t]).step();

    assert.equal(t.done,true);
});

test('Arcade hostile retention preserved',()=>{
    const t=contact('H1',{truth:'HOSTILE'});

    lifecycle('ARCADE',[t]).step();

    assert.equal(t.done,false);
});

for(const mission of [
    '01-01','02-01','03-01','04-01',
    '05-01','05-05','RETRO','TUTORIAL'
]){
    test(mission+' unaffected by departure extension',()=>{
        const t=contact('N1');

        lifecycle(mission,population(t)).step();

        assert.equal(t.done,false);
    });
}

test('POLARIS actual configured ceiling preserved',()=>{
    const ctx=vm.createContext({
        campaignMission:'06-05',
        phase:3
    });

    vm.runInContext(extract('parms'),ctx);

    assert.equal(ctx.parms().cap,7);
    assert.equal(ctx.parms().gap,7.5);
});

test('TEMPEST actual configured ceiling preserved',()=>{
    const ctx=vm.createContext({
        campaignMission:'05-05',
        phase:3
    });

    vm.runInContext(extract('parms'),ctx);

    assert.equal(ctx.parms().cap,50);
});

for(let i=1;i<=5;i++){
    const mission='05-0'+i;

    test(mission+' reinforcement scheduler timing',()=>{
        const ctx=vm.createContext({
            campaignMission:mission,
            activeOA:'TEMPEST',
            running:true,
            tempestMissionStart:1000,
            tempestLastFallback:0,
            tempestSpawned:0,
            tempestMissionContacts:[],
            tempestPrioritized:new Set(),
            tempestPrioritySince:0,
            T:[],
            cpTempestCheck:()=>{},
            parms:()=>({gap:99,cap:50})
        });

        vm.runInContext([
            'cpTempestId',
            'cpTempestCyberQuota',
            'cpTempestScheduledContacts',
            'cpTempestCyberEncounter',
            'cpTempestContactProfile',
            'cpTempestArrivalSeconds',
            'cpTempestMissionTick'
        ].map(extract).join('\n'),ctx);

        ctx.cpTempestSpawnAdditional=index=>{
            ctx.tempestSpawned++;
            ctx.T.push({done:false});
        };

        const scheduled=
            ctx.cpTempestScheduledContacts(mission);

        const finalArrival=
            1000+
            ctx.cpTempestArrivalSeconds(
                mission,scheduled-1
            )*1000;

        ctx.cpTempestMissionTick(.05,finalArrival);

        assert.equal(ctx.tempestSpawned,scheduled);

        ctx.cpTempestMissionTick(
            .05,finalArrival+9999
        );

        assert.equal(ctx.tempestSpawned,scheduled);

        ctx.cpTempestMissionTick(
            .05,finalArrival+10000
        );

        assert.equal(
            ctx.tempestSpawned,scheduled+1
        );

        ctx.cpTempestMissionTick(
            .05,finalArrival+19999
        );

        assert.equal(
            ctx.tempestSpawned,scheduled+1
        );

        ctx.cpTempestMissionTick(
            .05,finalArrival+20000
        );

        assert.equal(
            ctx.tempestSpawned,scheduled+2
        );

        // Exercise the actual 50-contact ceiling.

        for(let n=3;n<=100;n++){
            ctx.cpTempestMissionTick(
                .05,finalArrival+n*10000
            );
        }

        assert.equal(ctx.T.length,50);

        const before=ctx.tempestSpawned;

        ctx.T[0].done=true;

        ctx.cpTempestMissionTick(
            .05,finalArrival+1010000
        );

        assert.equal(
            ctx.tempestSpawned,before+1
        );

        assert.equal(
            ctx.T.filter(t=>!t.done).length,50
        );
    });
}

test('TEMPEST pause compensation source wiring',()=>{
    assert.ok(source.includes(
        'tempestMissionStart+=d;'
    ));

    assert.ok(source.includes(
        'if(tempestLastFallback>0)tempestLastFallback+=d;'
    ));
});

test('POLARIS elapsed clock source wiring',()=>{
    assert.ok(source.includes(
        "||cpPolarisId()){let seconds=Math.floor(elapsed);"
    ));
});

test('Resolved-contact stall exclusion',()=>{
    const t={
        done:true,
        dead:false,
        stationary:false,
        stallX:0,
        stallY:0,
        x:0,
        y:0,
        stallAt:0,
        stallLogged:false
    };

    const ctx=vm.createContext({
        running:true,
        window:{CP_PAUSED:false},
        performance:{now:()=>20000},
        T:[t],
        log:()=>assert.fail(
            'Resolved track generated stall warning'
        )
    });

    vm.runInContext(
        extract('cpTrackStallGuard'),ctx
    );

    ctx.cpTrackStallGuard();

    assert.equal(t.stallLogged,false);
});