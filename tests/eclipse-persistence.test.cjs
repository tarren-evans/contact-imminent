'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
function section(a,b){
  const i=source.indexOf(a),j=source.indexOf(b,i+1);
  assert.ok(i>=0&&j>i,'Missing source boundaries '+a);
  assert.equal(source.indexOf(a,i+1),-1,'Ambiguous source boundary '+a);
  return source.slice(i,j);
}
const persist=section('function ciEclipsePersistOutcome(result){','/* END DEV21 // ECLIPSE OUTCOME PERSISTENCE */');
const best=section('function ciEclipseArcadeBest(){','/* BEGIN CI158 ORBITAL COMMENDATIONS */');
const unlock=section('function ciISRCompletionKeys(k){','function cpEffectiveISRSpeed(){');
const keys=['ci-c01-complete','ci-c02-complete','ci-c03-05-complete','ci-c04-05-complete','ci-c05-05-complete','ci-c06-05-complete','ci-c07-01-complete'];
function harness(o={}){
  const mode=o.mode||'ARCADE';
  const context={operation:'ECLIPSE',mode,missionId:mode==='ARCADE'?'ARCADE-07':'07-01',persistence:mode,persistenceAllowed:true,...o.context};
  const reported={...context,...o.reported};
  const result=Object.freeze({outcome:'DEFEAT',seconds:80,friendlyDestroyed:0,neutralDestroyed:0,...o.result,missionContext:reported});
  const map=new Map([['p','1'],['c',mode==='ARCADE'?'1':'0'],['b','30'],...Object.entries(o.storage||{})]);
  const localStorage={getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>{if(o.writeFailure)throw Error('fixture write failure');map.set(k,String(v));}};
  const writes=[];
  const sandbox={ciEclipseMissionContext:context,ciEclipseScene:{outcome:()=>o.foreign?{}:result},ciEclipseActive:()=>!o.inactive,ciEclipseClosing:!!o.closing,
    devAccessActive:()=>!!o.dev,devProgressionBypassActive:()=>!!o.bypass,devProgressionSimulationActive:()=>!!o.sim,
    CI_ECLIPSE_POLARIS_KEY:'p',CI_ECLIPSE_COMPLETE_KEY:'c',CI_ECLIPSE_ARCADE_BEST_KEY:'b',
    localStorage,campaignProgressionWrite:(k,v)=>{writes.push(k);localStorage.setItem(k,v);},console:{error(){}},result};
  const ctx=vm.createContext(sandbox);
  vm.runInContext(best+'\n'+persist,ctx);
  return {status:vm.runInContext('ciEclipsePersistOutcome(result)',ctx),record:map.get('b'),completion:map.get('c'),writes};
}
for(const [name,loss] of Object.entries({clean:{},friendly:{friendlyDestroyed:1},neutral:{neutralDestroyed:1},both:{friendlyDestroyed:2,neutralDestroyed:3}})){
  test('Arcade new record / '+name,()=>{const x=harness({result:loss});assert.equal(x.status,'ARCADE_NEW_RECORD');assert.equal(x.record,'80');assert.equal(x.completion,'1');assert.equal(x.writes.length,0);});
  test('Arcade existing record retained / '+name,()=>{const x=harness({result:{...loss,seconds:25}});assert.equal(x.status,'ARCADE_RECORD_RETAINED');assert.equal(x.record,'30');});
  test('Campaign protected contact integrity / '+name,()=>{const x=harness({mode:'CAMPAIGN',result:loss});assert.equal(x.status,name==='clean'?'CAMPAIGN_COMPLETE':'IGNORED');assert.equal(x.completion,name==='clean'?'1':'0');assert.equal(x.record,'30');});
}
for(const [name,input,status] of [
  ['equal record',{result:{seconds:30,friendlyDestroyed:1}},'ARCADE_RECORD_RETAINED'],
  ['violation outcome',{result:{outcome:'INTELLIGENCE_FAILURE',friendlyDestroyed:1}},'IGNORED'],
  ['foreign outcome',{foreign:true},'IGNORED'],['inactive scene',{inactive:true},'IGNORED'],
  ['closing scene',{closing:true},'IGNORED'],['developer',{dev:true},'NON_PERSISTENT'],
  ['developer bypass',{bypass:true},'NON_PERSISTENT'],['developer simulation',{sim:true},'NON_PERSISTENT'],
  ['context persistence false',{context:{persistenceAllowed:false}},'NON_PERSISTENT'],
  ['result persistence false',{reported:{persistenceAllowed:false}},'NON_PERSISTENT'],
  ['foreign operation',{reported:{operation:'OTHER'}},'IGNORED'],
  ['foreign mode',{reported:{mode:'CAMPAIGN'}},'IGNORED'],
  ['foreign mission',{reported:{missionId:'07-01'}},'IGNORED'],
  ['invalid reported persistence',{reported:{persistence:'CAMPAIGN'}},'IGNORED'],
  ['fractional survival',{result:{seconds:1.5}},'IGNORED'],['negative survival',{result:{seconds:-1}},'IGNORED'],
  ['POLARIS locked',{storage:{p:'0'}},'LOCKED'],['ECLIPSE locked',{storage:{c:'0'}},'LOCKED'],
  ['storage failure',{writeFailure:true},'WRITE_FAILED'],
  ['campaign violation outcome',{mode:'CAMPAIGN',result:{outcome:'INTELLIGENCE_FAILURE',friendlyDestroyed:1}},'IGNORED'],
  ['campaign completion retained',{mode:'CAMPAIGN',storage:{c:'1'}},'CAMPAIGN_ALREADY_COMPLETE']
]){
  test('Outcome authority / '+name,()=>{const x=harness(input);assert.equal(x.status,status);assert.equal(x.record,'30');if(input.mode==='CAMPAIGN'&&input.storage?.c!=='1')assert.equal(x.completion,'0');});
}
function capability(completed,saved='WRAITH',dev=false,simulate=false,bypass=false){
  const map=new Map(completed.map(k=>[k,'1']));map.set('ci-isr-capability',saved);
  const ctx=vm.createContext({localStorage:{getItem:k=>map.get(k)||null},ISR_CAPABILITY_KEY:'ci-isr-capability',
    devAccessActive:()=>dev,devProgressionSimulationActive:()=>simulate,devProgressionBypassActive:()=>bypass,
    progressionComplete:()=>true,isrCapability:'STANDARD',ciDeveloperISRSelection:null});
  vm.runInContext(unlock,ctx);return ctx;
}
test('WRAITH unlock requires all seven real campaigns',()=>{
  const c=capability(keys);
  assert.equal(c.ciISRCapabilityEarned('WRAITH'),true);assert.equal(c.isrCapabilityUnlocked('WRAITH'),true);
  assert.equal(c.ciSavedISRCapability(),'WRAITH');
  c.normalizeISRCapability();assert.equal(c.isrCapability,'WRAITH');
});
for(const key of keys)test('WRAITH locked without '+key,()=>{
  const c=capability(keys.filter(k=>k!==key));
  assert.equal(c.ciISRCapabilityEarned('WRAITH'),false);assert.equal(c.isrCapabilityUnlocked('WRAITH'),false);
  assert.equal(c.ciSavedISRCapability(),'STANDARD');c.normalizeISRCapability();assert.equal(c.isrCapability,'STANDARD');
});
for(const [name,sim,bypass] of [['developer access',false,true],['developer simulation',true,false]])test('WRAITH '+name+' does not become earned or saved',()=>{
  const c=capability([], 'WRAITH',true,sim,bypass);
  assert.equal(c.isrCapabilityUnlocked('WRAITH'),true);assert.equal(c.ciISRCapabilityEarned('WRAITH'),false);
  assert.equal(c.ciSavedISRCapability(),'STANDARD');c.ciDeveloperISRSelection='WRAITH';c.normalizeISRCapability();assert.equal(c.isrCapability,'WRAITH');
});
test('ORACLE unlocks after TEMPEST independently of WRAITH',()=>{
  const c=capability(keys.slice(0,5),'ORACLE');
  assert.equal(c.ciISRCapabilityEarned('HARDENED'),true);
  assert.equal(c.ciISRCapabilityEarned('ORACLE'),true);
  assert.equal(c.ciISRCapabilityEarned('WRAITH'),false);
  assert.equal(c.ciSavedISRCapability(),'ORACLE');
});
