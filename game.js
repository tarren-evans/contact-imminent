// v0.11.6.164 // CYBER ESCALATION
// Incorporates MIRAGE 04-05 analytic assessment and six-campaign
// progression/UI corrections accumulated since v0.11.6.142.
// Release validation pending.
(()=>{function ciPhysicalPhoneMapFit(){const m=document.getElementById('map'),w=document.getElementById('mapWrap');if(!m||!w)return;m.setAttribute('viewBox','0 0 900 650');const phone=window.innerWidth>680&&window.innerHeight<=500&&window.matchMedia('(pointer: coarse)').matches;if(!phone){m.style.removeProperty('width');m.style.removeProperty('height');m.style.removeProperty('left');m.style.removeProperty('right');m.style.removeProperty('top');m.style.removeProperty('bottom');return;}const cs=getComputedStyle(w),sl=parseFloat(cs.getPropertyValue('--phone-safe-left'))||8,sr=parseFloat(cs.getPropertyValue('--phone-safe-right'))||8,st=parseFloat(cs.getPropertyValue('--phone-safe-top'))||8,sb=parseFloat(cs.getPropertyValue('--phone-safe-bottom'))||8,aw=Math.max(1,w.clientWidth-sl-sr),ah=Math.max(1,w.clientHeight-st-sb),scale=Math.min(aw/900,ah/650),mw=Math.floor(900*scale),mh=Math.floor(650*scale);m.style.width=mw+'px';m.style.height=mh+'px';m.style.left=(sl+Math.max(0,(aw-mw)/2))+'px';m.style.right='auto';m.style.top=(st+Math.max(0,(ah-mh)/2))+'px';m.style.bottom='auto';}window.ciPhysicalPhoneMapFit=ciPhysicalPhoneMapFit;ciPhysicalPhoneMapFit();window.addEventListener('resize',ciPhysicalPhoneMapFit,{passive:true});window.visualViewport?.addEventListener('resize',ciPhysicalPhoneMapFit,{passive:true});const $=s=>document.querySelector(s),NS='http://www.w3.org/2000/svg',D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),H=(x,y)=>(Math.atan2(x,-y)*180/Math.PI+360)%360;
const CI_VERSION='0.11.6.164';
const CI_INTERSTITIAL_COOLDOWN_MS=180000;
let ciInterstitialLastShown=0;
let ciInterstitialPreloadPending=false;

function ciAdsPlugin(){
  return window.Capacitor?.Plugins?.Ads||null;
}

async function ciPreloadInterstitial(){
  const ads=ciAdsPlugin();
  if(!ads||ciInterstitialPreloadPending)return false;

  ciInterstitialPreloadPending=true;
  try{
    const status=await ads.getInterstitialStatus();
    if(status?.ready)return true;
    if(status?.loading)return false;
    if(status?.canRequestAds===false)return false;

    const loaded=await ads.loadInterstitial();
    return !!loaded?.ready;
  }catch(e){
    rec('AD_PRELOAD_SKIP',String(e));
    return false;
  }finally{
    ciInterstitialPreloadPending=false;
  }
}

async function ciInterstitialThen(action){
  if(typeof action!=='function')return;

  const ads=ciAdsPlugin();
  const now=Date.now();

  if(!ads||now-ciInterstitialLastShown<CI_INTERSTITIAL_COOLDOWN_MS){
    action();
    ciPreloadInterstitial();
    return;
  }

  try{
    const status=await ads.getInterstitialStatus();

    if(!status?.ready){
      action();
      ciPreloadInterstitial();
      return;
    }

    ciInterstitialLastShown=now;

    try{
      await ads.showInterstitial();
    }catch(e){
      rec('AD_SHOW_SKIP',String(e));
    }

    action();
    ciPreloadInterstitial();
  }catch(e){
    rec('AD_STATUS_SKIP',String(e));
    action();
    ciPreloadInterstitial();
  }
}
const ARCADE_INTEL_KEY='ci-arcade-intel-assist';
let arcadeIntelAssist=(()=>{let v=localStorage.getItem(ARCADE_INTEL_KEY);return ['FULL','TACTICAL','OFF'].includes(v)?v:'TACTICAL'})();
const ARCADE_OA_KEY='ci-arcade-oa';let arcadeOA=(()=>{const oa=localStorage.getItem(ARCADE_OA_KEY);return ['KESTREL','VANTAGE','VERDANT','MIRAGE'].includes(oa)?oa:'KESTREL'})();let activeOA='KESTREL';let networkAssociations=new Map(),networkLastPair=new Map(),campaign02AssocEvents=0,campaign02PatternTracks=new Set(),campaign02ContinuityTracks=new Set();
function intelAssistMode(){return campaignMission==='ARCADE'?arcadeIntelAssist:'FULL'}
function arcadeIntelHelp(mode){return mode==='FULL'?'COMPLETE INTELLIGENCE PICTURE':mode==='TACTICAL'?'LKP + POSITION CONFIDENCE':'LIVE CONTACT PICTURE ONLY'}
function refreshArcadeIntelAssist(){
 const label=$('#arcadeIntelModeLabel'),help=$('#arcadeIntelHelp');if(label)label.textContent=arcadeIntelAssist;if(help)help.textContent=arcadeIntelHelp(arcadeIntelAssist);
 function resetGlobalGlobe(){globalGlobe.drag=false;globalGlobe.pointer=null;globalGlobe.moved=false;globalGlobe.yaw=118;globalGlobe.pitch=0;globalGlobe.zoom=1;globalGlobe.lastX=0;globalGlobe.lastY=0;}
$('#globalBtn')?.addEventListener('click',openGlobal);$('#globalAudioBtn')?.addEventListener('click',ciCycleAudioMode);$('#globalBack')?.addEventListener('click',closeGlobal);$('#globalCampaign')?.addEventListener('click',globalCampaignActivity);$('#globalArcade')?.addEventListener('click',globalArcadeActivity);$('#globalTraining')?.addEventListener('click',globalTrainingActivity);$('#globalPlanNAI')?.addEventListener('click',openGlobalPlanning);$('#planningClose')?.addEventListener('click',closeGlobalPlanning);$('#planningClear')?.addEventListener('click',clearGlobalPlanning);$('#planningUndo')?.addEventListener('click',undoGlobalPlanningPoint);$('#planningRevise')?.addEventListener('click',reviseGlobalPlanning);$('#planningCommit')?.addEventListener('click',commitGlobalPlanning);document.querySelectorAll('[data-global-oa]').forEach(b=>b.addEventListener('click',()=>selectGlobalOA(b.dataset.globalOa,true)));document.querySelectorAll('[data-global-rate]').forEach(b=>b.addEventListener('click',()=>setGlobalRate(Number(b.dataset.globalRate))));setGlobalRate(1.5);
document.querySelectorAll('[data-campaign-oa]').forEach(b=>b.addEventListener('click',()=>selectCampaignOA(b.dataset.campaignOa)));document.querySelectorAll('[data-intel-assist]').forEach(b=>b.classList.toggle('selected',b.dataset.intelAssist===arcadeIntelAssist));
}
function setArcadeIntelAssist(mode){if(!['FULL','TACTICAL','OFF'].includes(mode))return;arcadeIntelAssist=mode;localStorage.setItem(ARCADE_INTEL_KEY,mode);refreshArcadeIntelAssist();ui(true)}
function applyIntelAssistPresentation(){
 const mode=intelAssistMode(),hist=$('#intelHistory'),obs=$('#intelObservationHistory'),pat=$('#patternIndicators'),assess=$('#intelAssessmentBlock');
 if(hist)hist.classList.toggle('hidden',mode==='OFF');if(obs)obs.classList.toggle('hidden',mode!=='FULL');if(assess)assess.classList.toggle('hidden',mode!=='FULL');if(pat&&mode!=='FULL')pat.classList.add('hidden');
}
function renderTerrain(){
 const base=$('#terrainBase'),grid=$('#geometricGrid'),feat=$('#terrainFeatures');
 if(!base)return;
 while(base.firstChild)base.removeChild(base.firstChild);
 if(grid)while(grid.firstChild)grid.removeChild(grid.firstChild);
 if(feat)while(feat.firstChild)feat.removeChild(feat.firstChild);
 // v0.6.7.5: terrain imagery lives on #mapWrap as overscan. The SVG now
 // contains only the authoritative 900x650 playable tactical coordinate space.
 if(grid){
   const r=52, dx=1.5*r, dy=Math.sqrt(3)*r;
   const points=(cx,cy)=>Array.from({length:6},(_,i)=>{
     const a=Math.PI/180*(60*i);
     return (cx+r*Math.cos(a)).toFixed(2)+','+(cy+r*Math.sin(a)).toFixed(2);
   }).join(' ');
   // v0.6.7.5: keep the original 6.6.10 hex geometry and phase exactly,
   // but continue the same lattice through the horizontal aspect-fit gutters.
   // Negative/overflow tactical coordinates render into the SVG viewport gutters;
   // gameplay coordinates and the 900x650 viewBox remain unchanged.
   for(let col=-4;col<=16;col++){
     const cx=col*dx;
     const offset=((col%2)+2)%2*dy/2;
     for(let cy=-dy;cy<=650+dy;cy+=dy){
       const poly=document.createElementNS(NS,'polygon');
       poly.setAttribute('points',points(cx,cy+offset));
       poly.setAttribute('class','geoHex');
       grid.appendChild(poly);
     }
   }
 }
}renderTerrain();setTimeout(applyVisualSettings,0);const A={x:145,y:510,r:118,speed:82,mode:'IDLE',dest:null,heading:0,lastMove:performance.now(),loiterCenter:null,loiterAngle:0,loiterDir:1,approachAngle:0,exitUntil:0,exitStarted:0,exitTurnDir:0,exitTurnCommitted:false,sensorPosture:1,controlSelected:false};
// v0.8.1 earned ISR capability packages. Base A.r/A.speed remain authoritative and untouched.
const DEV_ACCESS_UNLOCK_KEY='ci-dev-access-unlocked',DEV_MODE_KEY='ci-dev-mode',DEV_ACCESS_CODE='CI-DEV';
let devAccessUnlocked=localStorage.getItem(DEV_ACCESS_UNLOCK_KEY)==='1';
let devMode=devAccessUnlocked&&localStorage.getItem(DEV_MODE_KEY)==='1';
function devAccessActive(){return devAccessUnlocked&&devMode}
const DEV_PROGRESSION_STAGES=['NONE','KESTREL','VANTAGE','VERDANT','MIRAGE','TEMPEST','POLARIS','ECLIPSE'];
const DEV_PROGRESSION_KEYS={
 KESTREL:'ci-c01-complete',
 VANTAGE:'ci-c02-complete',
 VERDANT:'ci-c03-05-complete',
 MIRAGE:'ci-c04-05-complete',
 TEMPEST:'ci-c05-05-complete',
 POLARIS:'ci-c06-05-complete',
 ECLIPSE:'ci-c07-01-complete'
};
let devProgressionStage='NONE';

function devProgressionSimulationActive(){
 return devAccessActive()&&devProgressionStage!=='NONE';
}
function devProgressionBypassActive(){
 return devAccessActive()&&!devProgressionSimulationActive();
}
function simulatedProgressionComplete(key){
 if(!devProgressionSimulationActive())return false;

 const index=DEV_PROGRESSION_STAGES.indexOf(devProgressionStage);
 const completed=DEV_PROGRESSION_STAGES.slice(1,index+1);

 for(const stage of completed){
  if(DEV_PROGRESSION_KEYS[stage]===key)return true;

  const campaign={
   KESTREL:'01',
   VANTAGE:'02',
   VERDANT:'03',
   MIRAGE:'04',
   TEMPEST:'05',
   POLARIS:'06'
  }[stage];

  if(!campaign)continue;

  for(let n=1;n<=5;n++){
   const mission=String(n).padStart(2,'0');

   if(key==='ci-c'+campaign+'-'+mission+'-complete')return true;
  }

  if(stage==='KESTREL'){
   for(let n=2;n<=5;n++){
    if(key==='ci-c01-010'+n+'-unlocked')return true;
   }
  }
 }

 return false;
}

function campaignMissionUnlocked(id){
 const match=String(id||'').match(/^(0[1-6])-0([1-5])$/);if(!match)return false;
 if(devProgressionBypassActive())return true;
 const series=match[1],mission=Number(match[2]);
 if(mission===1){
  const prerequisite={
   '01':null,'02':'ci-c01-complete','03':'ci-c02-complete',
   '04':'ci-c03-05-complete','05':'ci-c04-05-complete','06':'ci-c05-05-complete'
  }[series];
  return prerequisite===null||!!prerequisite&&progressionComplete(prerequisite);
 }
 const previous=mission-1;
 if(progressionComplete('ci-c'+series+'-'+String(previous).padStart(2,'0')+'-complete'))return true;
 if(series==='01'){
  const legacy='ci-c01-010'+mission+'-unlocked';
  return progressionComplete(legacy)||sessionStorage.getItem(legacy)==='1';
 }
 return false;
}
/* CI operational commendations: device-local record */
const CI_COMMENDATION_KEY='ci-commendations-v1';

const CI_COMMENDATIONS=Object.freeze([
 {id:'service-kestrel',kind:'ribbon',name:'KESTREL',description:'Complete the KESTREL campaign.'},
 {id:'service-vantage',kind:'ribbon',name:'VANTAGE',description:'Complete the VANTAGE campaign.'},
 {id:'service-verdant',kind:'ribbon',name:'VERDANT',description:'Complete the VERDANT campaign.'},
 {id:'service-mirage',kind:'ribbon',name:'MIRAGE',description:'Complete the MIRAGE campaign.'},
 {id:'service-tempest',kind:'ribbon',name:'TEMPEST',description:'Complete the TEMPEST campaign.'},
 {id:'service-polaris',kind:'ribbon',name:'POLARIS',description:'Complete the POLARIS campaign.'},
 {id:'service-eclipse',kind:'ribbon',name:'ECLIPSE',description:'Complete ECLIPSE campaign mission 07-01.'},

 {id:'first-contact',kind:'medal',name:'FIRST CONTACT',description:'Successfully complete a campaign mission.'},
 {id:'precision-operator',kind:'medal',name:'PRECISION OPERATOR',description:'Complete a campaign mission with no incorrect dispositions.'},
 {id:'intelligence-excellence',kind:'medal',name:'INTELLIGENCE EXCELLENCE',description:'Correctly resolve 100 contacts.'},
 {id:'guardian',kind:'medal',name:'GUARDIAN',description:'Complete KESTREL 01-05 with at least 90% intelligence integrity and less than 25% OE compromise.'},
 {id:'unbroken',kind:'medal',name:'UNBROKEN',description:'Complete five consecutive campaign missions without failure or abort.'},
 {id:'endurance',kind:'medal',name:'ENDURANCE',description:'Survive 15 active minutes and correctly resolve at least 10 contacts in a single Arcade operation.'},
 {id:'relentless',kind:'medal',name:'RELENTLESS',description:'Survive 30 active minutes and correctly resolve at least 20 contacts in a single Arcade operation.'},
 {id:'veteran-operator',kind:'medal',name:'VETERAN OPERATOR',description:'Successfully complete 50 campaign missions.'},
 {id:'orbital-sentinel',kind:'medal',name:'ORBITAL SENTINEL',description:'Destroy 25 hostile or irregular contacts in one ECLIPSE operation.'},
 {id:'cyber-superiority',kind:'medal',name:'CYBER SUPERIORITY',description:'Destroy 10 hostile or irregular contacts in one ECLIPSE operation without friendly or neutral losses.'},
 {id:'against-all-odds',kind:'medal',name:'AGAINST ALL ODDS',description:'Survive five active minutes in ECLIPSE Arcade.'},

 {id:'distinguished-service',kind:'distinguished',name:'DISTINGUISHED OPERATIONAL SERVICE',description:'Complete all six terrestrial operational area campaigns.'},
 {id:'spectrum-dominance',kind:'distinguished',name:'SPECTRUM DOMINANCE',description:'Earn all six terrestrial operational proficiency qualifications through exceptional final mission performance.'},
 {id:'all-seeing-eye',kind:'medal',name:'ALL-SEEING EYE',description:'Complete a terrestrial campaign mission with ORACLE and at least one decision, all correct.'},
 {id:'wraith-operator',kind:'distinguished',name:'WRAITH OPERATOR',description:'Successfully complete a campaign mission using TarTak Wraith.'},
 {id:'beyond-the-horizon',kind:'distinguished',name:'BEYOND THE HORIZON',description:'Complete all seven operational area campaigns.'},
 {id:'order-of-the-vanguard',kind:'distinguished',name:'ORDER OF THE VANGUARD',description:'Earn every other operational commendation.'}
].map(item=>Object.freeze(item)));

const CI_COMMENDATION_SERVICE_KEYS=Object.freeze({
 'service-kestrel':'ci-c01-complete',
 'service-vantage':'ci-c02-complete',
 'service-verdant':'ci-c03-05-complete',
 'service-mirage':'ci-c04-05-complete',
 'service-tempest':'ci-c05-05-complete',
 'service-polaris':'ci-c06-05-complete',
 'service-eclipse':'ci-c07-01-complete'
});

const CI_COMMENDATION_OAS=Object.freeze([
 'KESTREL','VANTAGE','VERDANT',
 'MIRAGE','TEMPEST','POLARIS'
]);

function ciCommendationEligible(){
 return !devAccessActive();
}

function ciCommendationEmpty(){
 return {
  version:1,
  earned:[],
  unread:[],
  missionsCompleted:0,
  correctDispositions:0,
  consecutiveVictories:0,
  bestArcadeSeconds:0,
  bestEnduranceSeconds:0,
  bestRelentlessSeconds:0,
  proficiency:[],campaignInProgress:false
 };
}

function ciCommendationCounter(value){
 return Number.isSafeInteger(value)&&value>=0?value:0;
}

function ciCommendationNormalize(raw){
 const state=ciCommendationEmpty();
 if(!raw||typeof raw!=='object'||raw.version!==1)return state;

 const allowed=new Set(CI_COMMENDATIONS.map(a=>a.id));
 const clean=(values,valid)=>Array.isArray(values)?
  [...new Set(values.filter(v=>valid.has(v)))]:[];

 state.earned=clean(raw.earned,allowed);
 state.unread=clean(raw.unread,new Set(state.earned));

 state.missionsCompleted=ciCommendationCounter(raw.missionsCompleted);
 state.correctDispositions=ciCommendationCounter(raw.correctDispositions);
 state.consecutiveVictories=ciCommendationCounter(raw.consecutiveVictories);state.campaignInProgress=raw.campaignInProgress===true;
 state.bestArcadeSeconds=ciCommendationCounter(raw.bestArcadeSeconds);
 state.bestEnduranceSeconds=Math.min(
  state.bestArcadeSeconds,
  ciCommendationCounter(raw.bestEnduranceSeconds)
 );
 state.bestRelentlessSeconds=Math.min(
  state.bestEnduranceSeconds,
  ciCommendationCounter(raw.bestRelentlessSeconds)
 );

 state.proficiency=clean(
  raw.proficiency,
  new Set(CI_COMMENDATION_OAS)
 );

 return state;
}

function ciCommendationRead(){
 try{
  return ciCommendationNormalize(
   JSON.parse(localStorage.getItem(CI_COMMENDATION_KEY))
  );
 }catch(_){
  return ciCommendationEmpty();
 }
}

function ciCommendationWrite(state){
 if(!ciCommendationEligible())return false;
 try{
  localStorage.setItem(
   CI_COMMENDATION_KEY,
   JSON.stringify(ciCommendationNormalize(state))
  );
  return true;
 }catch(_){
  return false;
 }
}

/* CI commendation evaluation engine */

function ciCommendationAward(state,id){
 if(!ciCommendationEligible())return false;
 if(!CI_COMMENDATIONS.some(a=>a.id===id))return false;
 if(state.earned.includes(id))return false;

 state.earned.push(id);
 state.unread.push(id);
 return true;
}

function ciCommendationHasCampaignEvidence(){
 try{
  for(const key of Object.values(CI_COMMENDATION_SERVICE_KEYS)){
   if(localStorage.getItem(key)==='1')return true;
  }

  for(let series=1;series<=6;series++){
   for(let mission=1;mission<=5;mission++){
    const key='ci-c'+String(series).padStart(2,'0')+
     '-'+String(mission).padStart(2,'0')+'-complete';

    if(localStorage.getItem(key)==='1')return true;
   }
  }
 }catch(_){}
 return false;
}

function ciCommendationEvaluate(input){
 const state=ciCommendationNormalize(input);
 const newlyEarned=[];

 if(!ciCommendationEligible()){
  return {state,newlyEarned};
 }

 const award=id=>{
  if(ciCommendationAward(state,id)){
   newlyEarned.push(id);
  }
 };

 for(const [id,key] of Object.entries(CI_COMMENDATION_SERVICE_KEYS)){
  try{
   if(localStorage.getItem(key)==='1')award(id);
  }catch(_){}
 }

 if(state.missionsCompleted>=1||ciCommendationHasCampaignEvidence()){
  award('first-contact');
 }

 if(state.correctDispositions>=100){
  award('intelligence-excellence');
 }

 if(state.consecutiveVictories>=5){
  award('unbroken');
 }

 if(state.bestEnduranceSeconds>=900){
  award('endurance');
 }

 if(state.bestRelentlessSeconds>=1800){
  award('relentless');
 }

 if(state.missionsCompleted>=50){
  award('veteran-operator');
 }

 if(Object.keys(CI_COMMENDATION_SERVICE_KEYS)
  .filter(id=>id!=='service-eclipse')
  .every(id=>state.earned.includes(id))){
   award('distinguished-service');
  }

  if(Object.keys(CI_COMMENDATION_SERVICE_KEYS).every(
   id=>state.earned.includes(id)
  )){
   award('beyond-the-horizon');
  }

 if(CI_COMMENDATION_OAS.every(
  oa=>state.proficiency.includes(oa)
 )){
  award('spectrum-dominance');
 }

 if(CI_COMMENDATIONS.every(
  a=>a.id==='order-of-the-vanguard'||state.earned.includes(a.id)
 )){
  award('order-of-the-vanguard');
 }

 return {state,newlyEarned};
}

function ciCommendationReconcile(){
 if(!ciCommendationEligible())return [];

 const previous=ciCommendationReadForUpdate();if(!previous)return [];
 const result=ciCommendationEvaluate(previous);

 if(!result.newlyEarned.length)return [];
 if(!ciCommendationWrite(result.state))return [];

 return result.newlyEarned;
}

function ciCommendationMarkRead(id){
 if(!ciCommendationEligible())return false;
 if(!CI_COMMENDATIONS.some(a=>a.id===id))return false;

 const state=ciCommendationReadForUpdate();
 if(!state||!state.earned.includes(id))return false;
 if(!state.unread.includes(id))return true;

 state.unread=state.unread.filter(value=>value!==id);
 return ciCommendationWrite(state);
}

/* End CI commendation evaluation engine */
/* CI runtime operation callback ownership */

let ciRuntimeGeneration=0;

/* CI 147 THREAT NOTICE // COMPACT ARCADE ESCALATION */
let ciThreatNoticeTimer=null;
let ciThreatNoticeSequence=0;

function ciThreatNoticeClear(){
  ciThreatNoticeSequence++;
  if(ciThreatNoticeTimer!==null){
    clearTimeout(ciThreatNoticeTimer);
    ciThreatNoticeTimer=null;
  }
  const el=document.getElementById('ciThreatNotice');
  if(el){
    el.hidden=true;
    el.textContent='';
  }
}

function ciThreatNoticeShow(message){
  if(campaignMission!=='ARCADE'||!running||
     campaignFinished||window.CP_PAUSED||
     window.CP_MENU||document.hidden||
     document.body.classList.contains('retro-mode')){
    return false;
  }

  const el=document.getElementById('ciThreatNotice');
  if(!el)return false;

  ciThreatNoticeClear();

  const heading=document.createElement('b');
  heading.textContent=String(message);

  const detail=document.createElement('span');
  detail.textContent='THREAT POSTURE ESCALATED';

  el.appendChild(heading);
  el.appendChild(detail);
  el.hidden=false;

  const sequence=ciThreatNoticeSequence;

  ciThreatNoticeTimer=setTimeout(()=>{
    if(sequence!==ciThreatNoticeSequence)return;
    ciThreatNoticeClear();
  },2500);

  return true;
}

function ciThreatEscalationNotice(message){
  if(campaignMission==='ARCADE'&&
     !document.body.classList.contains('retro-mode')){
    ciThreatNoticeShow(message);
  }else{
    banner(message,1300);
  }
}
/* END CI 147 THREAT NOTICE */
function ciRuntimeInvalidate(){ciDeploymentDispose();ciEwoDispose();ciThreatNoticeClear();
 ciRuntimeGeneration++;
 return ciRuntimeGeneration;
}

function ciRuntimeCurrent(generation,mission){
 return generation===ciRuntimeGeneration&&
  mission===campaignMission;
}

function ciRuntimeTimeout(callback,delay){
 const generation=ciRuntimeGeneration;
 const mission=campaignMission;

 return setTimeout(()=>{
  if(!ciRuntimeCurrent(generation,mission))return;
  callback();
 },delay);
}

/* End CI runtime operation callback ownership */
/* CI commendation operation lifecycle */

let ciCommendationOperation=null;

function ciCommendationIsCampaign(id){
 return /^0[1-6]-0[1-5]$/.test(String(id||''));
}

function ciCommendationBeginOperation(){
 ciCommendationAbandonOperation();ciCommendationOperation=null;

 const mission=String(campaignMission||'');

 if(!ciCommendationIsCampaign(mission)&&mission!=='ARCADE'){
  return;
 }

 normalizeISRCapability();

 ciCommendationOperation={
  mission,
  eligible:ciCommendationEligible(),
  asset:isrCapability,
  finished:false,arcadeActiveMs:0,arcadeLastFrame:null,arcadeCheckpoint:0
 };if(ciCommendationOperation.eligible&&ciCommendationIsCampaign(mission)){if(!ciCommendationOpenCampaignRecord())ciCommendationOperation.eligible=false;}
}

function ciCommendationInvalidateOperation(){
 if(ciCommendationOperation){
  ciCommendationOperation.eligible=false;
 }
}

function ciCommendationOperationEligible(){
 const op=ciCommendationOperation;

 return !!(
  op&&
  op.eligible&&
  !op.finished&&
  op.mission===campaignMission&&
  ciCommendationEligible()
 );
}

function ciCommendationIncrement(value){
 return Math.min(
  Number.MAX_SAFE_INTEGER,
  ciCommendationCounter(value)+1
 );
}

function ciCommendationFinishCampaign(pass){
 const op=ciCommendationOperation;

 if(!ciCommendationOperationEligible())return [];
 if(!ciCommendationIsCampaign(op.mission))return [];
 if(!campaignFinished)return [];
 if(typeof pass!=='boolean')return [];

 op.finished=true;

 const state=ciCommendationReadForUpdate();
 if(!state)return [];
 state.campaignInProgress=false;const directAwards=[];

 const award=id=>{
  if(ciCommendationAward(state,id)){
   directAwards.push(id);
  }
 };

 if(pass){
  state.missionsCompleted=ciCommendationIncrement(
   state.missionsCompleted
  );

  state.consecutiveVictories=ciCommendationIncrement(
   state.consecutiveVictories
  );

  if(decisionTotal>0&&decisionCorrect===decisionTotal){
   award('precision-operator');
  }

  if(op.asset==='ORACLE'&&isrCapability==='ORACLE'&&
     ciISRCapabilityEarned('ORACLE')&&decisionTotal>0&&decisionCorrect===decisionTotal){
   award('all-seeing-eye');
  }
  if(op.asset==='WRAITH'&&isrCapability==='WRAITH'&&ciISRCapabilityEarned('WRAITH')){
   award('wraith-operator');
  }

  ciCommendationApplyProficiency(
   state,
   op.mission,
   award
  );
 }else{
  state.consecutiveVictories=0;
 }

 const result=ciCommendationEvaluate(state);

 if(!ciCommendationWrite(result.state))return [];

 const awards=[...directAwards,...result.newlyEarned];
 ciPublishCommendations(awards);
 return awards;
}

/* CI commendation disposition and abandonment tracking */

function ciCommendationReadForUpdate(){
 try{
  const raw=localStorage.getItem(CI_COMMENDATION_KEY);

  if(raw===null)return ciCommendationEmpty();

  const parsed=JSON.parse(raw);

  if(!parsed||typeof parsed!=='object'||parsed.version!==1){
   return null;
  }

  return ciCommendationNormalize(parsed);
 }catch(_){
  return null;
 }
}

function ciCommendationRecordDisposition(ok){
 if(ok!==true)return [];
 if(!ciCommendationOperationEligible())return [];
 if(!running||campaignFinished)return [];
 if(window.CP_PAUSED||document.hidden)return [];

 const state=ciCommendationReadForUpdate();

 if(!state)return [];

 state.correctDispositions=ciCommendationIncrement(
  state.correctDispositions
 );

 const result=ciCommendationEvaluate(state);

 if(!ciCommendationWrite(result.state))return [];

 ciPublishCommendations(result.newlyEarned);
 return result.newlyEarned;
}

function ciCommendationAbandonOperation(){if(ciCommendationOperation?.mission==='ARCADE'){ciCommendationFinishArcade();return false;}
 const op=ciCommendationOperation;

 if(!op||op.finished)return false;

 const eligible=op.eligible&&ciCommendationEligible();

 op.finished=true;

 if(!eligible)return false;

 if(!ciCommendationIsCampaign(op.mission))return false;

 const state=ciCommendationReadForUpdate();

 if(!state)return false;

 if(state.consecutiveVictories===0&&!state.campaignInProgress)return true;state.campaignInProgress=false;

 state.consecutiveVictories=0;

 return ciCommendationWrite(state);
}

/* End CI commendation disposition and abandonment tracking */
/* CI operational proficiency qualifications */

function ciCommendationQualifiedOA(mission){
 try{
  switch(mission){

   case '01-05':
    return Number.isFinite(integrity)&&
     Number.isFinite(campaignCompromise)&&
     integrity>=90&&
     campaignCompromise<25
     ?'KESTREL':null;

   case '02-05':
    return decisionTotal>0&&
     decisionCorrect===decisionTotal
     ?'VANTAGE':null;

   case '03-05':{
    const v=verdantMissionValues('03-05');

    return v[0]>=3&&v[1]>=3&&v[2]>=7
     ?'VERDANT':null;
   }

   case '04-05':{
    const v=mirageMissionValues();

    return mirageAssessment==='WARNING'&&
     v[0]>=3&&v[1]>=3&&v[2]>=6
     ?'MIRAGE':null;
   }

   case '05-05':
    return Number.isFinite(integrity)&&integrity>=95
     ?'TEMPEST':null;

   case '06-05':
    return Number.isFinite(integrity)&&integrity>=95
     ?'POLARIS':null;

   default:
    return null;
  }
 }catch(_){
  return null;
 }
}

function ciCommendationApplyProficiency(state,mission,award){
 if(!ciCommendationEligible())return null;

 const oa=ciCommendationQualifiedOA(mission);

 if(!oa)return null;

 if(!state.proficiency.includes(oa)){
  state.proficiency.push(oa);
 }

 if(oa==='KESTREL'){
  award('guardian');
 }

 return oa;
}

/* End CI operational proficiency qualifications */
/* CI active Arcade endurance tracking */

const CI_ENDURANCE_MAX_FRAME_MS=250;
const CI_ENDURANCE_CHECKPOINT_SECONDS=30;

function ciCommendationResetArcadeClock(){
 const op=ciCommendationOperation;

 if(op&&op.mission==='ARCADE'){
  op.arcadeLastFrame=null;
 }
}

function ciCommendationSaveArcadeProgress(force=false){
 const op=ciCommendationOperation;

 if(!ciCommendationOperationEligible())return [];
 if(op.mission!=='ARCADE')return [];

 const seconds=Math.floor((op.arcadeActiveMs||0)/1000);

 if(seconds<=0)return [];

 const checkpoint=Math.floor(
  seconds/CI_ENDURANCE_CHECKPOINT_SECONDS
 );

 if(!force&&checkpoint<=(op.arcadeCheckpoint||0)){
  return [];
 }

 const state=ciCommendationReadForUpdate();

 if(!state)return [];

 // CI157 ARC002 // Qualified Arcade survival records.
 const correct=ciCommendationCounter(arcadeCorrect);
 const previousBest=state.bestArcadeSeconds;
 const previousEndurance=state.bestEnduranceSeconds;
 const previousRelentless=state.bestRelentlessSeconds;

 state.bestArcadeSeconds=Math.max(
  previousBest,seconds
 );

 if(correct>=10){
  state.bestEnduranceSeconds=Math.max(
   previousEndurance,seconds
  );
 }

 if(correct>=20){
  state.bestRelentlessSeconds=Math.max(
   previousRelentless,seconds
  );
 }

 if(state.bestArcadeSeconds===previousBest&&
    state.bestEnduranceSeconds===previousEndurance&&
    state.bestRelentlessSeconds===previousRelentless){
  op.arcadeCheckpoint=checkpoint;
  return [];
 }

 const result=ciCommendationEvaluate(state);

 if(!ciCommendationWrite(result.state))return [];

 op.arcadeCheckpoint=checkpoint;

 ciPublishCommendations(result.newlyEarned);
 return result.newlyEarned;
}

function ciCommendationArcadeTick(now){
 const op=ciCommendationOperation;

 if(!op||op.mission!=='ARCADE')return [];

 if(!ciCommendationOperationEligible()||
    !running||
    campaignFinished||
    window.CP_MENU||
    window.CP_PAUSED||
    document.hidden||
    ciAudioBackgrounded||
    !Number.isFinite(now)){
  ciCommendationResetArcadeClock();
  return [];
 }

 const previous=op.arcadeLastFrame;

 op.arcadeLastFrame=now;

 if(!Number.isFinite(previous))return [];

 const delta=now-previous;

 if(delta<=0||delta>CI_ENDURANCE_MAX_FRAME_MS){
  return [];
 }

 op.arcadeActiveMs=(op.arcadeActiveMs||0)+delta;

 return ciCommendationSaveArcadeProgress();
}

function ciCommendationFinishArcade(){
 const op=ciCommendationOperation;

 if(!op||op.mission!=='ARCADE'||op.finished){
  return [];
 }

 const awards=ciCommendationSaveArcadeProgress(true);

 op.finished=true;
 op.arcadeLastFrame=null;

 return awards;
}

function ciCommendationSuspendArcadeClock(){
 ciCommendationResetArcadeClock();
 ciCommendationSaveArcadeProgress(true);
}

/* End CI active Arcade endurance tracking */
/* CI persistent campaign interruption safeguards */

function ciCommendationRecoverInterruptedCampaign(){
 if(!ciCommendationEligible())return false;

 const op=ciCommendationOperation;

 if(op&&op.eligible&&!op.finished&&
    ciCommendationIsCampaign(op.mission)){
  return false;
 }

 const state=ciCommendationReadForUpdate();

 if(!state)return false;
 if(!state.campaignInProgress)return true;

 state.campaignInProgress=false;
 state.consecutiveVictories=0;

 return ciCommendationWrite(state);
}

function ciCommendationOpenCampaignRecord(){
 if(!ciCommendationOperationEligible())return false;

 const op=ciCommendationOperation;

 if(!ciCommendationIsCampaign(op.mission))return false;

 const state=ciCommendationReadForUpdate();

 if(!state)return false;

 if(state.campaignInProgress){
  state.consecutiveVictories=0;
 }

 state.campaignInProgress=true;

 return ciCommendationWrite(state);
}

function ciCommendationPrepareDeveloperAccess(){
 const op=ciCommendationOperation;

 if(!op||op.finished||!op.eligible)return;
 if(!ciCommendationEligible())return;
 if(!ciCommendationIsCampaign(op.mission))return;

 const state=ciCommendationReadForUpdate();

 if(!state||!state.campaignInProgress)return;

 state.campaignInProgress=false;

 ciCommendationWrite(state);
}

function ciCommendationInitialize(){
 if(!ciCommendationEligible())return [];

 if(!ciCommendationRecoverInterruptedCampaign()){
  return [];
 }

 return ciCommendationReconcile();
}

/* End CI persistent campaign interruption safeguards */
/* End CI commendation operation lifecycle */
/* End CI operational commendation foundation */
function campaignProgressionWrite(key,value){
 if(devProgressionSimulationActive()||devProgressionBypassActive())return;
 const completion=value==='1'&&/-complete$/.test(key);
 if(completion)progressionNoticeState();
 localStorage.setItem(key,value);
 ciNarrativeObserveWrite(key,value);
 if(completion)progressionCollectUnlocks();
}
function campaignSessionProgressionWrite(key,value){
 if(devProgressionSimulationActive()||devProgressionBypassActive())return;
 sessionStorage.setItem(key,value);
}
function progressionComplete(key){
 if(devProgressionSimulationActive())return simulatedProgressionComplete(key);
 return localStorage.getItem(key)==='1';
}
function progressionStatusLabel(key,available,done=progressionComplete(key)){
 if(!done)return devProgressionBypassActive()?'DEV ACCESS':available?'AVAILABLE':'LOCKED';
 const simulated=devProgressionSimulationActive()&&localStorage.getItem(key)!=='1'&&simulatedProgressionComplete(key);
 return simulated?'SIMULATED // REPLAY':'COMPLETE // REPLAY';
}

function refreshDevProgressionUI(){
 const panel=$('#devProgressionSimulator');
 const select=$('#devProgressionSelect');
 const state=$('#devProgressionState');
 const active=devAccessActive();

 if(panel)panel.classList.toggle('hidden',!active);
 if(select)select.value=active?devProgressionStage:'NONE';

 if(state){
  state.textContent=active&&devProgressionStage!=='NONE'
   ?'SIMULATING // '+devProgressionStage+' COMPLETE // SAVED PROGRESS UNCHANGED'
   :'SIMULATION OFF';
 }
}

function setDevProgressionStage(stage){
 if(!devAccessActive())return;
 if(!DEV_PROGRESSION_STAGES.includes(stage))return;

 devProgressionStage=stage;ciDeveloperISRSelection=null;normalizeISRCapability();
 refreshDevProgressionUI();
 cpRefreshCampaign();
 cpRefreshCampaign02();
 cpRefreshVerdant();
 cpRefreshMirage();
 if(globalSelectedOA)selectGlobalOA(globalSelectedOA);
 refreshGlobalOAStatus();
 refreshProgressionBadges();
 setArcadeOA(localStorage.getItem(ARCADE_OA_KEY)||arcadeOA);
}
function refreshDevAccessUI(){
 const locked=$('#devAccessLocked'),controls=$('#devAccessControls'),state=$('#devModeState');
 if(locked)locked.classList.toggle('hidden',devAccessUnlocked);
 if(controls)controls.classList.toggle('hidden',!devAccessUnlocked);
 if(state)state.textContent=devMode?'DEV ACTIVE':'STANDARD';
 $('#devModeOn')?.classList.toggle('selected',devMode);
 $('#devModeOff')?.classList.toggle('selected',!devMode);
 document.body.classList.toggle('dev-mode-active',devAccessActive());
 refreshDevProgressionUI();
}
function refreshDevAccessState(){
 refreshDevAccessUI();
 cpRefreshCampaign();
 cpRefreshCampaign02();
 cpRefreshVerdant();
 cpRefreshMirage();
 if(globalSelectedOA)selectGlobalOA(globalSelectedOA);
 setArcadeOA(devAccessActive()?arcadeOA:(localStorage.getItem(ARCADE_OA_KEY)||arcadeOA));
}
function unlockDevAccess(){
 const input=$('#devAccessCode'),msg=$('#devAccessMessage');
 const code=(input?.value||'').trim().toUpperCase();
 if(code!==DEV_ACCESS_CODE){if(msg)msg.textContent='ACCESS DENIED';sound('click');return}
 devAccessUnlocked=true;localStorage.setItem(DEV_ACCESS_UNLOCK_KEY,'1');
 if(input)input.value='';if(msg)msg.textContent='';
 refreshDevAccessState();cpNotice('DEVELOPER ACCESS','TEST CONTROLS UNLOCKED','intel');sound('click');
}
function setDevMode(on){
 if(!devAccessUnlocked)return;
 const ciNarrativeWasDeveloper=devAccessActive();
 if(on)ciCommendationPrepareDeveloperAccess();devMode=!!on;if(devMode)ciCommendationInvalidateOperation();else ciCommendationInitialize();
if(!devMode)devProgressionStage='NONE';
ciDeveloperISRSelection=null;
normalizeISRCapability();
localStorage.setItem(DEV_MODE_KEY,devMode?'1':'0');
 if(ciNarrativeWasDeveloper && !devAccessActive()){
     ciNarrativeReconcile();
 }
 refreshDevAccessState();refreshGlobalOAStatus();refreshProgressionBadges();if(globalSelectedOA&&document.querySelector('#globalMenu:not(.hidden)'))selectGlobalOA(globalSelectedOA);cpNotice('DEVELOPER MODE',devMode?'PROGRESSION LOCKS BYPASSED':'STANDARD ACCESS RESTORED','intel');sound('click');
}
const ISR_CAPABILITY_KEY='ci-isr-capability';
let isrCapability=localStorage.getItem(ISR_CAPABILITY_KEY)||'STANDARD';
let ciDeveloperISRSelection=null;
/* HANGAR // ISR ASSET AUTHORIZATION */
function ciISRCompletionKeys(k){
    const requirements={
        STANDARD:[],
        WIDE:['ci-c01-complete'],
        RAPID:['ci-c02-complete'],
        ORBIT:['ci-c03-05-complete'],
        HARDENED:['ci-c04-05-complete'],
        ORACLE:['ci-c05-05-complete'],
        WRAITH:[
            'ci-c01-complete',
            'ci-c02-complete',
            'ci-c03-05-complete',
            'ci-c04-05-complete',
            'ci-c05-05-complete',
            'ci-c06-05-complete',
            'ci-c07-01-complete'
        ]
    };
    return Object.prototype.hasOwnProperty.call(requirements,k)?
        requirements[k]:null;
}

function ciISRCapabilityEarned(k){
    const keys=ciISRCompletionKeys(k);
    return keys!==null&&keys.every(
        key=>localStorage.getItem(key)==='1'
    );
}

function isrCapabilityUnlocked(k){
    const keys=ciISRCompletionKeys(k);
    if(keys===null)return false;
    if(devProgressionBypassActive())return true;
    if(devProgressionSimulationActive()){
        return keys.every(key=>progressionComplete(key));
    }
    return ciISRCapabilityEarned(k);
}
function ciSavedISRCapability(){
    const saved=localStorage.getItem(ISR_CAPABILITY_KEY)||'STANDARD';
    return ciISRCapabilityEarned(saved)?saved:'STANDARD';
}

function normalizeISRCapability(){
    const saved=ciSavedISRCapability();

    if(devAccessActive()){
        const candidate=ciDeveloperISRSelection||saved;
        isrCapability=isrCapabilityUnlocked(candidate)?
            candidate:'STANDARD';
    }else{
        ciDeveloperISRSelection=null;
        isrCapability=saved;
    }
}
function cpEffectiveISRSpeed(){
    if(campaignMission==='RETRO')return A.speed;
    normalizeISRCapability();
    const cyberFactor=cpCyberActive()?
        (isrCapability==='WRAITH'?1:
        isrCapability==='HARDENED'?.90:.80):1;
    const assetFactor=isrCapability==='WRAITH'?1.25:
        isrCapability==='RAPID'?1.12:1;
    return A.speed*assetFactor*cyberFactor;
}
let B=[],T=[],sel=null,col=null,pct=0,score=0,integrity=100,decisionCorrect=0,decisionTotal=0,resolved=0,ints=0,next=1,campaignMission=null,campaignIds=0,campaignCorrect=0,campaignThreatResolved=0,campaignNonThreatResolved=0,campaignStationaryAssessed=0,campaignStationarySpawned=0,campaignProximityAssessed=0,campaignCollectionInterrupted=0,campaignCompromise=0,campaignFinished=false,arcadeStreak=0,arcadeBestStreak=0,arcadeCorrect=0,arcadeWrong=0,arcadeStart=0,arcadeThreatLevel=1,arcadeNextLevel=0,intelDropOffered=false,intelDropActive=false,intelDropAt=0,intelDropExpires=0,intelFusionUntil=0,passiveCredits=0,passiveNodes=[],passiveNAIs=[],passiveDeployMode=false,passiveNextId=1,ewoTargetMode=false,ewoUses=0,tutorialStep=0,supplyPackages=0,supplyRepairMode=false,cyberDegradedUntil=0,cyberRecoverNotice=false,cyberNextGlitch=0,running=false,start=0,lastSpawn=0,last=performance.now(),phase=1,ct=null,ci=null,lastUi=0,stallLogged=false;const C={raf:0,isr:0,map:0,track:0,orders:0,errors:0,lastRaf:performance.now(),maxGap:0,fps:0,fpsFrames:0,fpsAt:performance.now()};let dbg=[],lastDiag=0;let campaignHintSig='',campaignHintAt=0,campaignHintLevel=0;function rec(kind,msg){let ts=((performance.now()-(start||performance.now()))/1000).toFixed(3);dbg.push(`${ts}s | ${kind} | ${msg}`);if(dbg.length>500)dbg.shift()}window.addEventListener('error',e=>{C.errors++;rec('ERROR',`${e.message} @ ${e.filename}:${e.lineno}:${e.colno}`)});window.addEventListener('unhandledrejection',e=>{C.errors++;rec('REJECTION',String(e.reason))});function log(s){let d=document.createElement('div');d.textContent='> '+s;$('#log').prepend(d);while($('#log').children.length>7)$('#log').lastChild.remove()}function banner(s,d=1000){$('#bannerText').textContent=s;$('#banner').classList.add('show');setTimeout(()=>$('#banner').classList.remove('show'),d)}
// v0.6.2.1 AUDIO IDENTITY // retained tactile/menu SFX + recorded background
let ciSynthMasterGain=null,audioCtx=null,audioReady=false,audioEnabled=true,lastContactTone=0,lastWarningTone=0;const savedMute=localStorage.getItem('ci-audio-muted'),muteExplicit=localStorage.getItem('ci-audio-mute-explicit')==='1';let masterMuted=muteExplicit&&savedMute==='1';if(!muteExplicit){localStorage.setItem('ci-audio-muted','0');masterMuted=false;}if(savedMute!==null&&savedMute!=='0'&&savedMute!=='1'){localStorage.removeItem('ci-audio-muted');masterMuted=false;}
// v0.6.2 TACTICAL SCORE // beat-first score + tactile UI transients
let musicOnlyMuted=!masterMuted&&localStorage.getItem('ci-audio-music-only-muted')==='1';let musicMode='off',musicNoiseBuffer=null,lastHoverTone=0;
/* CI157 ENV006 // ENVIRONMENTAL VOLUME PREFERENCE */
function ciLoadEnvironmentalVolume(){
    try{
        const raw=localStorage.getItem('ci-audio-environment');
        if(raw===null||raw.trim()==='')return .46;
        const value=Number(raw);
        return Number.isFinite(value)&&value>=0&&value<=100
            ? Math.round(value)/100
            : .46;
    }catch(_){
        return .46;
    }
}
const audioLevels={music:Number(localStorage.getItem('ci-audio-music')??46)/100,ui:Number(localStorage.getItem('ci-audio-ui')??52)/100,sfx:Number(localStorage.getItem('ci-audio-sfx')??55)/100,environment:ciLoadEnvironmentalVolume()};let synthGain=1;
/* CI 147 AUDIO EXPANSION // CONTEXTUAL SOUNDTRACK CATALOG */
const musicTracks=[
 'assets/audio/screen-tearing-loop.ogg',
 'assets/audio/mission-background-loop.ogg',
 'assets/audio/music/title-screen-signature.ogg',
 'assets/audio/music/global-picture.ogg',
 'assets/audio/music/silent-watch.ogg',
 'assets/audio/music/persistent-contact.ogg',
 'assets/audio/music/eclipse-orbital-ascension.ogg',
 'assets/audio/music/eclipse-silent-orbit.ogg',
 'assets/audio/music/eclipse-contact-beyond.ogg',
 'assets/audio/music/eclipse-last-transmission.ogg',
 'assets/audio/music/mission-accomplished.ogg',
 'assets/audio/music/mission-compromised.ogg'
];

const CI_MUSIC_PLAYLISTS=Object.freeze({
 title:Object.freeze([2]),
 strategic:Object.freeze([3]),
 campaign:Object.freeze([4,1]),
 arcade:Object.freeze([5,0]),
 training:Object.freeze([4,1]),
 eclipseOpening:Object.freeze([6]),
 eclipsePatrol:Object.freeze([7]),
 eclipseCombat:Object.freeze([8]),
 eclipseEnding:Object.freeze([9]),
 missionSuccess:Object.freeze([10]),
 missionFailure:Object.freeze([11])
});

/* BEGIN CI158 SOUNDTRACK PLAYBACK POLICIES */
const CI_MUSIC_ONE_SHOT_CONTEXTS=Object.freeze([
 'eclipseOpening',
 'eclipseEnding',
 'missionSuccess',
 'missionFailure'
]);

const CI_MUSIC_NATIVE_LOOP_TRACKS=Object.freeze([7,8]);

let ciMusicCompletedRevision=-1;

/* BEGIN CI159 MUSIC CONTINUITY */
const CI_MUSIC_CONTINUITY_FALLBACKS=Object.freeze({
 eclipseOpening:'eclipsePatrol',
 eclipseEnding:'strategic',
 missionSuccess:'strategic',
 missionFailure:'strategic'
});

function ciMusicContinuityFallback(context){
 return CI_MUSIC_CONTINUITY_FALLBACKS[context]||null;
}

function ciMusicContinuityTarget(context){
 const fallback=ciMusicContinuityFallback(context);
 return fallback?CI_MUSIC_PLAYLISTS[fallback][0]:null;
}
/* END CI159 MUSIC CONTINUITY */

function ciMusicIsOneShot(context=ciMusicContext){
 return CI_MUSIC_ONE_SHOT_CONTEXTS.includes(context);
}

function ciMusicIsCompleted(){
 return ciMusicIsOneShot() &&
  ciMusicCompletedRevision===ciMusicContextRevision;
}

function ciMusicCompleteOneShot(){
 if(!ciMusicIsOneShot())return false;

 const fallback=ciMusicContinuityFallback(ciMusicContext);
 if(!fallback)return false;

 ciMusicCompletedRevision=ciMusicContextRevision;
 ciSelectMusicContext(fallback);
 return true;
}
/* END CI158 SOUNDTRACK PLAYBACK POLICIES */

let ciMusicContext='title';
let ciMusicContextRevision=0;
let ciMusicContextDirty=false;

function ciMusicContextNeedsTrack(){
 return !ciMusicContextPlaylist().includes(musicTrackIndex);
}

function ciMusicContextTarget(){
 return ciMusicContextNeedsTrack()
  ?ciMusicContextPlaylist()[0]
  :musicTrackIndex;
}

function ciSelectMusicContext(context,restart=false){
 if(!Object.prototype.hasOwnProperty.call(CI_MUSIC_PLAYLISTS,context))return false;
 if(ciMusicContext===context&&!restart)return false;

 const immediate=restart && ciMusicContext===context;

 if(immediate){
  ciMusicStopPlayback();
 }
 ciMusicContext=context;
 ciMusicContextRevision++;
 ciMusicCompletedRevision=-1;

 if(immediate){
  musicTrackIndex=CI_MUSIC_PLAYLISTS[context][0];

  const reloadCompletedMedia=
   ciMusicActive.ended ||
   (restart && ciMusicIsOneShot(context));

  const previousSource=ciMusicActive.src;

  ciLoadTrack(ciMusicActive,musicTrackIndex);

  if(reloadCompletedMedia &&
     ciMusicActive.src===previousSource){
   ciMusicActive.load();
  }

  try{ciMusicActive.currentTime=0}catch(_){}
 }

 ciMusicContextDirty=true;
 ciMusicRetryAfter=0;
 ciMusicQueueReconcile('context-'+context);
 return true;
}

function ciMusicContextPlaylist(context=ciMusicContext){
 return CI_MUSIC_PLAYLISTS[context]||CI_MUSIC_PLAYLISTS.title;
}

function ciMusicNextTrack(index=musicTrackIndex,context=ciMusicContext){
 const playlist=ciMusicContextPlaylist(context);
 const position=playlist.indexOf(index);
 return playlist[(position+1)%playlist.length];
}
let musicTrackIndex=2;
const backgroundMusic=new Audio(musicTracks[2]),backgroundMusicB=new Audio(musicTracks[3]);
let ciMusicActive=backgroundMusic,ciMusicStandby=backgroundMusicB,ciCrossfadeTimer=null,ciCrossfadeInterval=null,ciCrossfading=false,ciMusicPlayPending=false,ciMusicLastAttempt=0,ciMusicUnlocked=false,ciAudioBackgrounded=false,ciAudioContextWasRunning=false;
[backgroundMusic,backgroundMusicB].forEach(a=>{a.loop=false;a.preload='auto';a.playsInline=true});

function ciMusicBaseGain(){return window.CP_PAUSED?.16:.34}
/* CI157 ENV006 // THUNDER MUSIC DUCKING */
let ciThunderMusicFactor=1;
let ciThunderMusicLast=null;

function ciThunderMusicReset(){
    ciThunderMusicLast=null;
    if(ciThunderMusicFactor===1)return;
    ciThunderMusicFactor=1;
    ciApplyMusicVolumes();
}

function ciThunderMusicTick(now){
    if(!Number.isFinite(now))return;
    const slot=ciEnvironmentAudioThunder;
    const target=slot&&!slot.pending&&!slot.cancelled&&
        !slot.audio.paused&&!slot.audio.ended?.65:1;
    const dt=ciThunderMusicLast===null?0:
        Math.max(0,Math.min(100,now-ciThunderMusicLast));
    ciThunderMusicLast=now;
    const previous=ciThunderMusicFactor;
    const step=.35*dt/(target<previous?250:1500);
    ciThunderMusicFactor=target<previous?
        Math.max(target,previous-step):
        Math.min(target,previous+step);
    if(ciThunderMusicFactor!==previous)ciApplyMusicVolumes();
}

function ciMusicTargetVolume(){return Math.max(0,Math.min(1,ciMusicBaseGain()*audioLevels.music*((masterMuted||musicOnlyMuted)?0:1)*ciThunderMusicFactor))}
function ciMusicShouldPlay(){return musicMode!=='off'&&!masterMuted&&!musicOnlyMuted}
function ciApplyMusicVolumes(){
 const target=ciMusicTargetVolume();
 [backgroundMusic,backgroundMusicB].forEach(a=>a.muted=masterMuted||musicOnlyMuted);
 if(!ciCrossfading){ciMusicActive.volume=target;if(ciMusicStandby.paused)ciMusicStandby.volume=0}
}
function ciCancelCrossfadeSchedule(){if(ciCrossfadeTimer){clearTimeout(ciCrossfadeTimer);ciCrossfadeTimer=null}}
function ciStopCrossfadeInterval(){if(ciCrossfadeInterval){clearInterval(ciCrossfadeInterval);ciCrossfadeInterval=null}}
function ciLoadTrack(player,index){
 const wanted=musicTracks[index];
 if(!player.src.endsWith(wanted)){player.src=wanted;player.load()}
 player.loop=CI_MUSIC_NATIVE_LOOP_TRACKS.includes(index);
 player.dataset.ciTrackIndex=String(index);
}
/* CI 147 AUDIO EXPANSION // ASYNC PLAYBACK OWNERSHIP */
let ciMusicOperation=null;
let ciMusicOperationSerial=0;
let ciMusicRetryAfter=0;
let ciMusicReconcileQueued=false;

function ciMusicPlaybackAllowed(){
 return ciMusicShouldPlay() &&
  !ciAudioBackgrounded &&
  !document.hidden &&
  !ciMusicIsCompleted();
}

function ciMusicOwns(op){
 return ciMusicOperation===op
  &&op.revision===ciMusicContextRevision;
}

function ciMusicCancelOperation(){
 ciMusicOperationSerial++;
 ciMusicOperation=null;
 ciMusicPlayPending=false;
 ciCrossfading=false;
 ciCancelCrossfadeSchedule();
 ciStopCrossfadeInterval();
 ciMusicStandby.pause();
 ciMusicStandby.volume=0;
 ciApplyMusicVolumes();
}

function ciMusicStopPlayback(){
 ciMusicCancelOperation();
 backgroundMusic.pause();
 backgroundMusicB.pause();
}

function ciMusicQueueReconcile(reason){
 if(ciMusicReconcileQueued)return;
 ciMusicReconcileQueued=true;
 Promise.resolve().then(()=>{
  ciMusicReconcileQueued=false;
  ciMusicRecover(reason);
 });
}

function ciScheduleCrossfade(){
 ciCancelCrossfadeSchedule();

 if(CI_MUSIC_NATIVE_LOOP_TRACKS.includes(musicTrackIndex)){
  return;
 }
 if(ciMusicOperation||!ciMusicPlaybackAllowed())return;
 const a=ciMusicActive;
 if(a.paused||a.ended)return;
 if(!Number.isFinite(a.duration)||a.duration<=0)return;
 const revision=ciMusicContextRevision;
 const remaining=a.duration-a.currentTime;
 const delay=Math.max(
  0,
  (remaining-(ciMusicIsOneShot()?Math.min(1.5,a.duration*.20):8))*1000,
  ciMusicRetryAfter-performance.now()
 );
 ciCrossfadeTimer=setTimeout(()=>{
  ciCrossfadeTimer=null;
  if(a!==ciMusicActive||revision!==ciMusicContextRevision)return;
  if(ciMusicIsOneShot()){
   ciMusicCompleteOneShot();
  }else{
   ciTransitionToNext('scheduled');
  }
 },delay);
}

function ciMusicFailOperation(op,error){
 if(!ciMusicOwns(op))return;
 ciMusicRetryAfter=performance.now()+1800;
 ciMusicCancelOperation();
 rec('MUSIC_OPERATION_BLOCKED',op.reason+' // '+String(error||''));
 if(!ciMusicActive.paused&&!ciMusicContextNeedsTrack()){
  ciScheduleCrossfade();
 }
}

function ciTransitionToNext(reason='ended',requestedIndex=null){
 if(ciMusicOperation||!ciMusicPlaybackAllowed()||!ciMusicUnlocked)return;
 if(performance.now()<ciMusicRetryAfter)return;

 const from=ciMusicActive,to=ciMusicStandby;
 const nextIndex=requestedIndex===null
  ?ciMusicNextTrack()
  :requestedIndex;

 if(!ciMusicContextPlaylist().includes(nextIndex))return;

 const op={
  serial:++ciMusicOperationSerial,
  revision:ciMusicContextRevision,
  reason,
  from,
  to,
  nextIndex
 };

 ciMusicOperation=op;
 ciMusicPlayPending=true;
 ciCrossfading=true;
 ciCancelCrossfadeSchedule();
 ciStopCrossfadeInterval();

 try{
  ciLoadTrack(to,nextIndex);
  try{to.currentTime=0}catch(_){}
  to.volume=0;
  to.muted=masterMuted||musicOnlyMuted;

  const playback=to.play();

  Promise.resolve(playback).then(()=>{
   if(!ciMusicOwns(op))return;

   ciMusicPlayPending=false;

   if(!ciMusicPlaybackAllowed()){
    ciMusicStopPlayback();
    return;
   }

   if(to.paused||to.ended){
    ciMusicFailOperation(op,'incoming player unavailable');
    return;
   }

   const finish=()=>{
    if(!ciMusicOwns(op))return;

    ciStopCrossfadeInterval();
    from.pause();
    try{from.currentTime=0}catch(_){}

    musicTrackIndex=nextIndex;
    ciMusicActive=to;
    ciMusicStandby=from;
    ciMusicOperation=null;
    ciMusicPlayPending=false;
    ciCrossfading=false;
    ciMusicContextDirty=false;
    ciMusicRetryAfter=0;

    ciApplyMusicVolumes();
    ciScheduleCrossfade();

    rec('MUSIC_TRACK_CHANGE',nextIndex+' // '+reason);
   };

   if(from.paused||from.ended){
    finish();
    return;
   }

   const started=performance.now();
   const contextual=
     reason.startsWith('context-') ||
     CI_MUSIC_NATIVE_LOOP_TRACKS.includes(nextIndex) ||
     CI_MUSIC_NATIVE_LOOP_TRACKS.includes(musicTrackIndex);

    const remainingMs=Number.isFinite(from.duration)
     ?Math.max(0,(from.duration-from.currentTime)*1000)
     :8000;

    const fadeMs=Math.max(
     50,
     Math.min(contextual?1500:8000,remainingMs)
    );

   ciCrossfadeInterval=setInterval(()=>{
    if(!ciMusicOwns(op))return;

    if(!ciMusicPlaybackAllowed()){
     ciMusicStopPlayback();
     return;
    }

    if(to.paused||to.ended){
     ciMusicFailOperation(op,'incoming playback interrupted');
     return;
    }

    const q=Math.min(1,(performance.now()-started)/fadeMs);
    const target=ciMusicTargetVolume();

    from.volume=target*Math.cos(q*Math.PI*.5);
    to.volume=target*Math.sin(q*Math.PI*.5);

    if(q>=1||from.ended)finish();
   },50);

  }).catch(error=>ciMusicFailOperation(op,error));

 }catch(error){
  ciMusicFailOperation(op,error);
 }
}

function ciHandleEnded(player){
 if(player!==ciMusicActive)return;

 if(ciMusicIsOneShot() &&
    !ciMusicContextNeedsTrack() &&
    player.ended){
  ciMusicCompleteOneShot();
  return;
 }

 if(ciMusicOperation)return;
 ciTransitionToNext('ended-fallback');
}

[backgroundMusic,backgroundMusicB].forEach(a=>{
 a.addEventListener('ended',()=>ciHandleEnded(a));
 a.addEventListener('loadedmetadata',()=>{
  if(a===ciMusicActive&&!ciMusicOperation){
   ciScheduleCrossfade();
  }
 });
});

function ensureMusicGain(){return}

function applyMusicLevel(){
 ciApplyMusicVolumes();
 if(!ciMusicShouldPlay())ciMusicStopPlayback();
}

function ciMusicRecover(reason='state',allowLocked=false){
 if(!ciMusicPlaybackAllowed()){
  ciMusicStopPlayback();
  return;
 }

 if(!ciMusicUnlocked&&!allowLocked)return;

 if(ciMusicOperation&&!ciMusicOwns(ciMusicOperation)){
  ciMusicCancelOperation();
 }

 if(ciMusicOperation)return;

 if(performance.now()<ciMusicRetryAfter)return;

 ciApplyMusicVolumes();

 if(ciMusicContextNeedsTrack()){
  if(!ciMusicActive.paused&&!ciMusicActive.ended){
   ciTransitionToNext('context-'+ciMusicContext,ciMusicContextTarget());
   return;
  }

  musicTrackIndex=ciMusicContextTarget();
   const wasEnded=ciMusicActive.ended;
   const previousSource=ciMusicActive.src;
   ciLoadTrack(ciMusicActive,musicTrackIndex);
   if(wasEnded&&ciMusicActive.src===previousSource){
    ciMusicActive.load();
   }
   try{ciMusicActive.currentTime=0}catch(_){}
 }

 if(!ciMusicActive.paused&&!ciMusicActive.ended){
  ciMusicContextDirty=false;
  if(!ciCrossfadeTimer)ciScheduleCrossfade();
  return;
 }

 if(ciMusicActive.ended){
  if(ciMusicIsOneShot()){
   ciMusicCompleteOneShot();
   return;
  }

  musicTrackIndex=ciMusicNextTrack();
  ciLoadTrack(ciMusicActive,musicTrackIndex);
  try{ciMusicActive.currentTime=0}catch(_){}
 }

 const player=ciMusicActive;

 const op={
  serial:++ciMusicOperationSerial,
  revision:ciMusicContextRevision,
  reason,
  player
 };

 ciMusicOperation=op;
 ciMusicPlayPending=true;
 ciMusicLastAttempt=performance.now();

 try{
  ciLoadTrack(player,musicTrackIndex);

  const playback=player.play();

  Promise.resolve(playback).then(()=>{
   if(!ciMusicOwns(op))return;

   ciMusicOperation=null;
   ciMusicPlayPending=false;

   if(!ciMusicPlaybackAllowed()){
    ciMusicStopPlayback();
    return;
   }

   if(player!==ciMusicActive||player.paused||player.ended){
    ciMusicRetryAfter=performance.now()+1800;
    return;
   }

   ciMusicUnlocked=true;
   ciMusicContextDirty=false;
   ciMusicRetryAfter=0;
   ciApplyMusicVolumes();
   ciScheduleCrossfade();

   rec('MUSIC_RECOVER','playing // '+reason);

  }).catch(error=>ciMusicFailOperation(op,error));

 }catch(error){
  ciMusicFailOperation(op,error);
 }
}
function ciMusicLifecycleRecover(reason){if(!ciMusicShouldPlay())return;ensureMusicGain();applyMusicLevel();ciMusicRecover(reason)}
[backgroundMusic,backgroundMusicB].forEach(a=>{
 a.addEventListener('stalled',()=>{if(a===ciMusicActive){rec('MUSIC_STALLED','network/decode stall');ciMusicRecover('stalled')}});
 a.addEventListener('suspend',()=>{if(a===ciMusicActive&&ciMusicShouldPlay()&&a.paused)rec('MUSIC_SUSPEND','paused while active')});
 a.addEventListener('error',()=>rec('MUSIC_MEDIA_ERROR',String(a.error?.code||'unknown')));
});

/* CI 147 RADIO ENGINE // INDEPENDENT TRANSMISSION CONTROLLER */
const CI_RADIO_ROOT='assets/audio/radio/';
const CI_RADIO_PROFILES=Object.freeze(['TACTICAL','CLEAR','OFF']);
const CI_RADIO_PRIORITY=Object.freeze({
 critical:100,
 threat:80,
 objective:60,
 normal:40,
 routine:20
});
const CI_RADIO_QUEUE_LIMIT=12;
const CI_RADIO_PLAY_TIMEOUT=5000;
const CI_RADIO_CATALOG_TIMEOUT=5000;

function ciRadioReadPreference(key,fallback){
 try{return localStorage.getItem(key)??fallback;}
 catch(_){return fallback;}
}

let ciRadioProfile=ciRadioReadPreference(
 'ci-radio-profile','TACTICAL'
);
if(!CI_RADIO_PROFILES.includes(ciRadioProfile)){
 ciRadioProfile='TACTICAL';
}

let ciRadioVolume=Number(ciRadioReadPreference(
 'ci-radio-volume','0.8'
));
if(!Number.isFinite(ciRadioVolume))ciRadioVolume=.8;
ciRadioVolume=Math.max(0,Math.min(1,ciRadioVolume));

/* CI 147 RADIO TRAFFIC // SELECTIVE COMMUNICATIONS */

const CI_RADIO_TRAFFIC_MODES=Object.freeze([
 'MINIMAL','BALANCED','FULL'
]);

let ciRadioTraffic=ciRadioReadPreference(
 'ci-radio-traffic','BALANCED'
);

if(!CI_RADIO_TRAFFIC_MODES.includes(ciRadioTraffic)){
 ciRadioTraffic='BALANCED';
}

const CI_RADIO_TRAFFIC_RULES=Object.freeze({
 movement:Object.freeze({chance:.25,cooldown:15000}),
 arrival:Object.freeze({chance:.30,cooldown:15000}),
 surveillance:Object.freeze({chance:.20,cooldown:25000}),
 acquisition:Object.freeze({chance:.35,cooldown:12000}),
 correct:Object.freeze({chance:.30,cooldown:10000}),
 error:Object.freeze({chance:.75,cooldown:5000}),
 collectionStart:Object.freeze({chance:.25,cooldown:15000}),
 collectionComplete:Object.freeze({chance:.50,cooldown:10000}),
 intelReceived:Object.freeze({chance:.60,cooldown:10000}),
 orbit:Object.freeze({chance:.25,cooldown:20000}),
 indicators:Object.freeze({chance:.40,cooldown:15000}),
 classification:Object.freeze({chance:.40,cooldown:15000}),
 collectionPoint:Object.freeze({chance:.30,cooldown:15000})
});

const CI_RADIO_TRAFFIC_WINDOW=30000;
const CI_RADIO_TRAFFIC_LIMIT=3;
const CI_RADIO_TRAFFIC_SHARED_GAP=5000;

let ciRadioTrafficStarts=[];
const ciRadioTrafficLast=new Map();
let ciRadioTrafficLastRoutine=null;

function ciRadioTrafficClass(id){
 if(typeof id!=='string')return null;

 if(/^MOV-0[1-8]$/.test(id))return 'movement';
 if(/^ARR-0[1-4]$/.test(id))return 'arrival';

 if(/^(?:NEU|FRD|ENY|IRR)-0[1-4]$/.test(id)){
  return 'correct';
 }

 if(/^ERR-0[1-6]$/.test(id))return 'error';

 switch(id){
  case 'ISR-01':return 'collectionStart';
  case 'ISR-02':return 'collectionComplete';
  case 'ISR-03':return 'intelReceived';
  case 'ISR-05':return 'acquisition';
  case 'ISR-06':return 'surveillance';
  case 'ISR-07':return 'indicators';
  case 'ISR-08':return 'classification';
  case 'ISR-11':
  case 'ISR-12':return 'orbit';
  case 'ISR-13':return 'collectionPoint';
  default:return null;
 }
}

function ciRadioTrafficRoutine(id){
 const group=ciRadioTrafficClass(id);
 return group!==null&&group!=='error';
}

function ciRadioTrafficPrune(now){
 ciRadioTrafficStarts=ciRadioTrafficStarts.filter(
  time=>now-time<CI_RADIO_TRAFFIC_WINDOW
 );
}

function ciRadioTrafficPermitted(id,now,admission=false){
 if(ciRadioTraffic==='FULL')return true;

 const group=ciRadioTrafficClass(id);

 if(group===null)return true;

 const routine=group!=='error';

 if(ciRadioTraffic==='MINIMAL'){
  return !routine;
 }

 const rule=CI_RADIO_TRAFFIC_RULES[group];
 const last=ciRadioTrafficLast.get(group);

 if(last!==undefined&&now-last<rule.cooldown){
  return false;
 }

 if(routine){
  ciRadioTrafficPrune(now);

  if(ciRadioTrafficStarts.length>=CI_RADIO_TRAFFIC_LIMIT){
   return false;
  }

  if(ciRadioTrafficLastRoutine!==null&&
     now-ciRadioTrafficLastRoutine<CI_RADIO_TRAFFIC_SHARED_GAP){
   return false;
  }

  if(admission){
   if(ciRadioActive)return false;
   if(ciRadioQueue.length)return false;
  }
 }

 if(admission&&Math.random()>=rule.chance){
  return false;
 }

 return true;
}

function ciRadioTrafficRecordStart(id,now){
 const group=ciRadioTrafficClass(id);
 if(group===null)return;

 ciRadioTrafficLast.set(group,now);

 if(ciRadioTrafficRoutine(id)){
  ciRadioTrafficPrune(now);
  ciRadioTrafficStarts.push(now);
  ciRadioTrafficLastRoutine=now;
 }
}

function ciRadioSetTraffic(mode){
 if(!CI_RADIO_TRAFFIC_MODES.includes(mode)){
  return false;
 }

 if(ciRadioTraffic===mode)return true;

 ciRadioTraffic=mode;

 ciRadioQueue=ciRadioQueue.filter(
  item=>!ciRadioTrafficRoutine(item.id)
 );

 if(mode==='MINIMAL'&&ciRadioActive&&
    ciRadioTrafficRoutine(ciRadioActive.id)){
  ciRadioCancelActive();
 }

 try{
  localStorage.setItem('ci-radio-traffic',mode);
 }catch(_){}

 if(ciRadioQueue.length)ciRadioSchedulePump();

 return true;
}

/* END CI 147 RADIO TRAFFIC */

let ciRadioCatalog=null;
let ciRadioCatalogPromise=null;
let ciRadioQueue=[];
let ciRadioActive=null;
let ciRadioSerial=0;
let ciRadioLastPlayed=new Map();
let ciRadioPumpPending=false;

const ciRadioVoice=new Audio();
const ciRadioOpening=new Audio(
 CI_RADIO_ROOT+'effects/radio-squelch-open.ogg'
);
const ciRadioClosing=new Audio(
 CI_RADIO_ROOT+'effects/radio-squelch-close.ogg'
);
const ciRadioStatic=new Audio(
 CI_RADIO_ROOT+'effects/radio-static-loop.ogg'
);
const ciRadioPlayers=[
 ciRadioVoice,ciRadioOpening,
 ciRadioClosing,ciRadioStatic
];

ciRadioPlayers.forEach(player=>{
 player.preload='auto';
 player.loop=false;
 player.playsInline=true;
});

function ciRadioAllowed(){
 return !masterMuted &&
 !ciAudioBackgrounded &&
 !document.hidden &&
 ciRadioProfile!=='OFF' &&
 ciRadioVolume>0;
}

function ciRadioApplyVolume(){
 const gain=Math.max(0,Math.min(1,ciRadioVolume));
 ciRadioPlayers.forEach(player=>{
  player.volume=gain;
  player.muted=masterMuted;
 });
}

function ciRadioResetPlayer(player){
 try{player.pause();}catch(_){}
 try{player.currentTime=0;}catch(_){}
}

function ciRadioOwns(op){
 return ciRadioActive===op && !op.cancelled;
}

function ciRadioLoadCatalog(){
 if(ciRadioCatalog)return Promise.resolve(ciRadioCatalog);
 if(ciRadioCatalogPromise)return ciRadioCatalogPromise;

 let catalogTimer=null;

 const request=Promise.resolve().then(()=>{
  return fetch(CI_RADIO_ROOT+'radio-assets.json');
 }).then(response=>{
  if(!response.ok)throw new Error('radio catalog unavailable');
  return response.json();
 });

 const timeout=new Promise((_,reject)=>{
  catalogTimer=setTimeout(()=>{
   reject(new Error('radio catalog timeout'));
  },CI_RADIO_CATALOG_TIMEOUT);
 });

 ciRadioCatalogPromise=Promise.race([
  request,timeout
 ]).then(data=>{
  if(data.SchemaVersion!==1 ||
     data.VoiceCount!==125 ||
     data.EffectCount!==3 ||
     !data.Voices ||
     Object.keys(data.Voices).length!==125){
   throw new Error('invalid radio catalog');
  }

  Object.entries(data.Voices).forEach(([id,entry])=>{
   if(!/^[A-Z]{2,3}-\d{2}$/.test(id) ||
      !entry ||
      typeof entry.Path!=='string' ||
      !/^voice\/[a-z]{2,3}-\d{2}\.ogg$/.test(entry.Path) ||
      !Number.isFinite(Number(entry.Duration_s)) ||
      Number(entry.Duration_s)<=0){
    throw new Error('invalid radio cue '+id);
   }
  });

  ciRadioCatalog=data;
  return data;
 }).finally(()=>{
  clearTimeout(catalogTimer);
  ciRadioCatalogPromise=null;
 });

 return ciRadioCatalogPromise;
}

function ciRadioCancelActive(){
 const op=ciRadioActive;
 ciRadioActive=null;

 if(op){
  op.cancelled=true;
  Array.from(op.cancelHandlers).forEach(cancel=>{
   try{cancel();}catch(_){}
  });
  op.cancelHandlers.clear();
 }

 ciRadioPlayers.forEach(ciRadioResetPlayer);
}

function ciRadioStop(clearQueue=true){
 if(clearQueue)ciRadioQueue=[];
 ciRadioCancelActive();
}

function ciRadioSetProfile(profile){
 if(!CI_RADIO_PROFILES.includes(profile))return false;
 if(ciRadioProfile===profile)return true;

 ciRadioStop(true);
 ciRadioProfile=profile;

 try{localStorage.setItem('ci-radio-profile',profile);}
 catch(_){}

 return true;
}

function ciRadioSetVolume(value){
 const number=Number(value);
 if(!Number.isFinite(number))return false;

 ciRadioVolume=Math.max(0,Math.min(1,number));

 try{
  localStorage.setItem(
   'ci-radio-volume',String(ciRadioVolume)
  );
 }catch(_){}

 ciRadioApplyVolume();

 if(ciRadioVolume===0)ciRadioStop(true);

 return true;
}

function ciRadioPlayClip(op,player,maxDuration,onStarted=null){
 return new Promise((resolve,reject)=>{
  if(!ciRadioOwns(op)||!ciRadioAllowed()){
   reject(new Error('radio cancelled'));
   return;
  }

  let settled=false;
  let playTimer=null;
  let endTimer=null;

  const finish=(error=null)=>{
   if(settled)return;
   settled=true;

   clearTimeout(playTimer);
   clearTimeout(endTimer);

   player.removeEventListener('ended',onEnded);
   player.removeEventListener('error',onError);
   op.cancelHandlers.delete(onCancel);

   if(error)reject(error);
   else resolve();
  };

  const onEnded=()=>finish();
  const onError=()=>finish(new Error('radio media error'));
  const onCancel=()=>finish(new Error('radio cancelled'));

  op.cancelHandlers.add(onCancel);

  player.addEventListener('ended',onEnded);
  player.addEventListener('error',onError);

  playTimer=setTimeout(()=>{
   finish(new Error('radio playback start timeout'));
  },CI_RADIO_PLAY_TIMEOUT);

  try{
   ciRadioResetPlayer(player);
   ciRadioApplyVolume();

   Promise.resolve(player.play()).then(()=>{
    if(settled)return;

    if(!ciRadioOwns(op)||!ciRadioAllowed()){
     finish(new Error('radio ownership lost'));
     return;
    }

    clearTimeout(playTimer);

    if(typeof onStarted==='function'){
     onStarted();
    }

    endTimer=setTimeout(()=>{
     finish(new Error('radio playback completion timeout'));
    },maxDuration);

   }).catch(error=>finish(error));

  }catch(error){finish(error);}
 });
}

async function ciRadioTransmit(op,entry){
 const tactical=op.profile==='TACTICAL';

 const stillAllowed=()=>{
  return ciRadioOwns(op)&&ciRadioAllowed();
 };

 const optionalEffect=async(player,duration)=>{
  try{
   await ciRadioPlayClip(op,player,duration);
  }catch(error){
   if(!stillAllowed())throw error;

   ciRadioResetPlayer(player);
   rec('RADIO_EFFECT_ERROR',String(error));
  }
 };

 if(tactical){
  await optionalEffect(ciRadioOpening,1000);
 }

 if(!stillAllowed()){
  throw new Error('radio cancelled');
 }

 ciRadioVoice.src=CI_RADIO_ROOT+entry.Path;
 ciRadioVoice.load();

 let cancelStatic=null;

 const voiceStarted=()=>{
  if(!stillAllowed())return;

  const voiceStartTime=performance.now();
  ciRadioLastPlayed.set(op.id,voiceStartTime);
  ciRadioTrafficRecordStart(op.id,voiceStartTime);

  if(!tactical)return;

  const existingHandlers=new Set(op.cancelHandlers);

  const staticPlayback=ciRadioPlayClip(
   op,ciRadioStatic,14000
  );

  cancelStatic=Array.from(op.cancelHandlers).find(
   handler=>!existingHandlers.has(handler)
  )||null;

  staticPlayback.catch(()=>{
   if(ciRadioOwns(op)){
    ciRadioResetPlayer(ciRadioStatic);
   }
  });
 };

 try{
  await ciRadioPlayClip(
   op,ciRadioVoice,
   Math.ceil(Number(entry.Duration_s)*1000)+2000,
   voiceStarted
  );
 }finally{
  if(ciRadioOwns(op)){
   if(cancelStatic)cancelStatic();
   ciRadioResetPlayer(ciRadioStatic);
  }
 }

 if(tactical&&stillAllowed()){
  await optionalEffect(ciRadioClosing,1000);
 }
}

function ciRadioSchedulePump(){
 if(ciRadioPumpPending)return;

 ciRadioPumpPending=true;

 Promise.resolve().then(()=>{
  ciRadioPumpPending=false;
  ciRadioPump();
 });
}

async function ciRadioPump(){
 if(ciRadioActive)return;

 if(!ciRadioAllowed()){
  ciRadioStop(true);
  return;
 }

 const now=performance.now();

 ciRadioQueue=ciRadioQueue.filter(item=>item.expires>now);
 ciRadioQueue.sort((a,b)=>{
  return b.priority-a.priority||a.serial-b.serial;
 });

 const item=ciRadioQueue.shift();
 if(!item)return;

 const op={
  serial:item.serial,
  id:item.id,
  profile:ciRadioProfile,
  cancelled:false,
  cancelHandlers:new Set()
 };

 ciRadioActive=op;

 try{
  const catalog=await ciRadioLoadCatalog();

  if(!ciRadioOwns(op)||!ciRadioAllowed())return;
  if(item.expires<=performance.now())return;
  if(!ciRadioTrafficPermitted(item.id,performance.now(),false))return;

  if(!Object.prototype.hasOwnProperty.call(
   catalog.Voices,item.id
  )){
   throw new Error('unknown radio cue '+item.id);
  }

  await ciRadioTransmit(op,catalog.Voices[item.id]);

 }catch(error){
  if(ciRadioOwns(op)){
   rec('RADIO_PLAYBACK_ERROR',item.id+' // '+String(error));
  }
 }finally{
  if(ciRadioOwns(op)){
   ciRadioCancelActive();
   ciRadioSchedulePump();
  }
 }
}

function ciRadioEnqueue(id,options={}){
 if(!ciRadioAllowed())return false;

 if(typeof id!=='string' ||
    !/^[A-Z]{2,3}-\d{2}$/.test(id))return false;

 if(ciRadioCatalog &&
    !Object.prototype.hasOwnProperty.call(
     ciRadioCatalog.Voices,id
    ))return false;

 const now=performance.now();

 ciRadioQueue=ciRadioQueue.filter(
  queued=>queued.expires>now
 );

 if(ciRadioActive?.id===id ||
    ciRadioQueue.some(item=>item.id===id)){
  return false;
 }

 const cooldown=Number.isFinite(options.cooldownMs)
  ?Math.max(0,options.cooldownMs):2500;

 const last=ciRadioLastPlayed.get(id);

 if(last!==undefined&&now-last<cooldown)return false;

 const priority=Number.isFinite(options.priority)
  ?Math.max(0,Math.min(100,options.priority))
  :CI_RADIO_PRIORITY.normal;

 const ttl=Number.isFinite(options.ttlMs)
  ?Math.max(1000,options.ttlMs)
  :priority>=80?20000:priority<=20?4000:10000;

 if(!ciRadioTrafficPermitted(id,now,true))return false;
 const item={
  id,
  priority,
  serial:++ciRadioSerial,
  expires:now+ttl
 };

 ciRadioQueue.push(item);

 ciRadioQueue.sort((a,b)=>{
  return b.priority-a.priority||a.serial-b.serial;
 });

 ciRadioQueue=ciRadioQueue.slice(0,CI_RADIO_QUEUE_LIMIT);

 if(!ciRadioQueue.includes(item))return false;

 ciRadioSchedulePump();

 return true;
}

/* END CI 147 RADIO ENGINE */

/* CI 147 CAMPAIGN RADIO // OBJECTIVE VERIFIED COMMUNICATIONS */
const CI_RADIO_CAMPAIGN_CUES=Object.freeze({
 'KES-01':'01',
 'KES-02':'01',
 'VAN-01':'02',
 'VAN-02':'02',
 'VER-01':'03',
 'VER-02':'03',
 'VER-03':'03',
 'MIR-01':'04',
 'MIR-02':'04',
 'MIR-03':'04',
 'TEM-01':'05',
 'POL-01':'06'
});

let ciRadioCampaignState={
 routes:new Set(),
 actionable:0,
 indicators:new Set(),
 corroborated:new Set(),
 assessment:false,
 outcome:false
};

function ciRadioCampaignReset(){
 ciRadioCampaignState={
  routes:new Set(),
  actionable:0,
  indicators:new Set(),
  corroborated:new Set(),
  assessment:false,
  outcome:false
 };
}

function ciRadioCampaignEmit(id,priority=60,result=false){
 if(!Object.prototype.hasOwnProperty.call(
  CI_RADIO_CAMPAIGN_CUES,id
 ))return false;

 const region=CI_RADIO_CAMPAIGN_CUES[id];

 if(!new RegExp('^'+region+'-0[1-5]$').test(
  campaignMission||''
 ))return false;

 if(!result&&(!running||campaignFinished||window.CP_PAUSED))
  return false;

 if(!ciRadioAllowed())return false;

 return ciRadioEnqueue(id,{
  priority,
  cooldownMs:result?0:3500,
  ttlMs:result?15000:8000
 });
}

function ciRadioCampaignAssociation(count){
 if(!/^02-0[1-5]$/.test(campaignMission||''))return false;
 if(!Number.isInteger(count)||count<1)return false;
 return ciRadioCampaignEmit(
  count===1?'VAN-01':'VAN-02'
 );
}

function ciRadioCampaignRoute(id){
 if(!running||campaignFinished||window.CP_PAUSED||
    !/^03-0[1-5]$/.test(campaignMission||'')||!id)
  return false;

 const seen=ciRadioCampaignState.routes;
 if(seen.has(id))return false;

 const cue=seen.size===0?'VER-01':'VER-02';
 seen.add(id);

 return ciRadioCampaignEmit(cue);
}

function ciRadioCampaignActionable(count){
 if(!running||campaignFinished||window.CP_PAUSED||
    campaignMission!=='03-05')return false;

 if(!Number.isInteger(count)||count<0)return false;
 if(count<=ciRadioCampaignState.actionable)return false;

 ciRadioCampaignState.actionable=count;
 return ciRadioCampaignEmit('VER-03');
}

function ciRadioCampaignMirage(kind,id){
 if(!running||campaignFinished||window.CP_PAUSED||
    !/^04-0[1-5]$/.test(campaignMission||'')||!id)
  return false;

 if(kind==='indicator'&&!/^04-0[45]$/.test(campaignMission))
  return false;

 if(kind==='corroborated'&&!/^04-0[3-5]$/.test(campaignMission))
  return false;

 const seen=kind==='indicator'?
  ciRadioCampaignState.indicators:
  kind==='corroborated'?
  ciRadioCampaignState.corroborated:null;

 if(!seen||seen.has(id))return false;

 seen.add(id);

 return ciRadioCampaignEmit(
  kind==='indicator'?'MIR-01':'MIR-02'
 );
}

function ciRadioCampaignAssessment(){
 if(campaignMission!=='04-05'||
    !running||campaignFinished||window.CP_PAUSED||
    ciRadioCampaignState.assessment)return false;

 ciRadioCampaignState.assessment=true;
 return ciRadioCampaignEmit('MIR-03',80);
}

function ciRadioCampaignOutcome(pass){
 if(pass!==true||!campaignFinished||running||
    ciRadioCampaignState.outcome)return false;

 const region=String(campaignMission||'').slice(0,2);
 const cue={
  '01':'KES-01',
  '05':'TEM-01',
  '06':'POL-01'
 }[region];

 if(!cue)return false;

 ciRadioCampaignState.outcome=true;
 return ciRadioCampaignEmit(cue,80,true);
}
/* END CI 147 CAMPAIGN RADIO */

/* CI 147 MISSION RADIO // VERIFIED OPERATION LIFECYCLE */
const CI_RADIO_MISSION_CUES=Object.freeze([
 'MSN-03','MSN-05','MSN-06','MSN-07',
 'MSN-08','MSN-09','MSN-10','MSN-11',
 'MSN-12','MSN-13','MSN-14'
]);

let ciRadioMissionState=new Set();
let ciRadioMissionVictoryCursor=0;let ciRadioArcadeEndCursor=0;

function ciRadioMissionReset(){
 ciRadioMissionState.clear();
}

function ciRadioMissionEmit(id,priority=80){
 if(!CI_RADIO_MISSION_CUES.includes(id))return false;
 return ciRadioEnqueue(id,{
  priority,
  cooldownMs:0,
  ttlMs:20000
 });
}

function ciRadioMissionOnce(key,id,priority=80){
 if(ciRadioMissionState.has(key))return false;
 ciRadioMissionState.add(key);
 return ciRadioMissionEmit(id,priority);
}

function ciRadioMissionStandby(){
 if(running||campaignMission==='RETRO')return false;
 return ciRadioMissionOnce('standby','MSN-03',60);
}

function ciRadioMissionCollection(){
 if(!running||campaignFinished||window.CP_PAUSED)return false;
 return ciRadioMissionOnce('collection','MSN-05',60);
}

function ciRadioMissionPrimary(){
 if(!running||campaignFinished||campaignMission!=='04-05')return false;
 return ciRadioMissionOnce('primary','MSN-06',80);
}

function ciRadioMissionOutcome(pass){
 if(typeof pass!=='boolean'||running||!campaignFinished)return false;
 if(!/^0[1-6]-0[1-5]$/.test(campaignMission||''))return false;
 if(ciRadioMissionState.has('terminal'))return false;
 ciRadioMissionState.add('terminal');

 // Discard queued routine traffic from the completed operation.
 ciRadioRetainTerminalTraffic();

 if(!pass)return ciRadioMissionEmit('MSN-10',100);

 if(/-05$/.test(campaignMission)){
  return ciRadioMissionEmit('MSN-14',100);
 }

 const cues=['MSN-07','MSN-08','MSN-09'];
 const id=cues[ciRadioMissionVictoryCursor%cues.length];
 const accepted=ciRadioMissionEmit(id,100);
 if(accepted)ciRadioMissionVictoryCursor++;
 return accepted;
}

function ciRadioMissionArcadeEnd(){
 if(campaignMission!=='ARCADE'||!campaignFinished)return false;
 if(ciRadioMissionState.has('terminal'))return false;
 ciRadioMissionState.add('terminal');
 ciRadioStop(true);
 const id=ciRadioArcadeEndCursor%2===0?"MSN-11":"MSN-13";const accepted=ciRadioMissionEmit(id,100);if(accepted)ciRadioArcadeEndCursor++;return accepted;
}

function ciRadioMissionAbort(){
 if(!window.CP_PAUSED||!running||campaignFinished)return false;
 if(ciRadioMissionState.has('terminal'))return false;
 ciRadioMissionState.add('terminal');
 ciRadioStop(true);
 return ciRadioMissionEmit('MSN-12',100);
}
/* END CI 147 MISSION RADIO */

/* CI 147 RADIO TRANSITIONS // OPERATION BOUNDARIES */

function ciRadioTransitionProtected(id){
 return typeof id==='string'&&
  /^(?:MSN-(?:0[789]|1[0-4])|KES-01|TEM-01|POL-01|HGR-(?:0[1-9]|11)|CMD-(?:0[1-9]|1[01]))$/.test(id);
}

function ciRadioRetainTerminalTraffic(){
 ciRadioQueue=ciRadioQueue.filter(entry=>
  ciRadioTransitionProtected(entry.id)
 );

 if(ciRadioActive&&
    !ciRadioTransitionProtected(ciRadioActive.id)){
  ciRadioCancelActive();
 }

 if(ciRadioQueue.length)ciRadioSchedulePump();
}

/* END CI 147 RADIO TRANSITIONS */

/* CI 147 RADIO OBSERVATION // VERIFIED SENSOR COVERAGE */

let ciRadioObservationState=new WeakMap();

function ciRadioObservationReset(){
 ciRadioObservationState=new WeakMap();
}

function ciRadioObserveContact(t,observed,now){
 if(!t||!t.intel)return;
 if(!running||campaignFinished||window.CP_PAUSED)return;
 if(campaignMission==='RETRO')return;

 if(!observed||t.done||(t.maritime&&!t.discovered)){
  ciRadioObservationState.delete(t);
  return;
 }

 if(!Number.isFinite(now))return;

 let state=ciRadioObservationState.get(t);

 if(!state||now<state.last||now-state.last>1000){
  state={
   since:now,
   last:now,
   surveillance:false
  };

  ciRadioObservationState.set(t,state);
  ciRadioEvent('isrContactAcquired');
  return;
 }

 state.last=now;

 if(!state.surveillance&&now-state.since>=5000){
  state.surveillance=true;
  ciRadioEvent('isrSurveillance');
 }
}

function ciRadioCollectionNetworkComplete(nodes,nais,limit){
 if(!Array.isArray(nodes)||!Array.isArray(nais))return false;
 if(!Number.isInteger(limit)||limit<3)return false;
 if(nodes.length!==limit||!nais.length)return false;

 const covered=new Set();

 for(const nai of nais){
  if(!Array.isArray(nai.nodes))continue;
  for(const node of nai.nodes){
   if(node)covered.add(node.id);
  }
 }

 return nodes.every(node=>node&&covered.has(node.id));
}

/* END CI 147 RADIO OBSERVATION */

/* CI 147 HANGAR RADIO // PERMANENT AUTHORIZATION */

const CI_RADIO_HANGAR_CUES=Object.freeze([
 'HGR-01','HGR-02','HGR-03','HGR-04','HGR-05',
 'HGR-06','HGR-07','HGR-08','HGR-09','HGR-10','HGR-11'
]);

const CI_RADIO_HANGAR_REWARDS=Object.freeze({
 'hangar:ISR-02 // OVERWATCH':{
  asset:'WIDE',intro:'HGR-01',specific:'HGR-03'
 },
 'hangar:ISR-03 // SPECTRE':{
  asset:'RAPID',intro:'HGR-02',specific:'HGR-04'
 },
 'hangar:ISR-04 // SENTINEL':{
  asset:'ORBIT',intro:'HGR-02',specific:'HGR-05'
 },
 'hangar:ISR-05 // PHANTOM':{
  asset:'HARDENED',intro:'HGR-01',specific:'HGR-06'
 },
 'hangar:ISR-06 // ORACLE':{
  asset:'ORACLE',intro:'HGR-01',specific:'HGR-11'
 },
 'hangar:ISR-69 // TarTak Wraith':{
  asset:'WRAITH',intro:'HGR-07',specific:'HGR-08'
 }
});

const ciRadioHangarPublished=new Set();
let ciRadioHangarOperational=false;

function ciRadioHangarReset(){
 ciRadioHangarOperational=false;
}

function ciRadioHangarEmit(id,priority=80){
 if(devAccessActive())return false;
 if(!CI_RADIO_HANGAR_CUES.includes(id))return false;

 return ciRadioEnqueue(id,{
  priority,
  cooldownMs:0,
  ttlMs:30000
 });
}

function ciRadioHangarUnlocks(unlocks){
 if(devAccessActive()||!Array.isArray(unlocks))return 0;

 const state=progressionNoticeState(false);
 let accepted=0;

 for(const key of new Set(unlocks)){
  if(!Object.prototype.hasOwnProperty.call(
   CI_RADIO_HANGAR_REWARDS,key
  ))continue;

  if(ciRadioHangarPublished.has(key))continue;

  const config=CI_RADIO_HANGAR_REWARDS[key];

  if(!ciISRCapabilityEarned(config.asset))continue;
  if(!state.seen.includes(key)||!state.unread.includes(key))continue;

  // Consume only a verified live authorization.
  // Muted announcements must not replay later.
  ciRadioHangarPublished.add(key);

  if(config.asset==='WRAITH'){
   if(ciRadioHangarEmit('HGR-09',90))accepted++;
   if(ciRadioHangarEmit('HGR-08',90))accepted++;
   if(ciRadioHangarEmit('HGR-07',60))accepted++;
  }else{
   if(ciRadioHangarEmit(config.specific,80))accepted++;
   if(ciRadioHangarEmit(config.intro,60))accepted++;
  }
 }

 return accepted;
}

function ciRadioHangarDeployment(){
 if(devAccessActive()||!running||campaignFinished)return false;
 if(window.CP_PAUSED||campaignMission==='RETRO')return false;
 if(ciRadioHangarOperational)return false;
 if(ciOperationalISRAsset().key!=='WRAITH')return false;
 if(!ciISRCapabilityEarned('WRAITH'))return false;

 ciRadioHangarOperational=true;

 return ciRadioHangarEmit('HGR-10',80);
}

/* END CI 147 HANGAR RADIO */

/* CI 147 COMMENDATION RADIO // VERIFIED OPERATOR AWARDS */

const CI_RADIO_COMMAND_CUES=Object.freeze([
 'CMD-01','CMD-02','CMD-03','CMD-04','CMD-05',
 'CMD-06','CMD-07','CMD-08','CMD-09','CMD-10','CMD-11'
]);

const CI_RADIO_COMMAND_SPECIFIC=Object.freeze({
 'precision-operator':'CMD-07',
 'distinguished-service':'CMD-08',
 'spectrum-dominance':'CMD-09',
 'wraith-operator':'CMD-10',
 'order-of-the-vanguard':'CMD-11'
});

const ciRadioCommandPublished=new Set();
let ciRadioCommandGenericCursor=0;

function ciRadioCommandEmit(id,priority=80){
 if(!ciCommendationEligible())return false;
 if(!CI_RADIO_COMMAND_CUES.includes(id))return false;

 return ciRadioEnqueue(id,{
  priority,
  cooldownMs:0,
  ttlMs:30000
 });
}

function ciRadioCommandAwards(ids){
 if(!ciCommendationEligible()||!Array.isArray(ids))return 0;

 const state=ciCommendationRead();
 const specific=[];
 let ribbon=false;
 let distinguished=false;
 let general=false;
 let accepted=0;
 let verified=0;

 for(const id of new Set(ids)){
  if(ciRadioCommandPublished.has(id))continue;

  const award=CI_COMMENDATIONS.find(a=>a.id===id);

  if(!award)continue;
  if(!state.earned.includes(id))continue;
  if(!state.unread.includes(id))continue;

  // Session-only publication state.
  // Muted awards are not replayed later.
  ciRadioCommandPublished.add(id);
  verified++;

  if(Object.prototype.hasOwnProperty.call(
   CI_RADIO_COMMAND_SPECIFIC,id
  )){
   specific.push(CI_RADIO_COMMAND_SPECIFIC[id]);if(award.kind==='distinguished')distinguished=true;
  }else if(award.kind==='ribbon'){
   ribbon=true;
  }else if(award.kind==='distinguished'){
   distinguished=true;
  }else{
   general=true;
  }
 }

 if(!verified)return 0;

 // Highest distinctions first.
 specific.sort((a,b)=>Number(b.slice(4))-Number(a.slice(4)));

 for(const cue of specific){
  const priority=cue==='CMD-11'?95:
   cue==='CMD-07'?80:90;

  if(ciRadioCommandEmit(cue,priority))accepted++;
 }

 if(distinguished){
  if(ciRadioCommandEmit('CMD-04',85))accepted++;
 }

 if(ribbon){
  if(ciRadioCommandEmit('CMD-03',80))accepted++;
 }

 if(general){
  const variants=['CMD-01','CMD-02','CMD-05'];
  const cue=variants[
   ciRadioCommandGenericCursor%variants.length
  ];

  if(ciRadioCommandEmit(cue,70)){
   accepted++;
   ciRadioCommandGenericCursor++;
  }
 }

 if(ciRadioCommandEmit('CMD-06',40))accepted++;

 return accepted;
}

/* END CI 147 COMMENDATION RADIO */


/* CI 147 OPERATIONAL RADIO // EVENT DISPATCH */
const CI_RADIO_EVENT_GROUPS=Object.freeze({
 movement:Object.freeze({
  ids:Object.freeze(['MOV-01','MOV-02','MOV-03','MOV-04','MOV-05','MOV-06','MOV-07','MOV-08']),
  priority:20,cooldown:4000,ttl:4000
 }),
 arrival:Object.freeze({
  ids:Object.freeze(['ARR-01','ARR-02','ARR-03','ARR-04']),
  priority:40,cooldown:4000,ttl:6000
 }),
 prepare:Object.freeze({
  ids:Object.freeze(['MSN-01']),
  priority:60,cooldown:0,ttl:10000
 }),
 commence:Object.freeze({
  ids:Object.freeze(['MSN-04']),
  priority:60,cooldown:0,ttl:10000
 }),
 isrCollectionStart:Object.freeze({
  ids:Object.freeze(['ISR-01']),
  priority:20,cooldown:2500,ttl:2500
 }),
 isrCollectionComplete:Object.freeze({
  ids:Object.freeze(['ISR-02']),
  priority:40,cooldown:3000,ttl:5000
 }),
 isrIntelReceived:Object.freeze({
  ids:Object.freeze(['ISR-03']),
  priority:60,cooldown:3000,ttl:6000
 }),
 isrIntelAvailable:Object.freeze({
  ids:Object.freeze(['ISR-04']),
  priority:60,cooldown:3000,ttl:7000
 }),
 isrContactAcquired:Object.freeze({
  ids:Object.freeze(['ISR-05']),
  priority:20,cooldown:8000,ttl:3000
 }),
 isrSurveillance:Object.freeze({
  ids:Object.freeze(['ISR-06']),
  priority:20,cooldown:12000,ttl:3000
 }),
 isrIndicators:Object.freeze({
  ids:Object.freeze(['ISR-07']),
  priority:40,cooldown:6000,ttl:5000
 }),
 isrClassification:Object.freeze({
  ids:Object.freeze(['ISR-08']),
  priority:40,cooldown:3000,ttl:5000
 }),
 isrFusionActive:Object.freeze({
  ids:Object.freeze(['ISR-09']),
  priority:60,cooldown:3000,ttl:7000
 }),
 isrFusionEnded:Object.freeze({
  ids:Object.freeze(['ISR-10']),
  priority:60,cooldown:3000,ttl:6000
 }),
 isrOrbitEntry:Object.freeze({
  ids:Object.freeze(['ISR-11']),
  priority:20,cooldown:5000,ttl:3000
 }),
 isrOrbitExit:Object.freeze({
  ids:Object.freeze(['ISR-12']),
  priority:40,cooldown:5000,ttl:5000
 }),
 isrCollectionPoint:Object.freeze({
  ids:Object.freeze(['ISR-13']),
  priority:40,cooldown:3000,ttl:5000
 }),
 isrCollectionPlan:Object.freeze({
  ids:Object.freeze(['ISR-14']),
  priority:60,cooldown:3000,ttl:6000
 }),
 isrCollectionNetwork:Object.freeze({
  ids:Object.freeze(['ISR-15']),
  priority:60,cooldown:5000,ttl:6000
 }),
 isrOperational:Object.freeze({
  ids:Object.freeze(['ISR-16']),
  priority:40,cooldown:0,ttl:7000
 }),
 training:Object.freeze({
  ids:Object.freeze(['MSN-02']),
  priority:60,cooldown:0,ttl:10000
 })
});

const ciRadioEventLast=new Map();
const ciRadioEventCursor=new Map();

function ciRadioResetOperation(){ciRadioObservationReset();ciRadioHangarReset();ciRadioMissionReset();
 ciRadioCampaignReset();
 ciRadioStop(true);
 ciRadioEventLast.clear();
 ciRadioLastPlayed.clear();
}

function ciRadioEvent(group){
 if(!Object.prototype.hasOwnProperty.call(
  CI_RADIO_EVENT_GROUPS,group
 ))return false;

 if(!ciRadioAllowed())return false;

 if((group==='movement'||group==='arrival')&&
    (!running||window.CP_PAUSED))return false;

 if(group.startsWith("isr")&&group!=="isrCollectionPlan"&&(!running||campaignFinished||window.CP_PAUSED))return false;
 const config=CI_RADIO_EVENT_GROUPS[group];
 const now=performance.now();
 const last=ciRadioEventLast.get(group);

 if(last!==undefined&&now-last<config.cooldown){
  return false;
 }

 const cursor=ciRadioEventCursor.get(group)||0;
 const id=config.ids[cursor%config.ids.length];

 const accepted=ciRadioEnqueue(id,{
  priority:config.priority,
  cooldownMs:config.cooldown,
  ttlMs:config.ttl
 });

 if(!accepted)return false;

 ciRadioEventLast.set(group,now);
 ciRadioEventCursor.set(group,(cursor+1)%config.ids.length);
 return true;
}
/* END CI 147 OPERATIONAL RADIO */

/* CI 147 THREAT RADIO // STATE TRANSITIONS */
const CI_RADIO_THREAT_CUES=Object.freeze({
 escalation:Object.freeze(['THR-01','THR-02','THR-03','THR-07','THR-10']),
 integrity:'THR-04',
 compromise:'THR-05',
 critical:'THR-06',
 contacts:'THR-08',
 deterioration:'THR-09'
});

let ciRadioThreatCursor=0;
let ciRadioThreatState=null;

function ciRadioThreatReset(){
 ciRadioThreatState=null;
}

function ciRadioThreatEmit(id,priority=80){
 return ciRadioEnqueue(id,{
  priority,
  cooldownMs:15000,
  ttlMs:10000
 });
}

function ciRadioThreatTick(level,health,comp,contacts){
 if(!running||campaignFinished||window.CP_PAUSED)return;
 if(!campaignMission||campaignMission==='RETRO'||campaignMission==='TUTORIAL')return;
 if(![level,health,comp,contacts].every(Number.isFinite))return;

 if(!ciRadioThreatState){
  ciRadioThreatState={
   level,
   integrity:false,
   critical:false,
   compromise:false,
   deterioration:false,
   contacts:false
  };
 }

 const s=ciRadioThreatState;
 const allowed=ciRadioAllowed();

 if(campaignMission==='ARCADE'&&level>s.level){
  if(allowed){
   const ids=CI_RADIO_THREAT_CUES.escalation;
   const id=ids[ciRadioThreatCursor%ids.length];
   if(ciRadioThreatEmit(id))ciRadioThreatCursor++;
  }
 }
 s.level=level;

 if(health>=85)s.integrity=false;
 if(health>=50)s.critical=false;

 if(health<40&&!s.critical){
  s.critical=true;
  s.integrity=true;
  if(allowed)ciRadioThreatEmit(CI_RADIO_THREAT_CUES.critical,100);
 }else if(health<80&&!s.integrity){
  s.integrity=true;
  if(allowed)ciRadioThreatEmit(CI_RADIO_THREAT_CUES.integrity);
 }

 const monitorComp=cpThreatMission();

 if(monitorComp){
  if(comp<=25)s.compromise=false;
  if(comp<=40)s.deterioration=false;

  if(comp>=50&&!s.deterioration){
   s.deterioration=true;
   s.compromise=true;
   if(allowed)ciRadioThreatEmit(CI_RADIO_THREAT_CUES.deterioration);
  }else if(comp>=30&&!s.compromise){
   s.compromise=true;
   if(allowed)ciRadioThreatEmit(CI_RADIO_THREAT_CUES.compromise);
  }
 }

 if(contacts<=1)s.contacts=false;

 if(contacts>=3&&!s.contacts){
  s.contacts=true;
  if(allowed)ciRadioThreatEmit(CI_RADIO_THREAT_CUES.contacts,60);
 }
}
/* END CI 147 THREAT RADIO */

/* CI 147 EW RADIO // VERIFIED SYSTEM STATES */
const CI_RADIO_EW_GROUPS=Object.freeze({
 attack:Object.freeze({
  ids:Object.freeze(['EW-01','EW-02']),
  priority:100
 }),
 degradation:Object.freeze({
  ids:Object.freeze(['EW-03','EW-04']),
  priority:80
 }),
 recovery:Object.freeze({
  ids:Object.freeze(['EW-05','EW-06','EW-07']),
  priority:80
 }),
 immunity:Object.freeze({
  ids:Object.freeze(['EW-08','EW-09']),
  priority:100
 })
});

const ciRadioEWCursor=new Map();

function ciRadioEWEvent(group){
 if(!running||campaignFinished||window.CP_PAUSED)return false;
 if(campaignMission!=='ARCADE'||!ciRadioAllowed())return false;

 if(!Object.prototype.hasOwnProperty.call(
  CI_RADIO_EW_GROUPS,group
 ))return false;

 if(group==='immunity'){
  if(isrCapability!=='WRAITH')return false;
 }else if(isrCapability==='WRAITH'){
  return false;
 }

 const config=CI_RADIO_EW_GROUPS[group];
 const cursor=ciRadioEWCursor.get(group)||0;
 const id=config.ids[cursor%config.ids.length];

 const accepted=ciRadioEnqueue(id,{
  priority:config.priority,
  cooldownMs:2500,
  ttlMs:group==='degradation'?5000:10000
 });

 if(accepted)ciRadioEWCursor.set(group,cursor+1);

 return accepted;
}
/* END CI 147 EW RADIO */



/* CI 147 DISPOSITION RADIO // VERIFIED ASSESSMENTS */
const CI_RADIO_DISPOSITION_GROUPS=Object.freeze({
 NEUTRAL:Object.freeze(['NEU-01','NEU-02','NEU-03','NEU-04']),
 FRIENDLY:Object.freeze(['FRD-01','FRD-02','FRD-03','FRD-04']),
 HOSTILE:Object.freeze(['ENY-01','ENY-02','ENY-03','ENY-04']),
 IRREGULAR:Object.freeze(['IRR-01','IRR-02','IRR-03','IRR-04'])
});

const CI_RADIO_ASSESSMENT_ERRORS=Object.freeze([
 'ERR-01','ERR-02','ERR-03',
 'ERR-04','ERR-05','ERR-06'
]);

function ciEclipseKillRadio(){
 let previous='',lastKill=-Infinity,lastCall=-Infinity,count=0;
 return type=>{
  if(type!=='HOSTILE'&&type!=='IRREGULAR')return false;
  const now=performance.now();
  count=now-lastKill<=5000?count+1:1;
  lastKill=now;
  if(!ciRadioAllowed()||now-lastCall<2000)return false;
  let id;
  if(count===2)id='KIL-07';
  else if(count>2&&previous!=='KIL-08')id='KIL-08';
  if(!id||id===previous){
   const pool=['KIL-01','KIL-02','KIL-03','KIL-04','KIL-05','KIL-06'].filter(k=>k!==previous);
   id=pool[Math.floor(Math.random()*pool.length)];
  }
  if(!ciRadioEnqueue(id,{priority:40,cooldownMs:2000,ttlMs:1500}))return false;
  previous=id;
  lastCall=now;
  return true;
 };
}

function ciRadioDisposition(type,ok,before,after){
 if(!ciRadioAllowed()||!running||
    campaignFinished||window.CP_PAUSED)return false;

 if(ok!==true&&ok!==false)return false;

 const key=ok?'disposition-correct':'disposition-error';
 const cursorKey=ok?'disposition-'+type:key;
 const now=performance.now();
 const cooldown=ok?2000:2500;
 const last=ciRadioEventLast.get(key);

 if(last!==undefined&&now-last<cooldown)return false;

 let ids;

 if(ok){
  if(!Object.prototype.hasOwnProperty.call(
   CI_RADIO_DISPOSITION_GROUPS,type
  ))return false;

  ids=CI_RADIO_DISPOSITION_GROUPS[type];
 }else{
  ids=CI_RADIO_ASSESSMENT_ERRORS;
 }

 const cursor=ciRadioEventCursor.get(cursorKey)||0;
 let selected=-1;

 for(let offset=0;offset<ids.length;offset++){
  const index=(cursor+offset)%ids.length;
  const id=ids[index];

  if(id==='ERR-05'&&!(
   Number.isFinite(before)&&
   Number.isFinite(after)&&after<before
  ))continue;

  selected=index;
  break;
 }

 if(selected<0)return false;

 const accepted=ciRadioEnqueue(ids[selected],{
  priority:ok?40:60,
  cooldownMs:cooldown,
  ttlMs:ok?6000:10000
 });

 if(!accepted)return false;

 ciRadioEventLast.set(key,now);
 ciRadioEventCursor.set(
  cursorKey,(selected+1)%ids.length
 );

 return true;
}
/* END CI 147 DISPOSITION RADIO */

const missionFailAudio=new Audio('assets/audio/mission-fail.wav'),missionSuccessAudio=new Audio('assets/audio/mission-success.wav');const studioCorruptionAudio=new Audio('assets/audio/studio-corruption-transition.ogg'),kineticInterceptAudio=[new Audio('assets/audio/kinetic-combined-03.ogg'),new Audio('assets/audio/kinetic-combined-04.ogg')];const interceptImpact=new Audio('assets/audio/intercept-impact.wav'),ewoAudio=new Audio('assets/audio/ewo-sweep.wav'),clearRadio=[new Audio('assets/audio/radio-clear-user-01.wav'),new Audio('assets/audio/radio-clear-user-02.wav'),new Audio('assets/audio/radio-clear-user-03.wav'),new Audio('assets/audio/radio-clear-user-04.wav'),new Audio('assets/audio/radio-clear-user-05.wav'),new Audio('assets/audio/radio-clear-user-06.wav'),new Audio('assets/audio/radio-clear-user-07.wav'),new Audio('assets/audio/radio-clear-user-08.wav')];[studioCorruptionAudio,...kineticInterceptAudio,interceptImpact,ewoAudio,missionFailAudio,missionSuccessAudio,...clearRadio].forEach(a=>a.preload='auto');function playAsset(a,vol=1,bus='sfx'){if(masterMuted||ciAudioBackgrounded||document.hidden)return;if(clearRadio.includes(a))return;try{a._ciBaseVol=vol;a._ciBus=bus;a.currentTime=0;a.volume=Math.max(0,Math.min(1,vol*audioLevels[bus]*(masterMuted?0:1)));const p=a.play();if(p&&p.then)p.then(()=>{if(masterMuted||ciAudioBackgrounded||document.hidden)a.pause()}).catch(()=>{})}catch(e){rec('AUDIO_ASSET_FAIL',String(e))}}
/* CI 147 RADIO SETTINGS // LOCAL PREFERENCES */
function ciRefreshRadioSettings(){
 const slider=$('#radioSlider');
 const value=$('#radioValue');
 const profile=$('#radioProfileSelect');
 const percent=Math.round(ciRadioVolume*100);
 if(slider)slider.value=String(percent);
 if(value)value.textContent=percent+'%';
 if(profile)profile.value=ciRadioProfile;
 const traffic=$('#radioTrafficSelect');
 if(traffic)traffic.value=ciRadioTraffic;
}
function ciBindRadioSettings(){
 const traffic=$('#radioTrafficSelect');

 if(traffic&&!traffic.dataset.ciRadioTrafficBound){
  traffic.dataset.ciRadioTrafficBound='1';

  traffic.addEventListener('change',e=>{
   ciRadioSetTraffic(e.target.value);
   ciRefreshRadioSettings();
  });
 }
 const slider=$('#radioSlider');
 const profile=$('#radioProfileSelect');
 if(slider&&!slider.dataset.ciRadioBound){
  slider.dataset.ciRadioBound='1';
  slider.addEventListener('input',e=>{
   ciRadioSetVolume(Number(e.target.value)/100);
   ciRefreshRadioSettings();
  });
 }
 if(profile&&!profile.dataset.ciRadioBound){
  profile.dataset.ciRadioBound='1';
  profile.addEventListener('change',e=>{
   ciRadioSetProfile(e.target.value);
   ciRefreshRadioSettings();
  });
 }
 ciRefreshRadioSettings();
}
/* END CI 147 RADIO SETTINGS */
function applyAudioSettings(){ciCombatApplySettings();if(ciSynthMasterGain&&audioCtx){ciSynthMasterGain.gain.cancelScheduledValues(audioCtx.currentTime);ciSynthMasterGain.gain.setValueAtTime(masterMuted?0:1,audioCtx.currentTime)}applyMusicLevel();[studioCorruptionAudio,...kineticInterceptAudio,interceptImpact,ewoAudio,missionFailAudio,missionSuccessAudio,...clearRadio].forEach(a=>{if(a._ciBaseVol!=null){a.volume=Math.max(0,Math.min(1,a._ciBaseVol*audioLevels[a._ciBus||'sfx']*(masterMuted?0:1)))}});ciUpdateAudioControls();ciRefreshRadioSettings();[['musicSlider','musicValue','music'],['uiSlider','uiValue','ui'],['sfxSlider','sfxValue','sfx'],['environmentSlider','environmentValue','environment']].forEach(([sid,vid,k])=>{const sl=$('#'+sid),v=$('#'+vid);if(sl)sl.value=Math.round(audioLevels[k]*100);if(v)v.textContent=Math.round(audioLevels[k]*100)+'%'})}
/* CI158 ORBITAL QUICK AUDIO */
function ciEclipseAudioState(){
    return masterMuted?'off':musicOnlyMuted?'sfx':'on';
}
/* END CI158 ORBITAL QUICK AUDIO */

function ciUpdateAudioControls(){
 const state=ciEclipseAudioState();
 const label=masterMuted?'AUDIO OFF':musicOnlyMuted?'SFX ONLY':'AUDIO ON';
 const mb=$('#muteBtn'),hb=$('#homeAudioBtn');
 if(mb){mb.textContent=label;mb.dataset.audioState=state;mb.classList.toggle('muted',masterMuted)}
 [hb,$('#globalAudioBtn'),...document.querySelectorAll('.ci-eclipse-audio')].forEach(btn=>{if(btn){btn.dataset.audioState=state;btn.setAttribute('aria-label',label+' - change audio mode');const l=btn.querySelector('.command-audio-label');if(l)l.textContent=label}});
}
function ciCycleAudioMode(){
 if(masterMuted){masterMuted=false;musicOnlyMuted=false}
 else if(musicOnlyMuted){masterMuted=true;musicOnlyMuted=false}
 else{musicOnlyMuted=true}
 localStorage.setItem('ci-audio-muted',masterMuted?'1':'0');
 localStorage.setItem('ci-audio-mute-explicit','1');
 localStorage.setItem('ci-audio-music-only-muted',musicOnlyMuted?'1':'0');
 if(masterMuted||musicOnlyMuted){ciMusicStopPlayback();}
 if(masterMuted){
  /* CI157 ENV006 // MASTER MUTE CLEANUP */
  ciEnvironmentAudioSuspend();
  ciRadioStop(true);
  [...ciOneShotAudio,...ciTransientAudio].forEach(a=>{try{a.pause();a.currentTime=0}catch(_){}});
  ciTransientAudio.clear();
 }
 applyAudioSettings();
 if(!masterMuted)audioUnlock();
 if(!masterMuted&&!musicOnlyMuted){
  ciMusicLastAttempt=0;
  ciMusicRecover('audio-toggle');
 }
 rec('AUDIO_MODE',masterMuted?'OFF':musicOnlyMuted?'SFX_ONLY':'ON');
}
function setAudioLevel(k,v){
    if(k==='environment'){
        if(v===null||String(v).trim()===''||!Number.isFinite(Number(v))){
            applyAudioSettings();
            return;
        }
        const percent=Math.round(Math.max(0,Math.min(100,Number(v))));
        try{
            localStorage.setItem('ci-audio-environment',String(percent));
        }catch(_){
            applyAudioSettings();
            return;
        }
        audioLevels.environment=percent/100;
        if(percent===0)ciEnvironmentAudioSuspend();
        applyAudioSettings();
        return;
    }
    audioLevels[k]=Math.max(0,Math.min(1,Number(v)/100));localStorage.setItem('ci-audio-'+k,String(Math.round(audioLevels[k]*100)));if(k==='music')ensureMusicGain();applyAudioSettings()
}
const visualSettings={gridOpacity:Number(localStorage.getItem('ci-grid-opacity')??42)/100,gridWeight:Number(localStorage.getItem('ci-grid-weight')??1.45),gridColor:localStorage.getItem('ci-grid-color')||'#e0e9ec',isrColor:localStorage.getItem('ci-isr-color')||'#dce5e8',isrSymbol:localStorage.getItem('ci-isr-symbol')||'AIRFRAME'};
const ISR_PATHS={AIRCRAFT:'M0 -19L15 10L5 6L0 18L-5 6L-15 10Z',DIAMOND:'M0 -20L18 0L0 20L-18 0Z',CROSSHAIR:'M-18 -4H-4V-18H4V-4H18V4H4V18H-4V4H-18Z'};
/* HANGAR // CENTRAL ASSET CATALOG */
const CI_ISR_ASSETS=[
    {
        key:'STANDARD',
        designation:'ISR-01',
        name:'WATCHMAN',
        description:'General-purpose surveillance platform.',
        benefit:'STANDARD COLLECTION',
        requirement:'STANDARD ISSUE'
    },
    {
        key:'WIDE',
        designation:'ISR-02',
        name:'OVERWATCH',
        description:'Expanded collection footprint.',
        benefit:'+10% COLLECTION RADIUS',
        requirement:'COMPLETE KESTREL'
    },
    {
        key:'RAPID',
        designation:'ISR-03',
        name:'SPECTRE',
        description:'Rapid repositioning platform.',
        benefit:'+12% MOVEMENT SPEED',
        requirement:'COMPLETE VANTAGE'
    },
    {
        key:'ORBIT',
        designation:'ISR-04',
        name:'SENTINEL',
        description:'Enhanced persistent observation.',
        benefit:'+15% LOITER RADIUS',
        requirement:'COMPLETE VERDANT'
    },
    {
        key:'HARDENED',
        designation:'ISR-05',
        name:'PHANTOM',
        description:'Resilient collection under interference.',
        benefit:'REDUCED CYBER DEGRADATION',
        requirement:'COMPLETE MIRAGE'
    },
    {
        key:'ORACLE',
        designation:'ISR-06',
        name:'ORACLE',
        description:'Airborne early warning aircraft with a dorsal radar array.',
        benefit:'+20% COLLECTION RADIUS',
        requirement:'COMPLETE TEMPEST'
    },
    {
        key:'WRAITH',
        designation:'ISR-69',
        name:'TarTak Wraith',
        description:'The culmination of operational mastery. Unrestricted collection superiority.',
        benefit:'+25% SPEED / +25% RADIUS / +40% LOITER / CYBER IMMUNITY',
        requirement:'COMPLETE ALL SEVEN CAMPAIGNS'
    }
];

function ciISRAsset(k){
    return CI_ISR_ASSETS.find(a=>a.key===k)||CI_ISR_ASSETS[0];
}

/* HANGAR // ORIGINAL VECTOR AIRFRAMES */
const CI_ISR_AIRFRAMES={
    STANDARD:'M100 12 L106 29 L109 43 L184 58 L184 66 L110 61 L108 94 L128 108 L128 114 L100 108 L72 114 L72 108 L92 94 L90 61 L16 66 L16 58 L91 43 L94 29 Z',
    WIDE:'M100 12 L110 31 L112 44 L190 48 L196 60 L112 60 L108 91 L132 104 L132 111 L100 105 L68 111 L68 104 L92 91 L88 60 L4 60 L10 48 L88 44 L90 31 Z',
    RAPID:'M100 6 L109 36 L113 47 L163 89 L157 96 L111 76 L109 102 L126 117 L100 111 L74 117 L91 102 L89 76 L43 96 L37 89 L87 47 L91 36 Z',
    ORBIT:'M100 10 L110 28 L113 43 L190 55 L190 64 L145 62 L145 98 L157 109 L157 114 L125 114 L125 109 L135 98 L135 62 L65 62 L65 98 L75 109 L75 114 L43 114 L43 109 L55 98 L55 62 L10 64 L10 55 L87 43 L90 28 Z',
    HARDENED:'M100 12 L190 85 L149 77 L127 104 L100 89 L73 104 L51 77 L10 85 Z',
    ORACLE:'M100 3 Q108 6 108 25 L109 39 L127 46 V35 Q131 31 135 35 V49 L152 56 V45 Q156 41 160 45 V59 L191 72 L194 80 L111 64 L106 99 L134 112 L134 118 L104 113 L100 124 L96 113 L66 118 L66 112 L94 99 L89 64 L6 80 L9 72 L40 59 V45 Q44 41 48 45 V56 L65 49 V35 Q69 31 73 35 V46 L91 39 L92 25 Q92 6 100 3 Z',
    WRAITH:'M100 5 L128 36 L194 94 L159 84 L140 104 L119 87 L100 116 L81 87 L60 104 L41 84 L6 94 L72 36 Z'
};

// One rotodome drawing shared by the hangar, map and credits.
function ciOracleDome(svg,transform=''){
    const ns='http://www.w3.org/2000/svg';
    const group=document.createElementNS(ns,'g');
    group.setAttribute('class','ci-oracle-dome');
    group.setAttribute('transform',transform);
    group.setAttribute('pointer-events','none');
    function part(tag,attrs){
        const node=document.createElementNS(ns,tag);
        for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
        group.appendChild(node);
    }
    part('circle',{cx:100,cy:64,r:26,fill:'#0b1920',stroke:'currentColor','stroke-width':3});
    part('circle',{cx:100,cy:64,r:20,fill:'none',stroke:'currentColor','stroke-width':1.5,opacity:.65});
    part('path',{d:'M76 60 H124 V68 H76 Z',fill:'currentColor',stroke:'none'});
    svg.appendChild(group);
}
/* OPERATIONAL AIRCRAFT IDENTITY */

let ciRenderedISRIdentity='';

function ciOperationalISRAsset(){
    return ciISRAsset(
        campaignMission==='RETRO'?
        'STANDARD':isrCapability
    );
}

function ciRefreshOperationalISRIdentity(force=false){
    const retro=campaignMission==='RETRO';
    const asset=ciOperationalISRAsset();
    const symbol=visualSettings.isrSymbol;
    const airframe=!retro&&symbol==='AIRFRAME';

    const signature=[
        retro,
        asset.key,
        symbol
    ].join('|');

    if(!force&&signature===ciRenderedISRIdentity)return;

    const path=$('#plane path');
    const label=$('#alabel');

    if(!path||!label)return;

    if(airframe){
        path.setAttribute(
            'd',
            CI_ISR_AIRFRAMES[asset.key]||
            CI_ISR_AIRFRAMES.STANDARD
        );

        path.setAttribute(
            'transform',
            'scale(0.28) translate(-100 -63)'
        );
    }else{
        path.setAttribute(
            'd',
            ISR_PATHS[symbol]||ISR_PATHS.AIRCRAFT
        );

        path.removeAttribute('transform');
    }

    const plane=path.parentNode;
    plane.querySelector('.ci-oracle-dome')?.remove();
    if(airframe&&asset.key==='ORACLE'){
        ciOracleDome(plane,path.getAttribute('transform'));
        plane.lastElementChild.style.color=visualSettings.isrColor;
    }
    label.textContent=retro?
        'ISR-01':
        asset.designation+' // '+asset.name;

    ciRenderedISRIdentity=signature;
}

function applyVisualSettings(){const root=document.documentElement;root.style.setProperty('--ci-grid-color',visualSettings.gridColor);root.style.setProperty('--ci-grid-opacity',String(visualSettings.gridOpacity));root.style.setProperty('--ci-grid-weight',String(visualSettings.gridWeight));document.querySelectorAll('#geometricGrid .geoHex').forEach(h=>{h.style.stroke=visualSettings.gridColor;h.style.strokeOpacity=String(visualSettings.gridOpacity);h.style.strokeWidth=String(visualSettings.gridWeight)});const asset=$('#asset'),sensor=$('#sensor'),label=$('#alabel');if(asset)asset.style.color=visualSettings.isrColor;if(sensor)sensor.style.color=visualSettings.isrColor;if(label)label.style.fill=visualSettings.isrColor;ciRefreshOperationalISRIdentity(true);const go=$('#gridOpacitySlider'),gov=$('#gridOpacityValue'),gw=$('#gridWeightSlider'),gwv=$('#gridWeightValue'),gc=$('#gridColorSelect'),ic=$('#isrColorSelect'),is=$('#isrSymbolSelect');if(go)go.value=Math.round(visualSettings.gridOpacity*100);if(gov)gov.textContent=Math.round(visualSettings.gridOpacity*100)+'%';if(gw)gw.value=visualSettings.gridWeight;if(gwv)gwv.textContent=visualSettings.gridWeight.toFixed(2);if(gc)gc.value=visualSettings.gridColor;if(ic)ic.value=visualSettings.isrColor;if(is)is.value=visualSettings.isrSymbol}
function saveVisualSetting(k,v){if(k==='gridOpacity'){visualSettings[k]=Number(v)/100;localStorage.setItem('ci-grid-opacity',String(Math.round(Number(v))))}else if(k==='gridWeight'){visualSettings[k]=Number(v);localStorage.setItem('ci-grid-weight',String(v))}else{visualSettings[k]=v;localStorage.setItem(k==='gridColor'?'ci-grid-color':k==='isrColor'?'ci-isr-color':'ci-isr-symbol',v)}applyVisualSettings()}
function makeNoiseBuffer(){if(!audioCtx)return null;const len=Math.max(1,Math.floor(audioCtx.sampleRate*2)),b=audioCtx.createBuffer(1,len,audioCtx.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1);return b}
function audioUnlock(){if(!audioEnabled||ciAudioBackgrounded||document.hidden)return;try{if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();if(!ciSynthMasterGain){ciSynthMasterGain=audioCtx.createGain();ciSynthMasterGain.gain.value=masterMuted?0:1;ciSynthMasterGain.connect(audioCtx.destination)}if(audioCtx.state==='suspended')audioCtx.resume().then(()=>{if(ciAudioBackgrounded||document.hidden)return audioCtx.suspend()}).catch(()=>{});audioReady=true;ciMusicUnlocked=true;if(!musicNoiseBuffer)musicNoiseBuffer=makeNoiseBuffer();if(musicMode==='off')musicMode='menu';ciMusicRetryAfter=0;ciMusicRecover('user-gesture')}catch(e){rec('AUDIO_FAIL',String(e));audioEnabled=false}}
function routeGain(vol,t,dur,dest=null,attack=.003){const g=audioCtx.createGain();vol*=synthGain;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+dur);g.connect(dest||ciSynthMasterGain||audioCtx.destination);return g}
function tone(freq=220,dur=.06,vol=.018,type='sine',delay=0,endFreq=null,dest=null){if(masterMuted||ciAudioBackgrounded||document.hidden||!audioEnabled||!audioReady||!audioCtx)return;const t=audioCtx.currentTime+delay,o=audioCtx.createOscillator(),g=routeGain(vol,t,dur,dest);o.type=type;o.frequency.setValueAtTime(freq,t);if(endFreq)o.frequency.exponentialRampToValueAtTime(Math.max(20,endFreq),t+dur);o.connect(g);o.start(t);o.stop(t+dur+.03)}
function noiseBurst(dur=.045,vol=.009,cutoff=1100,delay=0,filterType='bandpass',q=1.2,dest=null){if(masterMuted||ciAudioBackgrounded||document.hidden||!audioReady||!audioCtx||!musicNoiseBuffer)return;const t=audioCtx.currentTime+delay,n=audioCtx.createBufferSource(),f=audioCtx.createBiquadFilter(),g=routeGain(vol,t,dur,dest);n.buffer=musicNoiseBuffer;f.type=filterType;f.frequency.value=cutoff;f.Q.value=q;n.connect(f);f.connect(g);n.start(t);n.stop(t+dur+.02)}
function uiTick(){noiseBurst(.018,.022,2350,0,'highpass',.7);noiseBurst(.010,.010,4200,.004,'bandpass',2.2)}
function uiClack(){noiseBurst(.038,.034,1450,0,'bandpass',1.4);noiseBurst(.025,.020,420,0,'lowpass',.8);tone(72,.038,.012,'triangle',.004,55)}
const studioKeySamples=[1,2,3,4,5,6,7,8,9].map(n=>new Audio(`assets/audio/studio-key-${n}.ogg`)),studioEnterSample=new Audio('assets/audio/studio-enter.ogg');[...studioKeySamples,studioEnterSample].forEach(a=>{a.preload='auto';a.playsInline=true});const ciOneShotAudio=[missionFailAudio,missionSuccessAudio,studioCorruptionAudio,...kineticInterceptAudio,interceptImpact,ewoAudio,...clearRadio,...studioKeySamples,studioEnterSample],ciTransientAudio=new Set();function ciPauseAudioForBackground(reason='background'){ciCombatAudioStop();ciThreatNoticeClear();ciCommendationSuspendArcadeClock();/* CI157 ENV006 // BACKGROUND CLEANUP */ciEnvironmentAudioSuspend();if(ciAudioBackgrounded)return;ciAudioBackgrounded=true;ciRadioStop(true);ciAudioContextWasRunning=!!audioCtx&&audioCtx.state==='running';ciMusicStopPlayback();[backgroundMusic,backgroundMusicB,...ciOneShotAudio,...ciTransientAudio].forEach(a=>{try{a.pause()}catch(_){}});ciMusicActive.volume=ciMusicTargetVolume();ciMusicStandby.volume=0;ciTransientAudio.clear();if(ciAudioContextWasRunning&&audioCtx)audioCtx.suspend().catch(()=>{});rec('AUDIO_BACKGROUND_PAUSE',reason)}function ciResumeAudioFromBackground(reason='foreground'){ciCommendationResetArcadeClock();if(document.hidden||!ciAudioBackgrounded)return;ciAudioBackgrounded=false;if(ciAudioContextWasRunning&&audioCtx?.state==='suspended')audioCtx.resume().then(()=>{if(ciAudioBackgrounded||document.hidden)return audioCtx.suspend()}).catch(()=>{});ciAudioContextWasRunning=false;ciMusicLifecycleRecover(reason)}document.addEventListener('visibilitychange',()=>{if(document.hidden)ciPauseAudioForBackground('visibility');else ciResumeAudioFromBackground('visibility')});window.addEventListener('pagehide',()=>ciPauseAudioForBackground('pagehide'));window.addEventListener('pageshow',()=>ciResumeAudioFromBackground('pageshow'));window.addEventListener('focus',()=>{if(!document.hidden)ciResumeAudioFromBackground('focus')});setInterval(()=>{if(!document.hidden&&!ciAudioBackgrounded&&ciMusicShouldPlay())ciMusicRecover('watchdog')},1800);/* CI157 PERF005 // STUDIO TRANSIENT AUDIO CLEANUP */
function studioTypeClack(index=0,kind='key'){
    if(masterMuted||ciAudioBackgrounded||document.hidden)return;

    const src=kind==='enter'
        ?studioEnterSample
        :studioKeySamples[Math.abs(index-1)%studioKeySamples.length];

    let a=null;

    const release=()=>{
        if(a)ciTransientAudio.delete(a);
    };

    const cancel=()=>{
        try{
            if(a)a.pause();
        }catch(_){}
        finally{
            release();
        }
    };

    try{
        a=src.cloneNode();

        a.volume=Math.max(
            0,
            Math.min(
                1,
                (kind==='enter'?.34:.28)*audioLevels.ui
            )
        );

        a.playbackRate=1;

        ciTransientAudio.add(a);

        a.addEventListener('ended',release,{once:true});
        a.addEventListener('error',cancel,{once:true});

        const p=a.play();

        if(p&&p.then){
            p.then(()=>{
                if(masterMuted||ciAudioBackgrounded||document.hidden){
                    cancel();
                }
            }).catch(cancel);
        }
    }catch(e){
        cancel();
        rec('STUDIO_KEY_FAIL',String(e));
    }
}
/* END CI157 PERF005 */
function studioKeyGlitch(lockup,index=0,strong=false){if(!lockup)return;const copy=lockup.querySelector('.studio-type-copy'),band=lockup.querySelector('.studio-glitch-band');if(!copy)return;const dir=index%2?-1:1;copy.style.transition='none';copy.style.opacity=strong?'.38':'.62';copy.style.transform=`translateX(${dir*(strong?8:3)}px) skewX(${dir*(strong?-2:-.7)}deg)`;copy.style.filter=strong?'contrast(1.8) brightness(1.35)':'contrast(1.35)';copy.style.textShadow=`${-dir*(strong?7:3)}px 0 rgba(74,91,58,.9),${dir*(strong?4:2)}px 0 rgba(242,241,237,.28)`;if(band){band.style.opacity=strong?'.9':'.5';band.style.top=`${28+(index*13)%48}%`;band.style.transform=`translateX(${dir*(strong?12:5)}px)`}setTimeout(()=>{copy.style.opacity='1';copy.style.transform='translateX(0) skewX(0)';copy.style.filter='none';copy.style.textShadow='none';if(band){band.style.opacity='0';band.style.transform='translateX(0)'}},strong?145:72)}
function studioPreTypeGlitch(el,lockup){
 if(!el||!lockup)return;
 const copy=lockup.querySelector('.studio-type-copy'),band=lockup.querySelector('.studio-glitch-band');
 el.classList.add('studio-pre-glitch');
 const mote=document.createElement('span');mote.className='studio-pre-binary';mote.textContent='01001001 01001110';el.appendChild(mote);
 setTimeout(()=>{if(copy){copy.style.transition='none';copy.style.transform='translateX(4px) skewX(-.8deg)';copy.style.textShadow='-3px 0 rgba(42,255,112,.65),2px 0 rgba(242,241,237,.22)'}if(band){band.style.opacity='.38';band.style.top='37%'}},65);
 setTimeout(()=>{if(copy){copy.style.transform='translateX(-2px)';copy.style.textShadow='2px 0 rgba(42,255,112,.38)'}if(band){band.style.opacity='.16';band.style.top='61%'}},165);
 setTimeout(()=>{el.classList.remove('studio-pre-glitch');if(copy){copy.style.transform='';copy.style.textShadow='';copy.style.filter='';copy.style.opacity=''}if(band){band.style.opacity='0';band.style.transform=''}mote.remove()},360);
}
function studioFinalGlitch(lockup){
 if(!lockup)return;
 const studioFailSafe=setTimeout(()=>{try{const r=document.querySelector('#studioReveal');document.body.classList.remove('studio-boot-pending');document.body.classList.add('studio-title-reveal');document.body.classList.remove('studio-title-glitch-in');if(r){r.classList.remove('show','exit','studio-corrupt-transition','studio-corrupt-terminal');r.style.opacity='';r.setAttribute('aria-hidden','true')}}catch(e){}},6200);try{playAsset(studioCorruptionAudio,.42,'sfx')}catch(e){}const reveal=document.querySelector('#studioReveal'),copy=lockup.querySelector('.studio-type-copy'),band=lockup.querySelector('.studio-glitch-band');if(!copy||!reveal)return;
 reveal.classList.add('studio-corrupt-transition');
 const bits=document.createElement('div');bits.className='studio-binary-corruption studio-binary-fullscreen';
 const easterEgg='01001001 01001110 01000001 01000011 01010100 01001001 01010110 01000101 00100000 01010011 01010100 01010101 01000100 01001001 01001111 01010011';
 const rows=[easterEgg,'10110100 00101101 11100010 01010101','00110111 11001010 01101001 10110010','01110011 00010110 10110100 00101101','11000101 01101001 00101110 10101010','00110100 11101001 01010110 00110111','10101010 00110011 11001100 01001001'];
 rows.forEach((txt,i)=>{const n=document.createElement('span');n.textContent=txt;n.className=i===0?'binary-easter-egg':'';n.style.left=(i===0?4:(3+((i*17)%82)))+'%';n.style.top=(i===0?48:(6+((i*13)%82)))+'%';n.style.animationDelay=(i*37)+'ms';bits.appendChild(n)});
 for(let i=0;i<8;i++){const v=document.createElement('i');v.className='cyber-green-column';v.textContent=(i%3===0?'01001001 01001110 01000001':'10100110 00110101 11001010');v.style.left=(5+i*13)+'%';v.style.animationDelay=(i*31)+'ms';bits.appendChild(v)}
 for(let i=0;i<10;i++){const t=document.createElement('b');t.className='binary-torn-bit';t.textContent=rows[(i+2)%rows.length].slice((i*7)%24,((i*7)%24)+24);t.style.left=(2+(i*19)%91)+'%';t.style.top=(7+(i*23)%86)+'%';t.style.animationDelay=(i*29)+'ms';bits.appendChild(t)}
 reveal.appendChild(bits);
 const frames=[[0,.92,-7,1.25],[320,.28,15,2.2],[690,.84,-18,1.6],[1080,.12,22,2.7],[1490,.76,-11,1.8],[1940,.06,19,3],[2410,.55,-24,2.3],[2920,.02,12,3.2],[3440,.38,-9,2.5],[3970,.08,18,3.1],[4300,0,0,0]];
 frames.forEach(([ms,op,x,c],i)=>setTimeout(()=>{reveal.style.opacity=String(Math.max(.02,op));copy.style.transition='none';copy.style.opacity=String(op);copy.style.transform=`translateX(${x}px) skewX(${x?x/5:0}deg)`;copy.style.filter=c?`contrast(${c}) brightness(1.35)`:'none';copy.style.textShadow=x?`${-x}px 0 rgba(147,72,255,.98),${x*.55}px 0 rgba(242,241,237,.55),${x*.28}px 0 rgba(74,91,58,.62)`:'none';if(band){band.style.opacity=x?'1':'0';band.style.top=`${12+(i*9)%74}%`;band.style.transform=`translateX(${-x}px) scaleX(${1+(i%3)*.15})`}},ms));
 setTimeout(()=>{reveal.classList.add('studio-corrupt-terminal')},3000);
 setTimeout(()=>{document.body.classList.remove('studio-boot-pending');document.body.classList.add('studio-title-reveal','studio-title-glitch-in');reveal.classList.add('exit');setTimeout(()=>document.body.classList.remove('studio-title-glitch-in'),950);},4050);
 setTimeout(()=>{reveal.classList.remove('show','exit','studio-corrupt-transition','studio-corrupt-terminal');reveal.style.opacity='';reveal.setAttribute('aria-hidden','true');bits.remove()},4700)
}
function cyberAttackSound(){if(!audioReady||masterMuted)return;const prev=synthGain;synthGain=audioLevels.sfx;noiseBurst(.28,.065,1850,0,'bandpass',5.2);noiseBurst(.18,.052,5600,.025,'highpass',1.1);tone(164,.30,.042,'sawtooth',0,43);tone(83,.34,.034,'square',.07,31);noiseBurst(.24,.042,390,.13,'lowpass',1.0);tone(46,.38,.028,'triangle',.12,29);synthGain=prev}
function cyberDisruptSound(){if(!audioReady||masterMuted)return;const prev=synthGain;synthGain=audioLevels.sfx;noiseBurst(.12,.026,3400,0,'bandpass',3.4);tone(155,.16,.022,'square',0,62);tone(82,.22,.018,'sawtooth',.08,42);synthGain=prev}
/* BEGIN CI158 SHARED COMBAT AUDIO */

const ciCombatAudioPools = {
    missile: Array.from({length:4},()=>new Audio('assets/audio/combat/missile-launch.ogg')),
    explosion: Array.from({length:4},()=>new Audio('assets/audio/combat/explosion.ogg')),
    playerGun: Array.from({length:8},()=>new Audio('assets/audio/combat/gunfire-single-long.ogg')),
    enemyGun: Array.from({length:8},()=>new Audio('assets/audio/combat/gunfire-single-long.ogg'))
};

const ciCombatPropulsion = new Audio(
    'assets/audio/combat/propulsion-loop.ogg'
);

const ciCombatAudioAssets = [
    ...ciCombatAudioPools.missile,
    ...ciCombatAudioPools.explosion,
    ...ciCombatAudioPools.playerGun,
    ...ciCombatAudioPools.enemyGun,
    ciCombatPropulsion
];

ciCombatAudioAssets.forEach(a=>{
    a.preload='auto';
    a.playsInline=true;
});

ciCombatPropulsion.loop=true;

let ciCombatPropulsionPending=false;
let ciCombatPropulsionGeneration=0;
let ciCombatPropulsionWanted=false;
let ciCombatPropulsionRetryAt=0;

function ciCombatAudioAllowed(){
    return audioReady &&
        !masterMuted &&
        !ciAudioBackgrounded &&
        !document.hidden;
}

function ciCombatPlay(kind,owner='PLAYER'){
    if(!ciCombatAudioAllowed())return false;
    if(kind==='CYBER'){sound('cyberAttack');return true;}

    const enemy=owner==='ENEMY';
    let pool=null;
    let volume=0;
    let rate=1;

    switch(kind){
        case 'MISSILES':
            pool=ciCombatAudioPools.missile;
            volume=enemy ? .44 : .76;
            rate=enemy ? .94 : 1;
            break;

        case 'GUNS':
            pool=enemy
                ? ciCombatAudioPools.enemyGun
                : ciCombatAudioPools.playerGun;
            volume=enemy ? .32 : .62;
            rate=enemy ? .96 : 1;
            break;

        case 'EXPLOSION':
            pool=ciCombatAudioPools.explosion;
            volume=enemy ? .60 : .80;
            break;

        default:
            return false;
    }

    const voice=pool.find(a=>a.paused||a.ended);

    if(!voice)return false;

    voice.playbackRate=rate;
    playAsset(voice,volume,'sfx');

    return true;
}

function ciCombatPropulsionStop(){
    ++ciCombatPropulsionGeneration;
    ciCombatPropulsionWanted=false;
    ciCombatPropulsionPending=false;
    ciCombatPropulsionRetryAt=0;

    try{
        ciCombatPropulsion.pause();
        ciCombatPropulsion.currentTime=0;
    }catch(_){}
}

function ciCombatPropulsionTick(active,thrust=0){
    if(!active||!ciCombatAudioAllowed()){
        if(ciCombatPropulsionWanted||
            !ciCombatPropulsion.paused||
            ciCombatPropulsionPending){
            ciCombatPropulsionStop();
        }
        return;
    }

    ciCombatPropulsionWanted=true;

    const power=Number.isFinite(thrust)
        ? Math.max(0,Math.min(1,thrust))
        : 0;

    const volume=.12+power*.20;

    ciCombatPropulsion._ciBaseVol=volume;
    ciCombatPropulsion._ciBus='sfx';

    ciCombatPropulsion.volume=Math.max(
        0,Math.min(1,volume*audioLevels.sfx)
    );

    ciCombatPropulsion.playbackRate=.88+power*.24;

    if(!ciCombatPropulsion.paused||
        ciCombatPropulsionPending||
        performance.now()<ciCombatPropulsionRetryAt)return;

    const generation=++ciCombatPropulsionGeneration;
    ciCombatPropulsionPending=true;

    try{
        const pending=ciCombatPropulsion.play();

        Promise.resolve(pending).then(()=>{
            if(generation!==ciCombatPropulsionGeneration){
                if(!ciCombatPropulsionWanted){
                    ciCombatPropulsion.pause();
                }
                return;
            }

            ciCombatPropulsionPending=false;

            if(!ciCombatPropulsionWanted||
                !ciCombatAudioAllowed()){
                ciCombatPropulsionStop();
            }
        }).catch(()=>{
            if(generation===ciCombatPropulsionGeneration){
                ciCombatPropulsionPending=false;
                ciCombatPropulsionRetryAt=performance.now()+1000;
            }
        });
    }catch(_){
        ciCombatPropulsionPending=false;
        ciCombatPropulsionRetryAt=performance.now()+1000;
    }
}

function ciCombatAudioStop(){
    ciCombatPropulsionStop();

    for(const a of ciCombatAudioAssets){
        if(a===ciCombatPropulsion)continue;

        try{
            a.pause();
            a.currentTime=0;
        }catch(_){}
    }
}

function ciCombatApplySettings(){
    if(masterMuted){
        ciCombatAudioStop();
    }

    ciCombatAudioAssets.forEach(a=>{
        if(a._ciBaseVol!=null){
            a.volume=Math.max(
                0,
                Math.min(
                    1,
                    a._ciBaseVol*audioLevels.sfx*(masterMuted?0:1)
                )
            );
        }
    });
}

/* END CI158 SHARED COMBAT AUDIO */

function interceptStrikeSound(){
    ciCombatPlay('MISSILES','PLAYER');
}
function sound(kind){if(!audioReady||masterMuted)return;const uiKinds=kind==='hover'||kind==='click';synthGain=uiKinds?audioLevels.ui:audioLevels.sfx;switch(kind){
 case'hover':uiTick();break;
 case'click':uiClack();break;
 case'acquire':noiseBurst(.026,.016,1500);tone(132,.04,.010,'square',.008,118);break;
 case'order':noiseBurst(.022,.013,1050);tone(105,.035,.009,'triangle',.006,92);break;
 case'contact':{let n=performance.now();if(n-lastContactTone<650)return;lastContactTone=n;noiseBurst(.020,.009,1900);tone(220,.025,.006,'square',.005,205);break;}
 case'classify':noiseBurst(.040,.015,1150);noiseBurst(.025,.008,1850,.032);break;
 case'correct':noiseBurst(.025,.012,900);tone(96,.045,.008,'triangle',.006,88);break;
 case'wrong':tone(92,.13,.026,'sawtooth',0,64);noiseBurst(.07,.014,360);break;
 case'warning':{let n=performance.now();if(n-lastWarningTone<1800)return;lastWarningTone=n;tone(92,.09,.022,'square');tone(92,.09,.022,'square',.15);break;}
 case'intel':noiseBurst(.050,.016,1650);noiseBurst(.035,.011,1100,.065);tone(118,.035,.007,'square',.105,108);break;
 case'fusion':tone(68,.18,.018,'sawtooth',0,96);noiseBurst(.08,.010,620,.10);break;
 case'level':tone(72,.14,.026,'square');noiseBurst(.07,.012,430,.06);tone(72,.12,.020,'square',.20);break;
 case'degraded':tone(64,.30,.034,'sawtooth',0,46);noiseBurst(.16,.016,290);break;
 case'explosion':interceptStrikeSound();break;
 case'cyberAttack':cyberAttackSound();break;
 case'cyberDisrupt':cyberDisruptSound();break;
 case'clear':{noiseBurst(.035,.012,1800);setTimeout(()=>playAsset(clearRadio[Math.floor(Math.random()*clearRadio.length)],.9,'sfx'),45);break;}
 case'ewo':playAsset(ewoAudio,.88,'sfx');break;
 case'fail':tone(58,.48,.036,'sawtooth',0,36);tone(43,.62,.028,'sine',.18,32);noiseBurst(.24,.014,240,.06);break;
 }}
/* CI163 COMMAND ORIENTATION // Native audio adapter (preview-only).
   Lives within the existing game runtime closure. No new audio assets, playback
   system, campaign hooks or setting changes. All actions use existing audio APIs. */
window.CICommandOrientationAudio=(()=>{
 const allowed=new Set(['acquire','order','classify','clear','wrong','explosion','intel','fusion','ewo','correct']);
 const cues=new Set();
 let session=false;
 const visible=()=>{const panel=document.getElementById('tutorialBriefing');return !!(panel&&!panel.classList.contains('hidden')&&document.getElementById('ciOri'));};
 return Object.freeze({
  bindButtons(){if(document.getElementById('ciOri'))installMenuButtonAudio();},
  start(){
   if(!visible())return false;
   session=true;cues.clear();
   ciSelectMusicContext('training');musicSetMode('mission');
   return true;
  },
  play(kind){
   if(!session||!visible()||!allowed.has(kind))return false;
   sound(kind);cues.add(kind);return true;
  },
  finish(){session=false;},
  back(){
   if(!session)return false;
   session=false;ciSelectMusicContext('title');musicSetMode('menu');return true;
  },
  state(){
   return {session,context:ciMusicContext,mode:musicMode,musicEnabled:ciMusicShouldPlay(),playing:!ciMusicActive.paused&&!ciMusicActive.ended,trackInContext:!ciMusicContextNeedsTrack(),audioReady,masterMuted,cues:[...cues]};
  }
 });
})();
function musicSetMode(mode){
 musicMode=mode;
 if(!ciMusicShouldPlay()){
  ciMusicStopPlayback();
  return;
 }
 ensureMusicGain();
 applyMusicLevel();
 ciMusicRecover('mode-'+mode);
}

function ciPrimeBootAudio(){
 musicMode='menu';
 applyMusicLevel();
 ciMusicRecover('boot',true);
}
function installMenuButtonAudio(){document.querySelectorAll('button').forEach(btn=>{if(btn.dataset.audioUi)return;btn.dataset.audioUi='1';btn.addEventListener('mouseenter',()=>{if(btn.disabled||!audioReady)return;const n=performance.now();if(n-lastHoverTone<45)return;lastHoverTone=n;sound('hover')});btn.addEventListener('pointerdown',()=>{audioUnlock();if(!btn.disabled){setTimeout(()=>sound('click'),0)}},{capture:true})})}
installMenuButtonAudio();
document.addEventListener('pointerdown',audioUnlock,{capture:true});document.addEventListener('touchstart',audioUnlock,{capture:true,passive:true});document.addEventListener('keydown',audioUnlock,{capture:true});function point(e){let p=$('#map').createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform($('#map').getScreenCTM().inverse())}function valid(p){return p&&Number.isFinite(p.x)&&Number.isFinite(p.y)}function stopCollect(){if(ct)clearTimeout(ct);if(ci)clearInterval(ci);ct=ci=null;if(col)col.collecting=false;col=null;pct=0}function acquire(){if(verdantTrafficSel){verdantTrafficSel=null;updateSpotReport(null,false)}if(mirageSiteSel||mirageTrafficSel){mirageSiteSel=null;mirageTrafficSel=null;updateSpotReport(null,false)}C.isr++;tutorialAdvance('acquire');rec('ISR_CLICK',`mode=${A.mode} pos=${A.x.toFixed(1)},${A.y.toFixed(1)}`);stopCollect();sel=null;A.controlSelected=true;stallLogged=false;log('ISR CONTROL // ACQUIRED');sound('acquire');ui(true)}
/* Controller flight integration - v0.11.6.164 */

let ciControllerFlightArmed = false;

function ciControllerFlightBounds() {
    return campaignMission === 'RETRO'
        ? { minX:125, maxX:775, minY:125, maxY:525 }
        : { minX:55, maxX:845, minY:45, maxY:605 };
}

function ciControllerFlightClamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
}

function ciControllerAutoLoiter(now) {
    const b = ciControllerFlightBounds();
    const rx = 57;
    const ry = 32;

    const rad = A.heading * Math.PI / 180;
    const dir = A.loiterDir || 1;

    const angle = Math.atan2(
        -Math.sin(rad) / rx * dir,
        -Math.cos(rad) / ry * dir
    );

    const center = {
        x: ciControllerFlightClamp(
            A.x - Math.cos(angle) * rx,
            b.minX + rx,
            b.maxX - rx
        ),
        y: ciControllerFlightClamp(
            A.y - Math.sin(angle) * ry,
            b.minY + ry,
            b.maxY - ry
        )
    };

    A.dest = null;
    A.loiterCenter = center;
    A.loiterDir = dir;

    A.approachAngle = Math.atan2(
        (A.y - center.y) / ry,
        (A.x - center.x) / rx
    );

    A.loiterAngle = A.approachAngle;
    A.mode = 'LOITER_APPROACH';
    A.lastMove = now;
    stallLogged = false;

    rec('CONTROLLER_AUTO_LOITER',
        `center=${center.x.toFixed(1)},${center.y.toFixed(1)}`);

    ciRadioEvent('isrOrbitEntry');
}


/* Controller targeting cursor */

const ciControllerCursor = {
    x: 450,
    y: 325,
    visible: false,
    speed: 320,
    element: null
};

function ciControllerCursorRender() {
    const c = ciControllerCursor;

    if (!c.element && c.visible) {
        const map = document.getElementById('map');
        if (!map) return;

        const g = document.createElementNS(
            'http://www.w3.org/2000/svg', 'g'
        );

        g.setAttribute('id', 'ciControllerCursor');
        g.setAttribute('pointer-events', 'none');
        g.setAttribute('aria-hidden', 'true');

        g.innerHTML = `
            <g fill="none" stroke="#101719"
               stroke-width="5" stroke-linecap="round">
                <circle r="15"/>
                <path d="M-25 0H-11 M11 0H25
                         M0 -25V-11 M0 11V25"/>
            </g>
            <g fill="none" stroke="#ffffff"
               stroke-width="1.7" stroke-linecap="round">
                <circle r="15"/>
                <path d="M-25 0H-11 M11 0H25
                         M0 -25V-11 M0 11V25"/>
            </g>
            <circle r="2" fill="#ffffff"/>
        `;

        map.appendChild(g);
        c.element = g;
    }

    if (!c.element) return;

    c.element.setAttribute(
        'visibility',
        c.visible ? 'visible' : 'hidden'
    );

    if (c.visible) {
        c.element.setAttribute(
            'transform',
            `translate(${c.x} ${c.y})`
        );
    }
}

function ciControllerCursorHide() {
    ciControllerCursor.visible = false;
    ciControllerCursorRender();
}

function ciControllerCursorTick(input, dt) {
    const c = ciControllerCursor;

    if (!input || !input.connected || !input.profile ||
        !running || window.CP_MENU ||
        window.CP_PAUSED || document.hidden) {

        ciControllerCursorHide();
        return;
    }

    const x = input.right.x;
    const y = input.right.y;
    const moving = Math.hypot(x,y) > 0;
    const recenter = Boolean(input.pressed.R3);

    if (!c.visible && !moving && !recenter) return;

    if (!c.visible || recenter) {
        c.x = A.x;
        c.y = A.y;
        c.visible = true;
    }

    if (moving && !recenter) {
        c.x += x * c.speed * dt;
        c.y += y * c.speed * dt;
    }

    c.x = Math.max(25, Math.min(875, c.x));
    c.y = Math.max(25, Math.min(625, c.y));

    ciControllerCursorRender();
}


/* Controller core gameplay actions */

function ciControllerSelectableTracks() {
    return T.filter(t =>
        !t.done &&
        Number.isFinite(t.x) &&
        Number.isFinite(t.y) &&
        t.el &&
        t.el.getAttribute('visibility') !== 'hidden'
    );
}

function ciControllerSelectTrack(t) {
    if (!running || !t || t.done) return false;

    verdantTrafficSel = null;
    mirageSiteSel = null;
    mirageTrafficSel = null;

    updateSpotReport(null, false);

    A.controlSelected = false;
    sel = t;

    C.track++;

    rec('CONTROLLER_TRACK_SELECT',
        `${t.id} mode=${A.mode}`);

    ui(true);

    return true;
}

function ciControllerSelectUnderCursor() {
    const c = ciControllerCursor;

    if (!c.visible) return false;

    const nearest = ciControllerSelectableTracks()
        .map(t => ({
            t,
            d: Math.hypot(t.x-c.x,t.y-c.y)
        }))
        .filter(o => o.d <= 34)
        .sort((a,b) => a.d-b.d)[0];

    if (!nearest) return false;

    return ciControllerSelectTrack(nearest.t);
}

function ciControllerCycleTrack(direction) {
    const tracks = ciControllerSelectableTracks();

    if (!tracks.length) return false;

    const current = tracks.indexOf(sel);

    const index = current < 0
        ? (direction > 0 ? 0 : tracks.length-1)
        : (current+direction+tracks.length)%tracks.length;

    const target = tracks[index];

    if (!ciControllerSelectTrack(target)) return false;

    ciControllerCursor.x = Math.max(
        25, Math.min(875,target.x)
    );

    ciControllerCursor.y = Math.max(
        25, Math.min(625,target.y)
    );

    ciControllerCursor.visible = true;
    ciControllerCursorRender();

    return true;
}

function ciControllerDeselectTrack() {
    sel = null;
    verdantTrafficSel = null;
    mirageSiteSel = null;
    mirageTrafficSel = null;
    A.controlSelected = false;

    updateSpotReport(null,false);

    rec('CONTROLLER_DESELECT','selection cleared');

    ui(true);
}


/* Controller passive sensor deployment */

function ciControllerPassiveCancel() {
    if (!passiveDeployMode) return false;

    passiveDeployMode = false;

    rec('FLIGHT_ISOLATION',
        `PASSIVE_DEPLOY OFF // flight=${A.mode}`);

    ui(true);

    return true;
}

function ciControllerPassiveActions(p) {
    // Preserve other support targeting contexts.
    if (ewoTargetMode || supplyRepairMode) return false;

    if (passiveDeployMode) {
        if (p.B || p.UP) {
            ciControllerPassiveCancel();
            return true;
        }

        if (p.A) {
            const c = ciControllerCursor;

            if (c.visible &&
                Number.isFinite(c.x) &&
                Number.isFinite(c.y)) {

                passivePlace({x:c.x,y:c.y});
            }

            return true;
        }

        // Suppress ordinary track actions while
        // selecting a passive deployment point.
        return true;
    }

    if (!p.UP) return false;

    const button = document.getElementById(
        'passiveDeploy'
    );

    // Honor existing HUD and tutorial restrictions.
    if (!button || button.disabled ||
        !passiveEnabled() || !running) return true;

    if (campaignMission === 'TUTORIAL' &&
        tutorialStep !== 6 &&
        tutorialStep !== 7) return true;

    passiveToggleDeploy();

    if (passiveDeployMode) {
        const c = ciControllerCursor;

        if (!c.visible) {
            c.x = Math.max(55,Math.min(845,A.x));
            c.y = Math.max(55,Math.min(590,A.y));
            c.visible = true;
        }

        ciControllerCursorRender();
    }

    return true;
}


/* Controller EWO and supply support integration */

function ciControllerSupportCursor() {
    const c = ciControllerCursor;

    if (!c.visible || !valid(c)) {
        c.x = Math.max(25, Math.min(875,A.x));
        c.y = Math.max(25, Math.min(625,A.y));
        c.visible = true;
    }

    ciControllerCursorRender();
}

function ciControllerSupportPoint() {
    const c = ciControllerCursor;

    if (!c.visible || !valid(c)) return null;

    return {
        x:Math.max(25,Math.min(875,c.x)),
        y:Math.max(25,Math.min(625,c.y))
    };
}

function ciControllerEwoCancel() {
    if (!ewoTargetMode) return false;

    ewoTargetMode = false;

    rec('FLIGHT_ISOLATION',
        `EWO_TARGET OFF // flight=${A.mode}`);

    cpNotice(
        'EWO SUPPORT',
        'TARGETING CANCELLED',
        'intel'
    );

    ui(true);
    return true;
}

function ciControllerSupplyCancel() {
    if (!supplyRepairMode) return false;

    supplyRepairMode = false;

    B.forEach(b =>
        b.el?.classList.remove('blue-repairable')
    );

    cpNotice(
        'SUPPLY PACKAGE',
        'RECONSTITUTION TARGETING CANCELLED',
        'intel'
    );

    ui(true);
    return true;
}

function ciControllerSupportActions(p) {
    // Existing support contexts take precedence
    // over ordinary track interactions.

    if (supplyRepairMode) {
        if (p.B || p.DOWN) {
            ciControllerSupplyCancel();
            return true;
        }

        if (p.A) {
            const point = ciControllerSupportPoint();

            if (point) supplyTargetFromPoint(point);
        }

        return true;
    }

    if (ewoTargetMode) {
        if (p.B || p.LEFT) {
            ciControllerEwoCancel();
            return true;
        }

        if (p.A) {
            const point = ciControllerSupportPoint();

            if (point &&
                passiveEnabled() &&
                T.some(t =>
                    !t.done && t.type === 'UNKNOWN'
                )) {

                ewoFire(point);
            }
        }

        return true;
    }

    // Do not interrupt validated passive placement.
    if (passiveDeployMode) return false;

    if (p.LEFT) {
        const button = document.getElementById(
            'ewoSweep'
        );

        if (!button || button.disabled ||
            !passiveEnabled() ||
            !running) return true;

        if (campaignMission === 'TUTORIAL' &&
            tutorialStep !== 8) return true;

        ewoSweep();

        if (ewoTargetMode) {
            ciControllerSupportCursor();
        }

        return true;
    }

    if (p.DOWN) {
        const button = document.getElementById(
            'supplyUse'
        );

        if (!button || button.disabled ||
            !passiveEnabled() ||
            !running) return true;

        if (campaignMission === 'TUTORIAL' &&
            tutorialStep < 9) return true;

        supplyActivate();

        if (supplyRepairMode) {
            ciControllerSupportCursor();
        }

        return true;
    }

    return false;
}

/* Controller contextual gameplay integration */

let ciControllerManualEnabled = true;
let ciControllerIntelIndex = -1;
let ciControllerPauseFrame = null;

function ciControllerVisible(id) {
    const el = document.getElementById(id);
    return !!(
        el &&
        !el.hidden &&
        !el.classList.contains('hidden') &&
        el.getClientRects().length
    );
}

function ciControllerButtonAvailable(id) {
    const el = document.getElementById(id);
    return ciControllerVisible(id) && !el.disabled;
}

function ciControllerClearIntelFocus() {
    ['intelMitigate','intelExploit','intelSupply']
        .forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.style.removeProperty('outline');
                el.style.removeProperty('outline-offset');
            }
        });

    ciControllerIntelIndex = -1;
}

function ciControllerIntelActions(p) {
    if (!intelDropActive ||
        !ciControllerVisible('intelDrop')) {
        if (ciControllerIntelIndex !== -1) {
            ciControllerClearIntelFocus();
        }
        return false;
    }

    const options = [
        {id:'intelMitigate',kind:'MITIGATE'},
        {id:'intelExploit',kind:'EXPLOIT'},
        {id:'intelSupply',kind:'SUPPLY'}
    ].filter(o =>
        ciControllerButtonAvailable(o.id) &&
        !(campaignMission === 'TUTORIAL' &&
          tutorialIntelSeen.has(o.kind))
    );

    if (!options.length) return false;

    if (ciControllerIntelIndex >= options.length) {
        ciControllerClearIntelFocus();
    }

    if (p.B && ciControllerIntelIndex >= 0) {
        ciControllerClearIntelFocus();
        return true;
    }

    if (p.Y ||
        (ciControllerIntelIndex >= 0 &&
         (p.L1 || p.R1 || p.LEFT || p.RIGHT))) {

        const direction = p.L1 || p.LEFT ? -1 : 1;
        const previous = ciControllerIntelIndex;

        ciControllerClearIntelFocus();

        ciControllerIntelIndex = previous < 0
            ? (direction > 0 ? 0 : options.length-1)
            : (previous+direction+options.length)
                % options.length;

        const el = document.getElementById(
            options[ciControllerIntelIndex].id
        );

        el.style.outline = '3px solid #ffffff';
        el.style.outlineOffset = '-3px';

        return true;
    }

    if (ciControllerIntelIndex >= 0) {
        if (p.A) {
            const option = options[ciControllerIntelIndex];
            ciControllerClearIntelFocus();

            if (option &&
                intelDropActive &&
                ciControllerButtonAvailable(option.id)) {
                cpIntelDropChoose(option.kind);
            }
        }

        return true;
    }

    return false;
}

function ciControllerMirageAssessmentActions(input) {
    const root = document.getElementById('mirageAssessmentOverlay');
    const menu = window.CIControllerMenu;

    if (!ciControllerVisible('mirageAssessmentOverlay')) {
        if (menu?.root === root) menu.leave();
        return false;
    }

    if (!menu || !input?.connected) return true;

    const p = input.pressed || {};

    if (p.B) {
        menu.leave();
        mirageCloseAssessment();
        return true;
    }

    menu.enter(root);

    if (p.A && menu.available(menu.selected)) {
        switch (menu.selected.id) {
            case 'assessRoutine':
                mirageSelectJudgment('ROUTINE');
                break;
            case 'assessElevated':
                mirageSelectJudgment('ELEVATED');
                break;
            case 'assessWarning':
                mirageSelectJudgment('WARNING');
                break;
            case 'mirageSubmitJudgment':
                menu.leave();
                mirageConfirmAssessment();
                break;
            case 'mirageReturnToMap':
                menu.leave();
                mirageCloseAssessment();
                break;
        }

        return true;
    }

    menu.navigationTick(input, performance.now());

    const scroll = root.querySelector('.mirage-report-scroll');
    const y = Number(input.right?.y) || 0;

    if (scroll && Math.abs(y) > .15) {
        scroll.scrollTop += y * 8;
    }

    return true;
}

function ciControllerSpecialTargets() {
    let targets = [];

    if (/^03-0[1-5]$/.test(campaignMission||'')) {
        targets = verdantTraffic.map(o => ({
            kind:'VERDANT',
            object:o
        }));
    } else if (/^04-0[1-5]$/.test(campaignMission||'')) {
        targets = [
            ...mirageSites.map(o => ({
                kind:'MIRAGE_SITE',
                object:o
            })),
            ...mirageTraffic.map(o => ({
                kind:'MIRAGE_TRAFFIC',
                object:o
            }))
        ];
    }

    return targets.filter(t =>
        valid(t.object) &&
        t.object.el &&
        t.object.el.getAttribute('visibility')
            !== 'hidden' &&
        t.object.el.getClientRects().length
    );
}

function ciControllerSelectSpecial(target) {
    if (!running || !target) return false;

    sel = null;
    verdantTrafficSel = null;
    mirageSiteSel = null;
    mirageTrafficSel = null;
    A.controlSelected = false;

    if (target.kind === 'VERDANT') {
        verdantTrafficSel = target.object;
        verdantTrafficSpot();
    } else if (target.kind === 'MIRAGE_SITE') {
        mirageSiteSel = target.object;
        mirageSpot();
    } else if (target.kind === 'MIRAGE_TRAFFIC') {
        mirageTrafficSel = target.object;
        mirageSpot();
    } else {
        return false;
    }

    rec('CONTROLLER_SPECIAL_SELECT',
        `${target.kind} ${target.object.id}`);

    ui(true);
    return true;
}

function ciControllerSpecialActions(p) {
    const targets = ciControllerSpecialTargets();

    if (!targets.length) return false;

    if (p.L1 || p.R1) {
        const current =
            verdantTrafficSel ||
            mirageSiteSel ||
            mirageTrafficSel;

        const index = targets.findIndex(
            t => t.object === current
        );

        const direction = p.L1 ? -1 : 1;

        const next = index < 0
            ? (direction > 0 ? 0 : targets.length-1)
            : (index+direction+targets.length)
                % targets.length;

        const target = targets[next];

        if (ciControllerSelectSpecial(target)) {
            ciControllerCursor.x = Math.max(
                25,Math.min(875,target.object.x)
            );
            ciControllerCursor.y = Math.max(
                25,Math.min(625,target.object.y)
            );
            ciControllerCursor.visible = true;
            ciControllerCursorRender();
        }

        return true;
    }

    if (p.A && ciControllerCursor.visible) {
        const c = ciControllerCursor;

        const nearest = targets.map(t => ({
            target:t,
            distance:Math.hypot(
                t.object.x-c.x,
                t.object.y-c.y
            )
        }))
        .filter(t => t.distance <= 34)
        .sort((a,b) => a.distance-b.distance)[0];

        if (nearest) {
            return ciControllerSelectSpecial(
                nearest.target
            );
        }
    }

    return false;
}

function ciControllerMissionInformation() {
    const ids = [
        'phase',
        'objectiveTitle',
        'objectiveSecondaryChip',
        'objectiveThirdChip',
        'objectiveOEChip'
    ];

    const details = ids
        .filter(ciControllerVisible)
        .map(id =>
            document.getElementById(id)
                .textContent.trim()
        )
        .filter(Boolean);

    cpNotice(
        'MISSION OBJECTIVES',
        details.join(' // ') ||
            'REVIEW CURRENT OBJECTIVE TRACKER',
        'intel'
    );
}

function ciControllerPauseStop() {
    if (ciControllerPauseFrame !== null) {
        cancelAnimationFrame(ciControllerPauseFrame);
        ciControllerPauseFrame = null;
    }
}

function ciControllerPauseSchedule() {
    ciControllerMenuSchedule();
}

function ciControllerContextActions(p) {
    if (ciControllerMirageAssessmentActions(p)) {
        return true;
    }

    if (ciControllerIntelActions(p)) return true;

    if (p.L3) {
        ciControllerManualEnabled =
            !ciControllerManualEnabled;

        ciControllerFlightArmed = false;

        if (!ciControllerManualEnabled &&
            A.mode === 'MANUAL') {
            ciControllerAutoLoiter(performance.now());
        }

        cpNotice(
            'ISR FLIGHT CONTROL',
            ciControllerManualEnabled
                ? 'MANUAL CONTROL ENABLED'
                : 'AUTONOMOUS CONTROL ENABLED',
            'intel'
        );

        ui(true);
        return true;
    }

    if (p.SELECT) {
        ciControllerMissionInformation();
        return true;
    }

    if (p.RIGHT &&
        ciControllerButtonAvailable(
            'tempestPriority'
        )) {
        cpTempestPrioritize();
        return true;
    }

    if ((p.Y || p.RIGHT) &&
        ciControllerButtonAvailable(
            'mirageReopenAssessment'
        )) {
        mirageShowAssessment();
        return true;
    }

    if (campaignMission === 'TUTORIAL') {
        if (p.A && tutorialStep === 1) {
            acquire();
            return true;
        }

        if ((p.A || p.Y) &&
            tutorialStep >= 11 &&
            ciControllerButtonAvailable(
                'tutorialNext'
            )) {
            tutorialSupportNext();
            return true;
        }
    }

    if (p.A &&
        !ciControllerManualEnabled &&
        A.controlSelected &&
        ciControllerCursor.visible) {

        const point = ciControllerSupportPoint();

        if (point) {
            order(point);
            ui(true);
        }

        return true;
    }

    if (p.Y &&
        !ciControllerManualEnabled) {
        if (A.controlSelected) {
            A.controlSelected = false;
            ui(true);
        } else {
            acquire();
            ciControllerSupportCursor();
        }
        return true;
    }

    return ciControllerSpecialActions(p);
}

function ciControllerGameplayActions(input) {
    if (!input || !input.connected || !input.profile ||
        !running || window.CP_MENU ||
        window.CP_PAUSED || document.hidden ||
        !document.hasFocus()) return;

    const p = input.pressed;

    if (!p) return;

    if (p.START) {
        cpSetPause(true);
        return;
    }

    if (ciControllerMirageAssessmentActions(input)) return;
    if (ciControllerIntelActions(p)) return;

    // Active support contexts own confirmation
    // and cancellation before ordinary actions.
    if (ciControllerSupportActions(p)) return;

    if (ciControllerPassiveActions(p)) return;

    if (ewoTargetMode || supplyRepairMode) return;

    if (ciControllerContextActions(p)) return;

    // Process only one discrete action per frame.
    if (p.B) {
        ciControllerDeselectTrack();
        return;
    }

    if (p.A) {
        ciControllerSelectUnderCursor();
        return;
    }

    if (p.L1) {
        ciControllerCycleTrack(-1);
        return;
    }

    if (p.R1) {
        ciControllerCycleTrack(1);
        return;
    }

    if (p.X) {
        collect();
        return;
    }

    if (p.L2 && sel && !sel.done &&
        sel.type !== 'UNKNOWN' &&
        !mirageSiteSel && !mirageTrafficSel &&
        !verdantTrafficSel) {

        decide('CLEAR');
        return;
    }

    if (p.R2 && sel && !sel.done &&
        sel.type !== 'UNKNOWN' &&
        !mirageSiteSel && !mirageTrafficSel &&
        !verdantTrafficSel) {

        decide('INTERCEPT');
    }
}

function ciControllerFlightTick(now, dt) {
    if(ciNarrativeModalActive() ||
       ciNarrativeControllerOwned){
        ciControllerFlightArmed=false;
        ciControllerCursorHide();
        return;
    }
    const ci = window.CIController;

    if (!running || window.CP_MENU ||
        window.CP_PAUSED || document.hidden ||
        !document.hasFocus() || !ci) {

        ciControllerFlightArmed = false;
        if (ci) ci.reset();
        ciControllerCursorHide();
        return;
    }

    const input = ci.poll();
    ciControllerCursorTick(input, dt);
    ciControllerGameplayActions(input);

    if (!running ||
        window.CP_MENU ||
        window.CP_PAUSED) return;

    if (ciControllerVisible('mirageAssessmentOverlay') ||
        ciControllerIntelIndex >= 0) {

        ciControllerFlightArmed = false;

        if (A.mode === 'MANUAL') {
            ciControllerAutoLoiter(now);
        }

        return;
    }

    if (!ciControllerManualEnabled) return;

    if (!input.connected || !input.profile) {
        ciControllerFlightArmed = false;

        if (A.mode === 'MANUAL') {
            ciControllerAutoLoiter(now);
        }

        return;
    }

    const x = input.left.x;
    const y = input.left.y;
    const magnitude = Math.hypot(x, y);

    if (magnitude === 0) {
        ciControllerFlightArmed = true;

        if (A.mode === 'MANUAL') {
            ciControllerAutoLoiter(now);
        }

        return;
    }

    if (!ciControllerFlightArmed) return;

    if (A.mode !== 'MANUAL') {
        A.mode = 'MANUAL';
        A.dest = null;
        A.loiterCenter = null;
        A.exitTurnCommitted = false;
        A.exitTurnDir = 0;
        A.controlSelected = false;

        rec('CONTROLLER_MANUAL_FLIGHT', 'engaged');

        if (campaignMission === 'TUTORIAL' &&
            tutorialStep === 1) {
            tutorialAdvance('acquire');
        }

        if (campaignMission === 'TUTORIAL' &&
            tutorialStep === 2) {
            tutorialAdvance('order');
        }
    }

    const b = ciControllerFlightBounds();
    const step = cpEffectiveISRSpeed() * dt;

    const nx = ciControllerFlightClamp(
        A.x + x * step,
        Math.min(b.minX, A.x),
        Math.max(b.maxX, A.x)
    );

    const ny = ciControllerFlightClamp(
        A.y + y * step,
        Math.min(b.minY, A.y),
        Math.max(b.maxY, A.y)
    );

    if (Math.hypot(nx - A.x, ny - A.y) > 0.0001) {
        A.heading = H(nx - A.x, ny - A.y);
        A.x = nx;
        A.y = ny;
        A.lastMove = now;
        stallLogged = false;
    }
}

function cpHeadingDelta(from,to){return((to-from+540)%360)-180}function order(p){ciControllerFlightArmed=false;C.orders++;tutorialAdvance('order');rec('ORDER',valid(p)?`to=${p.x.toFixed(1)},${p.y.toFixed(1)}`:'INVALID');if(!valid(p)){A.controlSelected=false;return}A.dest=campaignMission==='RETRO'?{x:Math.max(125,Math.min(775,p.x)),y:Math.max(125,Math.min(525,p.y))}:{x:Math.max(55,Math.min(845,p.x)),y:Math.max(45,Math.min(605,p.y))};A.controlSelected=false;const wasLoiter=A.mode==='LOITER'&&valid(A.loiterCenter);if(wasLoiter){const targetHeading=H(A.dest.x-A.x,A.dest.y-A.y),exitDelta=cpHeadingDelta(A.heading,targetHeading);A.mode='LOITER_EXIT';A.exitStarted=performance.now();A.exitUntil=A.exitStarted+4000;A.exitTurnCommitted=Math.abs(exitDelta)>=120;A.exitTurnDir=A.exitTurnCommitted?(Math.abs(exitDelta)>=179?(A.loiterDir||1):(exitDelta>=0?1:-1)):0;rec('LOITER_EXIT',`heading=${A.heading.toFixed(1)} target=${targetHeading.toFixed(1)} delta=${exitDelta.toFixed(1)}${A.exitTurnCommitted?' committed='+(A.exitTurnDir>0?'RIGHT':'LEFT'):''}`)}else{A.loiterCenter=null;A.heading=H(A.dest.x-A.x,A.dest.y-A.y);A.mode='ENROUTE'}A.lastMove=performance.now();stallLogged=false;log('ISR ORDER // DESTINATION SET');sound('order');ciRadioEvent('movement')}function makeBlue(id,x,y){let b={id,x,y,exposure:0,degraded:false},g=document.createElementNS(NS,'g');{const k=activeOA==='VERDANT'?cpVerdantSymbolAspect():1;g.setAttribute('transform',`translate(${x} ${y}) scale(${k} 1)`);}g.innerHTML=`<circle r="24" fill="#0d1418" stroke="#4da3ff" stroke-width="2"/><path d="M-10 -10H10V10H-10ZM-5 -5H5V5H-5Z" fill="none" stroke="#4da3ff" stroke-width="2"/><text x="31" y="4" font-size="11" fill="#4da3ff">${id}</text><g class="blue-health" transform="translate(-25 31)"><rect class="blue-health-bg" x="0" y="0" width="50" height="5" rx="1"/><rect class="blue-health-fill" x="0" y="0" width="50" height="5" rx="1"/><text class="blue-health-text" x="25" y="15" text-anchor="middle">100%</text></g>`;$('#blueSites').append(g);b.el=g;b.circle=g.querySelector('circle');b.icon=g.querySelector('path');b.label=g.querySelector(':scope > text');b.healthFill=g.querySelector('.blue-health-fill');b.healthText=g.querySelector('.blue-health-text');g.style.pointerEvents='all';g.addEventListener('pointerdown',e=>{if(!supplyRepairMode||!b.degraded)return;e.preventDefault();e.stopPropagation();reconstituteSite(b)});B.push(b)}function initBlue(){$('#blueSites').textContent='';B=[];
const sites=campaignMission==='RETRO'?[{id:'BLU-BASE',x:705,y:485},{id:'BLU-C2',x:600,y:170},{id:'BLU-LOG',x:300,y:310}]:((activeOA==='VERDANT'&&/^03-/.test(campaignMission||''))||(activeOA==='MIRAGE'&&/^04-/.test(campaignMission||'')))?[]:activeOA==='VANTAGE'&&window.CP_VANTAGE_MAP?window.CP_VANTAGE_MAP.blufor:[{id:'BLU-FOB',x:705,y:485},{id:'BLU-C2',x:600,y:170},{id:'BLU-LOG',x:300,y:310},{id:'BLU-AIR',x:775,y:285},{id:'BLU-AOB',x:425,y:205}];
sites.forEach(s=>makeBlue(s.id,s.x,s.y));B.forEach(b=>{b.exposure=0;b.degraded=false;cpRenderBlueSite(b)})}
function cpNotice(title,detail,kind='intel'){
 const stack=$('#notificationStack');if(!stack)return;
 const n=document.createElement('div');n.className='op-notice '+kind;
 n.innerHTML='<b>'+title+'</b><span>'+detail+'</span>';stack.appendChild(n);
 while(stack.children.length>4)stack.firstElementChild.remove();
 setTimeout(()=>{n.classList.add('leaving');setTimeout(()=>n.remove(),350)},2600);
}
// v0.8.0 shared mission capability layer. Campaign systems query capabilities rather than hard-coding campaign numbers throughout the runtime.
function isCampaignMission(){return /^0[1234]-\d{2}$/.test(campaignMission||'')||/^05-0[1-5]$/.test(campaignMission||'')||/^06-0[1-5]$/.test(campaignMission||'')}
function isCampaign02(){return /^02-/.test(campaignMission||'')}
function campaignStage(){let m=String(campaignMission||'').match(/^\d{2}-(\d{2})$/);return m?Number(m[1]):0}
function usesObjectiveTracker(){return isCampaignMission()||campaignMission==='ARCADE'||campaignMission==='RETRO'}
function usesThreatEnvironment(){return campaignMission==='ARCADE'||campaignMission==='01-04'||campaignMission==='01-05'||(isCampaign02()&&campaignStage()>=4)}
function usesPassiveISR(){return campaignMission==='TUTORIAL'||usesThreatEnvironment()}
function usesIntelDrops(){return campaignMission==='TUTORIAL'||usesThreatEnvironment()}
function usesNetworkAnalysis(){return isCampaign02()&&campaignStage()>=3}
const PASSIVE_MAX=9,PASSIVE_RADIUS=92,PASSIVE_COSTS=[30,35,40,45,50,60,70,80,90],NAI_LINK_MAX=360,NAI_MIN_AREA=1800,NAI_COLLECT_MS=1000,EWO_COST=75;
function passiveEnabled(){return usesPassiveISR()}
function passiveCost(){return PASSIVE_COSTS[Math.min(passiveNodes.length,PASSIVE_COSTS.length-1)]}
function passiveCovered(t){return passiveEnabled()&&passiveNodes.some(n=>cpMapRadialDistance(n,t)<=PASSIVE_RADIUS)}
function triArea(a,b,c){return Math.abs((a.x*(b.y-c.y)+b.x*(c.y-a.y)+c.x*(a.y-b.y))/2)}
function inTri(p,a,b,c){const s=(p1,p2,p3)=>(p1.x-p3.x)*(p2.y-p3.y)-(p2.x-p3.x)*(p1.y-p3.y),d1=s(p,a,b),d2=s(p,b,c),d3=s(p,c,a),neg=d1<0||d2<0||d3<0,pos=d1>0||d2>0||d3>0;return !(neg&&pos)}
function naiForTrack(t){return passiveNAIs.find(z=>inTri(t,z.nodes[0],z.nodes[1],z.nodes[2]))||null}
function rebuildNAIs(){
 passiveNAIs=[];const layer=$('#passiveNAIs');if(layer)layer.textContent='';const used=new Set();
 for(let i=0;i<passiveNodes.length-2;i++)for(let j=i+1;j<passiveNodes.length-1;j++)for(let k=j+1;k<passiveNodes.length;k++){
   const a=passiveNodes[i],b=passiveNodes[j],c=passiveNodes[k];if(used.has(a.id)||used.has(b.id)||used.has(c.id))continue;
   if(Math.max(D(a,b),D(b,c),D(c,a))>NAI_LINK_MAX||triArea(a,b,c)<NAI_MIN_AREA)continue;
   const z={id:passiveNAIs.length+1,nodes:[a,b,c]};passiveNAIs.push(z);used.add(a.id);used.add(b.id);used.add(c.id);
   const g=document.createElementNS(NS,'g');g.setAttribute('class','passive-nai');const pts=z.nodes.map(n=>`${n.x},${n.y}`).join(' '),cx=(a.x+b.x+c.x)/3,cy=(a.y+b.y+c.y)/3;
   g.innerHTML=`<polygon points="${pts}"/><text x="${cx}" y="${cy}">NAI-${String(z.id).padStart(2,'0')} // AUTO COLLECTION</text>`;layer?.append(g);z.el=g;
 }
 if(passiveNAIs.length){tutorialAdvance('nai');log('PASSIVE ISR // '+passiveNAIs.length+' NAI ACTIVE');cpNotice('NAI ESTABLISHED',passiveNAIs.length+' AUTO-COLLECTION ZONE'+(passiveNAIs.length>1?'S':''),'intel')}
}
function passiveAward(n,why){if(!passiveEnabled()||n<=0)return;passiveCredits+=n;log('ISR CREDITS // +'+n+' // '+why);cpNotice('ISR CREDITS // +'+n,why,'intel');ui(true)}
function passiveReset(){ciEwoDispose();passiveCredits=0;passiveDeployMode=false;ewoTargetMode=false;ewoUses=0;supplyPackages=0;supplyRepairMode=false;passiveNextId=1;passiveNodes=[];passiveNAIs=[];['#passiveSensors','#passiveRanges','#passiveNAIs'].forEach(q=>{const g=$(q);if(g)g.textContent=''});const b=$('#passiveDeploy');if(b)b.classList.remove('deploying')}
function passivePlace(p){
 if(!passiveEnabled()||!running||!passiveDeployMode||!valid(p))return false;
 if(passiveNodes.length>=PASSIVE_MAX){passiveDeployMode=false;ui(true);return false}
 const cost=passiveCost();if(passiveCredits<cost){passiveDeployMode=false;ui(true);return false}
 const n={id:passiveNextId++,x:Math.max(55,Math.min(845,p.x)),y:Math.max(55,Math.min(590,p.y))};passiveCredits-=cost;passiveNodes.push(n);passiveDeployMode=false;
 const rg=document.createElementNS(NS,'g');rg.setAttribute('transform','translate('+n.x+' '+n.y+') scale('+(activeOA==='VERDANT'?cpVerdantSymbolAspect():1)+' 1)');rg.setAttribute('class','passive-range-layer');rg.innerHTML=`<circle class="passive-range" r="${PASSIVE_RADIUS}"/>`;$('#passiveRanges').append(rg);n.rangeEl=rg;
 const g=document.createElementNS(NS,'g');g.setAttribute('transform','translate('+n.x+' '+n.y+') scale('+(activeOA==='VERDANT'?cpVerdantSymbolAspect():1)+' 1)');g.setAttribute('class','passive-node');g.innerHTML=`<circle class="passive-core" r="13"/><path class="passive-mark" d="M-7 0H7M0-7V7M-5-5L5 5M5-5L-5 5"/><text x="18" y="4">PSR-${String(n.id).padStart(2,'0')}</text>`;
 $('#passiveSensors').append(g);n.el=g;rebuildNAIs();tutorialAdvance('passive');log('PASSIVE ISR // PSR-'+String(n.id).padStart(2,'0')+' DEPLOYED');cpNotice('PASSIVE ISR DEPLOYED','COLLECTION FOOTPRINT ACTIVE','intel');sound('order');ciRadioEvent(ciRadioCollectionNetworkComplete(passiveNodes,passiveNAIs,PASSIVE_MAX)?'isrCollectionNetwork':'isrCollectionPoint');ui(true);return true
}
function ewoSweep(){
 if(!passiveEnabled()||!running)return;
  if(passiveCredits<EWO_COST){cpNotice('EWO SUPPORT','INSUFFICIENT ISR CREDITS // '+passiveCredits+'/'+EWO_COST,'intel');return}
 if(!T.some(t=>!t.done&&t.type==='UNKNOWN')){cpNotice('EWO SUPPORT','NO UNRESOLVED TRACKS IN AO','intel');return}
 ewoTargetMode=!ewoTargetMode;passiveDeployMode=false;rec('FLIGHT_ISOLATION',`EWO_TARGET ${ewoTargetMode?'ON':'OFF'} // flight=${A.mode}`);
 cpNotice('EWO SUPPORT',ewoTargetMode?'SELECT SWEEP ORIGIN ON MAP':'TARGETING CANCELLED','intel');ui(true)
}
/* CI EWO LIFECYCLE // GAMEPLAY FRAME INTEGRATION */
let ciEwoActive=null;

function ciEwoDispose(){
    const sweep=ciEwoActive;
    ciEwoActive=null;
    if(sweep)sweep.cleanup();
}

function ciEwoSuspend(){
    if(ciEwoActive)ciEwoActive.last=null;
}

function ciEwoTick(now){
    const sweep=ciEwoActive;
    if(!sweep)return;

    if(!ciRuntimeCurrent(sweep.generation,sweep.mission)||
       !running||campaignFinished||window.CP_MENU){
        ciEwoDispose();
        return;
    }

    if(window.CP_PAUSED||document.hidden||ciGameplayPageHidden){
        ciEwoSuspend();
        return;
    }

    if(sweep.last!==null){
        sweep.elapsed+=Math.max(0,now-sweep.last);
    }

    sweep.last=now;

    if(sweep.completed){
        if(sweep.elapsed>=sweep.cleanupAt)ciEwoDispose();
        return;
    }

    const finished=sweep.render(sweep.elapsed);

    if(ciEwoActive!==sweep)return;

    if(finished){
        sweep.completed=true;
        sweep.cleanupAt=sweep.elapsed+220;
    }
}
/* END CI EWO LIFECYCLE */
function ewoFire(origin){
 if(!ewoTargetMode||passiveCredits<EWO_COST||!running||campaignFinished||window.CP_MENU||window.CP_PAUSED||document.hidden||ciGameplayPageHidden)return;ciEwoDispose();ewoTargetMode=false;passiveCredits-=EWO_COST;ewoUses++;rec('FLIGHT_ISOLATION',`EWO_FIRE // flight=${A.mode}`);stopCollect();
 const circleScale=activeOA==='VERDANT'?cpVerdantSymbolAspect():1;const targets=T.filter(t=>!t.done&&t.type==='UNKNOWN').map(t=>({t,d:Math.hypot((t.x-origin.x)*circleScale,t.y-origin.y)})).sort((a,b)=>a.d-b.d);
 const layer=$('#ewoEffects');if(layer)layer.textContent='';const ring=document.createElementNS(NS,'circle');ring.setAttribute('class','ewo-wave');ring.setAttribute('cx',origin.x);ring.setAttribute('cy',origin.y);ring.setAttribute('r','0');ring.setAttribute('transform','translate('+origin.x+' '+origin.y+') scale('+circleScale+' 1) translate('+(-origin.x)+' '+(-origin.y)+')');layer.append(ring);
 const particles=[];for(let i=0;i<42;i++){let q=document.createElementNS(NS,'circle');q.setAttribute('class','ewo-particle');q.setAttribute('r',1+Math.random()*1.8);layer.append(q);particles.push({q,a:Math.random()*Math.PI*2,j:(Math.random()-.5)*18})}
 tutorialAdvance('ewo');const maxR=1100,dur=1900,t0=performance.now();sound('ewo');cpNotice('EWO SWEEP ACTIVE','RADIAL COLLECTION WAVE','intel');log('EWO SUPPORT // RADIAL SWEEP');
 const ewoGeneration=ciRuntimeGeneration,ewoMission=campaignMission;let done=new Set();function frame(elapsed){if(!ciRuntimeCurrent(ewoGeneration,ewoMission)||!running||campaignFinished||window.CP_MENU)return true;let f=Math.min(1,elapsed/dur),r=maxR*f;ring.setAttribute('r',r);ring.setAttribute('stroke-opacity',String(.95*(1-f*.55)));particles.forEach(p=>{let rr=Math.max(0,r+p.j);const px=origin.x+Math.cos(p.a)*rr*circleScale,py=origin.y+Math.sin(p.a)*rr;p.q.setAttribute('cx',px);p.q.setAttribute('cy',py);p.q.setAttribute('transform','translate('+px+' '+py+') scale('+circleScale+' 1) translate('+(-px)+' '+(-py)+')');p.q.setAttribute('fill-opacity',String(.85*(1-f*.45)))});targets.forEach(o=>{if(done.has(o.t)||o.d>r)return;done.add(o.t);let t=o.t;if(t.done||t.type!=='UNKNOWN'||(t.maritime&&!t.discovered))return;t.naiDerived=false;t.type=t.truth;cpTempestRecordEvidence(t,'EWO COLLECTION');cpPolarisRecordEvidence(t,'EWO COLLECTION');score+=25;ensureRing(t);pulse(t.type);log('EWO COLLECTION // '+designation(t)+' // '+t.type)});ui(true);if(f<1)return false;cpNotice('EWO SWEEP COMPLETE',done.size+' TRACKS IDENTIFIED','intel');sound('classify');return true}ciEwoActive={generation:ewoGeneration,mission:ewoMission,last:t0,elapsed:0,completed:false,cleanupAt:0,render:frame,cleanup:()=>{ring.remove();particles.forEach(p=>p.q.remove())}};
}
function passiveToggleDeploy(){if(!passiveEnabled()||!running)return;if(passiveNodes.length>=PASSIVE_MAX){cpNotice('PASSIVE ISR','MAXIMUM 9 NODES ACTIVE','intel');return}const cost=passiveCost();if(passiveCredits<cost){cpNotice('PASSIVE ISR','INSUFFICIENT ISR CREDITS // '+passiveCredits+'/'+cost,'intel');return}passiveDeployMode=!passiveDeployMode;rec('FLIGHT_ISOLATION',`PASSIVE_DEPLOY ${passiveDeployMode?'ON':'OFF'} // flight=${A.mode}`);if(passiveDeployMode){stopCollect();sel=null;log('PASSIVE ISR // SELECT DEPLOYMENT POINT')}ui(true)
}
function truth(){let r=Math.random();if(campaignMission==='ARCADE'){let threat=Math.min(.72,.42+(arcadeThreatLevel-1)*.045);return r<threat/2?'HOSTILE':r<threat?'IRREGULAR':r<threat+(1-threat)/2?'NEUTRAL':'FRIENDLY'}if(/^02-/.test(campaignMission||''))return r<.28?'HOSTILE':r<.50?'IRREGULAR':r<.76?'NEUTRAL':'FRIENDLY';if(campaignMission==='01-05')return r<.30?'HOSTILE':r<.60?'IRREGULAR':r<.80?'NEUTRAL':'FRIENDLY';if(campaignMission==='01-01'||campaignMission==='01-02'||campaignMission==='01-03'||campaignMission==='01-04')return r<.25?'HOSTILE':r<.50?'IRREGULAR':r<.75?'NEUTRAL':'FRIENDLY';if(phase===1)return r<.25?'HOSTILE':r<.38?'IRREGULAR':r<.68?'NEUTRAL':'FRIENDLY';if(phase===2)return r<.30?'HOSTILE':r<.48?'IRREGULAR':r<.75?'NEUTRAL':'FRIENDLY';return r<.34?'HOSTILE':r<.58?'IRREGULAR':r<.80?'NEUTRAL':'FRIENDLY'}function parms(){
 if(/^05-0[1-5]$/.test(campaignMission||''))return {gap:99,cap:50};
 if(/^06-0[1-5]$/.test(campaignMission||''))return {gap:7.5,cap:7};if(campaignMission==='ARCADE'){let l=Math.max(1,arcadeThreatLevel);return {gap:Math.max(2.4,8.5-(l-1)*.7),cap:Math.min(10,5+Math.floor((l-1)/2))}}
 if(/^02-/.test(campaignMission||''))return phase===1?{gap:8.2,cap:6}:phase===2?{gap:5.8,cap:7}:{gap:4.2,cap:8};
 if(campaignMission==='01-05')return phase===1?{gap:8.0,cap:6}:phase===2?{gap:5.5,cap:7}:{gap:3.8,cap:8};
 return phase===1?{gap:9.5,cap:5}:phase===2?{gap:6.5,cap:6}:{gap:4.5,cap:7}
}const PREFIX={UNKNOWN:'UNK',NEUTRAL:'NTL',HOSTILE:'HST',IRREGULAR:'IRG',FRIENDLY:'FRI',CYBER:'CYB'};function designation(t){let n=String(t.id).split('-').pop();return (t.type==='UNKNOWN'?'UNK':PREFIX[t.type]||'UNK')+'-'+n}function color(t){return t.type==='CYBER'?'#c65cff':t.type==='HOSTILE'?'#ff5b55':t.type==='IRREGULAR'?'#d8a83e':t.type==='NEUTRAL'?'#55d66b':t.type==='FRIENDLY'?'#4da3ff':'#dce5e8'}function vantageNetworkMission(){return /^02-0[3-5]$/.test(campaignMission||'')}

function vantageAffinityPlan(){
 if(campaignMission==='02-03')return ['ALPHA','BRAVO'];
 if(campaignMission==='02-04'||campaignMission==='02-05')return ['ALPHA','BRAVO','CHARLIE'];
 return [];
}

function vantageAffinityCounts(){
 const counts={};

 T.forEach(t=>{
  if(t.done||!t.vantageAffinity)return;
  counts[t.vantageAffinity]=(counts[t.vantageAffinity]||0)+1;
 });

 return counts;
}

function vantageAssignAffinity(t){
 if(!vantageNetworkMission()||!window.CP_VANTAGE_MAP)return;

 const hs=window.CP_VANTAGE_MAP.hotspots||[];
 const pairs=vantageAffinityPlan();

 if(!hs.length||!pairs.length)return;

 /*
  Keep a meaningful amount of ambient traffic.
  Network-affiliated contacts are opportunities, not answers.
 */
 if(Math.random()>.62)return;

 const counts=vantageAffinityCounts();

 /*
  Prefer incomplete relationship groups, but don't guarantee
  that every spawn becomes the missing partner.
 */
 const available=pairs.filter(p=>(counts[p]||0)<2);

 if(!available.length)return;

 const affinity=
  available[Math.floor(Math.random()*available.length)];

 const pairIndex=pairs.indexOf(affinity);
 const h=hs[pairIndex%hs.length];

 t.vantageAffinity=affinity;
 t.vantagePreferredHotspot=h.id;

 /*
  Affiliated tracks begin somewhere in the wider neighborhood,
  not stacked on top of one another.
 */
 const angle=Math.random()*Math.PI*2;
 const radius=55+Math.random()*70;

 t.x=h.x+Math.cos(angle)*radius;
 t.y=h.y+Math.sin(angle)*radius;

 t.x=Math.max(45,Math.min(855,t.x));
 t.y=Math.max(45,Math.min(605,t.y));

 t.stationary=false;

 /*
  Give the track ordinary movement. It is NOT steered back
  toward its partner or hotspot every frame.
 */
 const travel=Math.random()*Math.PI*2;
 const speed=1.15+Math.random()*1.15;

 t.vx=Math.cos(travel)*speed;
 t.vy=Math.sin(travel)*speed;
}

function vantageAffinityTick(now){
 if(!vantageNetworkMission()||!window.CP_VANTAGE_MAP)return;

 const hs=window.CP_VANTAGE_MAP.hotspots||[];

 T.forEach(t=>{
  if(
   t.done||
   !t.vantageAffinity||
   !t.vantagePreferredHotspot
  )return;

  /*
   Only occasionally bias an affiliated contact back toward
   its operating area. Normal movement dominates.
  */
  if(!t.vantageAffinityNext){
   t.vantageAffinityNext=
    now+18000+Math.random()*18000;
   return;
  }

  if(now<t.vantageAffinityNext)return;

  const h=hs.find(x=>x.id===t.vantagePreferredHotspot);

  if(!h)return;

  const dx=h.x-t.x;
  const dy=h.y-t.y;
  const d=Math.hypot(dx,dy);

  /*
   If the contact has wandered well away from its normal area,
   gently bias its heading back. No teleportation and no
   requirement that its partner be present.
  */
  if(d>115){
   const desired=Math.atan2(dy,dx);
   const noise=(Math.random()-.5)*1.0;
   const speed=1.0+Math.random()*.9;

   t.vx=Math.cos(desired+noise)*speed;
   t.vy=Math.sin(desired+noise)*speed;
  }else{
   /*
    Inside the operating area, allow ordinary/random movement
    so contacts may overlap naturally rather than stack.
   */
   const travel=Math.random()*Math.PI*2;
   const speed=.8+Math.random()*1.3;

   t.vx=Math.cos(travel)*speed;
   t.vy=Math.sin(travel)*speed;
  }

  t.vantageAffinityNext=
   now+18000+Math.random()*18000;
 });
}
function spawn(stationary=null){let p=parms();
if(stationary===null){
  if(campaignMission==='01-02'){
    stationary=campaignStationarySpawned<4 ? true : Math.random()<.45;
  }else stationary=Math.random()<.3;
}if(!running||T.filter(t=>!t.done).length>=p.cap)return;let x,y,vx=0,vy=0;if(stationary){x=130+Math.random()*640;y=90+Math.random()*460}else{let side=Math.floor(Math.random()*4),s=1.5+Math.random()*1.9;if(side===0){x=40;y=60+Math.random()*520;vx=s;vy=(Math.random()-.5)*1.3}else if(side===1){x=860;y=60+Math.random()*520;vx=-s;vy=(Math.random()-.5)*1.3}else if(side===2){x=60+Math.random()*780;y=40;vx=(Math.random()-.5)*1.3;vy=s}else{x=60+Math.random()*780;y=610;vx=(Math.random()-.5)*1.3;vy=-s}}if(/^06-0[35]$/.test(campaignMission||'')&&B.length){const site=B[(next-1)%B.length];x=site.x+(Math.random()-.5)*110;y=site.y+(Math.random()-.5)*90;stationary=Math.random()<.42}let tr=truth(),t={id:'UNK-'+String(next++).padStart(3,'0'),x,y,vx,vy,stationary,truth:tr,type:'UNKNOWN',cyberTrap:campaignMission==='ARCADE'?Math.random()<.10:cpPolarisCyberEncounter(campaignMission,tr),done:false,collecting:false,enemyRange:stationary?145:105,ring:null,bornAt:performance.now(),proxSite:null,proxSince:0,proxAssessed:false,hostileCollect:false,collectStarted:0,compromiseAdded:0,stallX:null,stallY:null,stallAt:performance.now(),stallLogged:false,naiSince:0,naiPct:0,naiDerived:false,priorityNAISince:0,priorityNAIPct:0,priorityNAICued:false,priorityNAIObserved:false,intel:{firstObserved:0,lastObserved:0,observations:0,wasObserved:false,lastX:null,lastY:null,obsPoints:[],siteObs:{},areaRecurrence:false,baselineEstablished:false,baselineX:null,baselineY:null,deviationCount:0,lastDeviationAt:0,lastDeviationX:null,lastDeviationY:null},lkp:null};
if(/^02-/.test(campaignMission||'')&&window.CP_VANTAGE_MAP){const hs=window.CP_VANTAGE_MAP.hotspots;if(hs.length&&Math.random()<.76){let h=hs[Math.floor(Math.random()*hs.length)];t.hotspot=h.id;t.x=h.x+(Math.random()-.5)*90;t.y=h.y+(Math.random()-.5)*90;t.stationary=Math.random()<.38;}}
if(campaignMission==='01-03'||campaignMission==='01-04'||campaignMission==='01-05'||campaignMission==='ARCADE'){
  const siteList=B.map(b=>({name:b.id,x:b.x,y:b.y}));
  if(siteList.length&&Math.random()<(campaignMission==='ARCADE'?.72:(campaignMission==='01-05'?.70:.58))){let ps=siteList[Math.floor(Math.random()*siteList.length)];t.proxSite=ps.name;t.x=ps.x+(Math.random()-.5)*105;t.y=ps.y+(Math.random()-.5)*105;t.proxSince=performance.now();t.stationary=Math.random()<.62}
}if(vantageNetworkMission())vantageAssignAffinity(t);if(campaignMission==='01-02'&&stationary)campaignStationarySpawned++;if(tr==='IRREGULAR'&&!stationary&&Math.random()<.72){let target=B[Math.floor(Math.random()*B.length)],dx=target.x-x,dy=target.y-y,d=Math.hypot(dx,dy),s=2.2+Math.random();t.vx=dx/d*s;t.vy=dy/d*s}let g=document.createElementNS(NS,'g'),hit=document.createElementNS(NS,'circle'),v=document.createElementNS(NS,'line'),c=document.createElementNS(NS,'circle'),d=document.createElementNS(NS,'path'),tx=document.createElementNS(NS,'text');g.style.cursor='pointer';g.style.pointerEvents='all';hit.setAttribute('r','29');hit.setAttribute('fill','transparent');v.setAttribute('stroke-opacity','.55');v.setAttribute('stroke-width','1.5');v.style.pointerEvents='none';c.setAttribute('r','17');c.setAttribute('fill','#0d1418');c.setAttribute('stroke-width','2');c.style.pointerEvents='none';d.setAttribute('d',stationary?'M-9 -9H9V9H-9Z':'M0 -8L8 0L0 8L-8 0Z');d.setAttribute('fill','none');d.setAttribute('stroke-width','2');d.style.pointerEvents='none';tx.setAttribute('x','25');tx.setAttribute('y','4');tx.setAttribute('font-size','11');tx.style.pointerEvents='none';g.append(hit,v,c,d,tx);Object.assign(t,{el:g,hit,v,c,d,tx});g.addEventListener('pointerdown',e=>{e.preventDefault();C.track++;rec('TRACK_POINTER',`${t.id} mode=${A.mode}`);e.stopPropagation();if(!running)return;if(passiveDeployMode){passivePlace({x:t.x,y:t.y});return}if(A.controlSelected){order({x:t.x,y:t.y});ui(true);return}sel=t;ui(true)});$('#tracks').append(g);T.push(t);log('NEW '+(stationary?'STATIC ':'')+'TRACK // '+t.id);sound('contact')}function ensureLKP(t){
 if(!t||!t.intel)return null;
 if(!t.lkp){
  let g=document.createElementNS(NS,'g'),r=document.createElementNS(NS,'circle'),h=document.createElementNS(NS,'line'),v=document.createElementNS(NS,'line'),tx=document.createElementNS(NS,'text');
  g.setAttribute('visibility','hidden');g.style.pointerEvents='none';g.setAttribute('opacity','.68');
  r.setAttribute('r','13');r.setAttribute('fill','rgba(8,13,16,.72)');r.setAttribute('stroke','#a9c0c9');r.setAttribute('stroke-width','1.5');r.setAttribute('stroke-dasharray','3 3');
  h.setAttribute('x1','-18');h.setAttribute('x2','18');h.setAttribute('y1','0');h.setAttribute('y2','0');h.setAttribute('stroke','#a9c0c9');h.setAttribute('stroke-width','1');h.setAttribute('stroke-opacity','.72');
  v.setAttribute('x1','0');v.setAttribute('x2','0');v.setAttribute('y1','-18');v.setAttribute('y2','18');v.setAttribute('stroke','#a9c0c9');v.setAttribute('stroke-width','1');v.setAttribute('stroke-opacity','.72');
  tx.setAttribute('x','22');tx.setAttribute('y','4');tx.setAttribute('font-size','10');tx.setAttribute('font-weight','700');tx.setAttribute('fill','#a9c0c9');tx.setAttribute('letter-spacing','.04em');
  g.append(r,h,v,tx);$('#lastKnownPositions').append(g);t.lkp={g,r,h,v,tx};
 }
 return t.lkp;
}
function lkpAgeSeconds(t,now=performance.now()){return t?.intel?.lastObserved?Math.max(0,Math.floor((now-t.intel.lastObserved)/1000)):0}
function lkpAge(t,now=performance.now()){let sec=lkpAgeSeconds(t,now);return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')}
function lkpConfidence(t,now=performance.now()){let sec=lkpAgeSeconds(t,now);return sec<12?'HIGH':sec<25?'MODERATE':sec<40?'LOW':'STALE'}
function renderLKP(t){if(intelAssistMode()==='OFF'){if(t.lkp?.g)t.lkp.g.setAttribute('visibility','hidden');return}
 let l=ensureLKP(t),i=t?.intel;if(!l||!i)return;
 let show=!t.done&&i.observations>0&&!i.wasObserved&&!passiveCovered(t)&&i.lastX!=null&&i.lastY!=null;
 l.g.setAttribute('visibility',show?'visible':'hidden');
 if(show){
  let conf=lkpConfidence(t),style=conf==='HIGH'?{op:.68,stroke:'#a9c0c9',dash:'3 3',text:'#a9c0c9'}:conf==='MODERATE'?{op:.50,stroke:'#93a7ae',dash:'4 4',text:'#93a7ae'}:conf==='LOW'?{op:.34,stroke:'#78898f',dash:'2 5',text:'#78898f'}:{op:.20,stroke:'#66757a',dash:'1 6',text:'#66757a'};
  {const k=activeOA==='VERDANT'?cpVerdantSymbolAspect():1;l.g.setAttribute('transform',`translate(${i.lastX} ${i.lastY}) scale(${k} 1)`);}l.g.setAttribute('opacity',String(style.op));
  l.r.setAttribute('stroke',style.stroke);l.r.setAttribute('stroke-dasharray',style.dash);l.h.setAttribute('stroke',style.stroke);l.v.setAttribute('stroke',style.stroke);l.tx.setAttribute('fill',style.text);
  l.tx.textContent=designation(t)+' // LKP '+lkpAge(t)+' // '+conf;
 }
}
function ensureRing(t){
    // Threat-range rings retired. Preserve the call interface.
    if(t && t.ring){
        t.ring.remove();
        t.ring=null;
    }
}
function cpTouchRadius(map=$('#map'),targetPx=22){const ctm=map?.getScreenCTM(),scale=ctm?Math.hypot(ctm.a,ctm.b):1;return Math.max(1,targetPx/(scale||1))}/* CI CONTACT RENDERING // CONDITIONAL DOM WRITES */
function ciRenderAttribute(element,name,value){
    const next=String(value);
    if(element.getAttribute(name)===next)return false;
    element.setAttribute(name,next);
    return true;
}
function ciRenderText(element,value){
    const next=String(value);
    if(element.textContent===next)return false;
    element.textContent=next;
    return true;
}
/* END CI CONTACT RENDERING */

/* CI CONTACT GEOMETRY // BATCH-SCOPED TOUCH RADIUS */
function ciDrawContactBatch(tracks){
    let touchRadius;
    const radius=()=>{
        if(touchRadius===undefined)touchRadius=cpTouchRadius();
        return touchRadius;
    };
    tracks.forEach(t=>draw(t,radius));
}
/* END CI CONTACT GEOMETRY */
function draw(t,touchRadius=cpTouchRadius){if(t.done){ciRenderAttribute(t.el,'visibility','hidden');renderLKP(t);ensureRing(t);return}let inside=cpMapRadialDistance(A,t)<=cpEffectiveISRRadius(),knownLost=!!(t.intel&&t.intel.observations>0&&!t.intel.wasObserved&&!passiveCovered(t)),undiscovered=!!(t.maritime&&!t.discovered);ciRenderAttribute(t.el,'visibility',knownLost||undiscovered?'hidden':'visible');renderLKP(t);{const k=activeOA==='VERDANT'?cpVerdantSymbolAspect():1;ciRenderAttribute(t.el,'transform',`translate(${t.x} ${t.y}) scale(${k} 1)`);}let c=color(t);const campaignTraffic=activeOA==='TEMPEST'&&/^05-0[1-5]$/.test(campaignMission||'');ciRenderAttribute(t.c,'r',sel===t?(campaignTraffic?'25':'22'):(campaignTraffic?'20':'17'));if(campaignTraffic&&t.hit)ciRenderAttribute(t.hit,'r',String(touchRadius()));ciRenderAttribute(t.c,'stroke',c);const symbolPath=t.type==='CYBER'?'M0 -11L9 -5L9 5L0 11L-9 5L-9 -5ZM-5 0H5M0 -6V6':(t.stationary?'M-9 -9H9V9H-9Z':'M0 -8L8 0L0 8L-8 0Z');if(t.d.getAttribute('d')!==symbolPath)t.d.setAttribute('d',symbolPath);ciRenderAttribute(t.d,'transform',campaignTraffic?'scale(1.25)':'');ciRenderAttribute(t.d,'stroke',c);ciRenderAttribute(t.tx,'fill',c);ciRenderAttribute(t.v,'stroke',c);ciRenderAttribute(t.v,'x2',t.vx*13);ciRenderAttribute(t.v,'y2',t.vy*13);ciRenderText(t.tx,designation(t)+' // '+(t.type==='UNKNOWN'&&t.naiSince?'NAI COLLECTING '+t.naiPct+'%':t.collecting?'COLLECTING '+pct+'%':t.type==='UNKNOWN'?(t.priorityNAISince?'PRIORITY NAI // AUTO COLLECTION '+t.priorityNAIPct+'%':naiForTrack(t)?'NAI // AUTO COLLECTION':passiveCovered(t)?(inside?'PASSIVE CUE // IN RANGE':'PASSIVE CUE'):(inside?'IN RANGE':'UNKNOWN')):t.type));ensureRing(t)}function pulse(k){let c=k==='CYBER'?'#c65cff':k==='HOSTILE'?'#ff5b55':k==='IRREGULAR'?'#d8a83e':k==='NEUTRAL'?'#55d66b':'#4da3ff';$('#sr').setAttribute('stroke',c);$('#sf').setAttribute('fill',c);$('#sr').setAttribute('stroke-width','5');$('#sf').setAttribute('fill-opacity','.13');setTimeout(()=>{$('#sr').setAttribute('stroke','currentColor');$('#sf').setAttribute('fill','currentColor');$('#sr').setAttribute('stroke-width','2.4');$('#sf').setAttribute('fill-opacity','.025')},850)}function naiClassify(t){if(!t||t.done||t.type!=='UNKNOWN'||(t.maritime&&!t.discovered))return;t.naiSince=0;t.naiPct=100;t.naiDerived=true;cpCampaignCyberClassify(t);cpTempestRecordEvidence(t,'NAI COLLECTION');cpPolarisRecordEvidence(t,'NAI COLLECTION');score+=25;if(campaignMission==='01-01'||campaignMission==='01-02')campaignIds++;if(campaignMission==='01-02'&&t.stationary)campaignStationaryAssessed++;if(campaignMission==='01-03'&&t.proxSite&&!t.proxAssessed){t.proxAssessed=true;campaignProximityAssessed++;}pulse(t.type);ensureRing(t);log('NAI CLASSIFIED // '+designation(t)+' // '+t.type);cpNotice('NAI AUTO COLLECTION',designation(t)+' // '+t.type,'intel');sound('classify');ciRadioEvent('isrClassification');if(campaignMission==='01-02')cpCheck0102();if(campaignMission==='01-03')cpCheck0103();ui(true)}
function naiTick(now){if(!passiveEnabled()||!passiveNAIs.length)return;T.forEach(t=>{if(t.done||t.type!=='UNKNOWN'||t.collecting){t.naiSince=0;t.naiPct=0;return}const z=naiForTrack(t);if(!z){t.naiSince=0;t.naiPct=0;return}if(!t.naiSince){t.naiSince=now;t.naiPct=0;log('NAI-'+String(z.id).padStart(2,'0')+' // AUTO COLLECTION // '+t.id)}t.naiPct=Math.min(99,Math.floor((now-t.naiSince)*100/NAI_COLLECT_MS));if(now-t.naiSince>=NAI_COLLECT_MS)naiClassify(t)})}
const PRIORITY_NAI_COLLECT_MS=NAI_COLLECT_MS;
function cpCommittedPriorityNAIPoints(){const saved=readGlobalNAIs()[activeOA];return saved?.committed&&Array.isArray(saved.points)&&saved.points.length>=3?saved.points.map(p=>({x:p.x*900,y:p.y*650})):[];}
function cpPointInPoly(x,y,pts){let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const a=pts[i],b=pts[j],cross=((a.y>y)!==(b.y>y))&&(x<(b.x-a.x)*(y-a.y)/((b.y-a.y)||1e-9)+a.x);if(cross)inside=!inside;}return inside;}
function cpPriorityNAICovered(t){const pts=cpCommittedPriorityNAIPoints();return pts.length>=3&&cpPointInPoly(t.x,t.y,pts);}
function cpPriorityNAIClassify(t){if(!t||t.done||t.type!=='UNKNOWN'||(t.maritime&&!t.discovered))return;t.priorityNAISince=0;t.priorityNAIPct=100;t.priorityNAICued=false;t.priorityNAIObserved=true;t.naiDerived=true;cpCampaignCyberClassify(t);cpTempestRecordEvidence(t,'NAI COLLECTION');cpPolarisRecordEvidence(t,'NAI COLLECTION');score+=25;if(campaignMission==='01-01'||campaignMission==='01-02')campaignIds++;if(campaignMission==='01-02'&&t.stationary)campaignStationaryAssessed++;if(campaignMission==='01-03'&&t.proxSite&&!t.proxAssessed){t.proxAssessed=true;campaignProximityAssessed++;}pulse(t.type);ensureRing(t);log('PRIORITY NAI CLASSIFIED // '+designation(t)+' // '+t.type);cpNotice('PRIORITY NAI AUTO COLLECTION',designation(t)+' // '+t.type,'intel');sound('classify');ciRadioEvent('isrClassification');if(campaignMission==='01-02')cpCheck0102();if(campaignMission==='01-03')cpCheck0103();ui(true);}
function cpPriorityNAITick(now){const pts=cpCommittedPriorityNAIPoints();T.forEach(t=>{if(t.done||t.type!=='UNKNOWN'||t.collecting||pts.length<3||!cpPointInPoly(t.x,t.y,pts)){t.priorityNAISince=0;t.priorityNAIPct=0;return;}if(!t.priorityNAISince){t.priorityNAISince=now;t.priorityNAIPct=0;log('PRIORITY NAI // AUTO COLLECTION // '+t.id);}t.priorityNAIPct=Math.min(99,Math.floor((now-t.priorityNAISince)*100/PRIORITY_NAI_COLLECT_MS));if(now-t.priorityNAISince>=PRIORITY_NAI_COLLECT_MS)cpPriorityNAIClassify(t);});}
function cpCyberEligible(mission=campaignMission){
 return mission==='ARCADE'||cpTempestId(mission)||cpPolarisId(mission);
}
function cpCampaignCyberClassify(t){
 if(!t||t.done||t.type!=='UNKNOWN')return false;
 if(campaignMission!=='ARCADE'&&cpCyberEligible()&&t.cyberTrap){
  t.truth='CYBER';
  t.type='CYBER';
  cpCyberTrigger(t);
  return true;
 }
 t.type=t.truth;
 return false;
}
function cpCyberActive(){return cpCyberEligible()&&cyberDegradedUntil>performance.now()}
function cpCyberPulse(t){const layer=$('#decisionFeedback');if(!layer||!t)return;const p=document.createElementNS(NS,'circle');p.setAttribute('class','cyber-compromise-pulse');p.setAttribute('cx',t.x);p.setAttribute('cy',t.y);p.setAttribute('r','18');layer.appendChild(p);setTimeout(()=>p.remove(),1100)}
function cpCyberTrigger(t){
 if(!cpCyberEligible()||!t)return;
 normalizeISRCapability();
 if(isrCapability==='WRAITH'){
    cpNotice('CYBER/EW ATTACK DEFEATED','SYSTEM INTEGRITY MAINTAINED // NO DEGRADATION','friendly');
    log('ISR-69 // TarTak Wraith // CYBER/EW ATTACK DEFEATED');ciRadioEWEvent('immunity');
    return;
 }
 if(cpCyberActive()){cpNotice('CYBER/EW SIGNATURE','THREAT NODE EXPOSED // SYSTEM DEGRADATION ALREADY ACTIVE','intel');return;}
 sound('cyberAttack');ciRadioEWEvent('attack');
 cyberDegradedUntil=performance.now()+10000;cyberRecoverNotice=true;cyberNextGlitch=0;document.body.classList.add('cyber-compromised');cpCyberPulse(t);cpCyberGlitchBurst(true);setTimeout(()=>cpCyberActive()&&cpCyberGlitchBurst(true),110);setTimeout(()=>cpCyberActive()&&cpCyberGlitchBurst(true),260);banner('CYBER/EW COMPROMISE',1400);cpNotice('COLLECTION SYSTEM COMPROMISED','ISR SYSTEMS // DEGRADED // 10 SEC','hostile');ciRadioEWEvent('degradation');if(isrCapability==='HARDENED'){
    log('CYBER/EW COMPROMISE // ISR RADIUS -25% // COLLECTION -50% // MOVEMENT -10%');
}else{
    log('CYBER/EW COMPROMISE // ISR RADIUS -40% // COLLECTION -50% // MOVEMENT -20%');
}
}
function cpCyberClear(reason='ISR SYSTEMS // RESTORED'){
 const was=cyberDegradedUntil>0;cyberDegradedUntil=0;cyberRecoverNotice=false;cyberNextGlitch=0;document.body.classList.remove('cyber-compromised');document.querySelectorAll('.cyber-glitch-fragment').forEach(n=>n.remove());if(was){cpNotice('CYBER/EW RECOVERY',reason,'friendly');log('CYBER/EW // '+reason);ciRadioEWEvent('recovery')}
}
function cpCyberReset(){cyberDegradedUntil=0;cyberRecoverNotice=false;cyberNextGlitch=0;document.body.classList.remove('cyber-compromised');document.querySelectorAll('.cyber-glitch-fragment').forEach(n=>n.remove())}
function cpCyberGlitchBurst(strong=false){if(!cpCyberActive())return;const host=document.body,count=strong?9:3+Math.floor(Math.random()*4);for(let i=0;i<count;i++){const n=document.createElement('i');n.className='cyber-glitch-fragment'+(strong?' strong':'');n.style.left=(Math.random()*92)+'vw';n.style.top=(Math.random()*92)+'vh';n.style.width=(8+Math.random()*(strong?35:22))+'vw';n.style.height=(2+Math.random()*(strong?10:5))+'px';n.style.setProperty('--gx',((Math.random()-.5)*(strong?42:22)).toFixed(0)+'px');n.style.setProperty('--gy',((Math.random()-.5)*(strong?12:6)).toFixed(0)+'px');host.appendChild(n);setTimeout(()=>n.remove(),90+Math.random()*(strong?210:130));}}
function cpCyberTick(){const now=performance.now();if(cyberRecoverNotice&&cyberDegradedUntil&&now>=cyberDegradedUntil){cpCyberClear('ISR SYSTEMS // AUTOMATIC RECOVERY COMPLETE');return}if(cpCyberActive()&&now>=cyberNextGlitch){cpCyberGlitchBurst(false);cyberNextGlitch=now+180+Math.random()*620;}}
function verdantTrafficCollect(){
 const m=verdantTrafficSel;if(!running||!m||m.type!=='UNKNOWN'||!m.inCoverage||m.collecting)return;
 stopCollect();m.collecting=true;col=m;ciRadioMissionCollection();ciRadioEvent('isrCollectionStart');const started=performance.now(),base=m.collectMs||0;
 ci=setInterval(()=>{if(!m.inCoverage){m.collecting=false;clearInterval(ci);ci=null;col=null;verdantTrafficSpot();ui(true);return;}m.collectMs=Math.min(VERDANT_TRAFFIC_COLLECT_MS,base+(performance.now()-started));pct=Math.floor(m.collectMs/VERDANT_TRAFFIC_COLLECT_MS*100);verdantTrafficSpot();ui();if(m.collectMs>=VERDANT_TRAFFIC_COLLECT_MS){clearInterval(ci);ci=null;col=null;m.collecting=false;m.type=m.truth;m.collectMs=VERDANT_TRAFFIC_COLLECT_MS;score+=25;pulse(m.type);log('CLASSIFIED // '+m.id+' // '+m.type);sound('classify');ciRadioEvent('isrCollectionComplete');verdantTrafficRender();verdantTrafficSpot();verdantMissionProgress();ui(true);}},80);
}
function collect(){if(/^04-0[1-5]$/.test(campaignMission||'')&&(mirageSiteSel||mirageTrafficSel)){mirageCollect();return;}if(/^03-0[1-5]$/.test(campaignMission||'')&&verdantTrafficSel){verdantTrafficCollect();return;}if(!running||!sel||sel.done||sel.type!=='UNKNOWN'||D(A,sel)>cpEffectiveISRRadius()||col)return;col=sel;col.collecting=true;pct=0;ciRadioMissionCollection();ciRadioEvent('isrCollectionStart');let st=Date.now(),collectMs=(passiveCovered(col)?550:1000)*(cpCyberActive()?2:1);ci=setInterval(()=>{if(ciEnvironmentCollectionCoverageLost(col)){stopCollect();ui(true);return;}pct=Math.min(99,Math.floor((Date.now()-st)*100/collectMs));ui(true)},80);ct=setTimeout(()=>{if(ciEnvironmentCollectionCoverageLost(col)){stopCollect();ui(true);return;}clearInterval(ci);ci=ct=null;const completedContact=col;completedContact.collecting=false;if(cpCyberEligible()&&completedContact.cyberTrap){completedContact.truth='CYBER';completedContact.type='CYBER';cpCyberTrigger(completedContact)}else completedContact.type=completedContact.truth;score+=25;if(campaignMission==='01-01'||campaignMission==='01-02')campaignIds++;
if(campaignMission==='01-02'&&completedContact.stationary)campaignStationaryAssessed++;
if(campaignMission==='01-03'&&completedContact.proxSite&&!completedContact.proxAssessed){completedContact.proxAssessed=true;campaignProximityAssessed++;}
pct=100;pulse(completedContact.type);ensureRing(completedContact);log('CLASSIFIED // '+designation(completedContact)+' // '+completedContact.type);sound('classify');if(completedContact.type!=='CYBER')ciRadioEvent('isrClassification');tutorialAdvance('classified');col=null;cpTempestRecordEvidence(completedContact);cpPolarisRecordEvidence(completedContact,'ISR COLLECTION');if(campaignMission==='01-02')cpCheck0102();if(campaignMission==='01-03')cpCheck0103();ui(true)},collectMs)}function cpDecisionFloat(t,ok){
 const layer=$('#decisionFeedback');if(!layer||!t)return;
 const n=document.createElementNS(NS,'text');
 let cls='bad';
 if(ok)cls=t.truth==='CYBER'?'good-cyber':t.truth==='HOSTILE'?'good-hostile':t.truth==='IRREGULAR'?'good-irregular':t.truth==='FRIENDLY'?'good-friendly':'good-neutral';
 n.setAttribute('class','decision-float '+cls);
 n.setAttribute('x',t.x);n.setAttribute('y',t.y-24);
 n.textContent=ok?'+1':'-1';layer.appendChild(n);
 setTimeout(()=>n.remove(),1150);
}
function decide(a){
 if(!running||!sel||sel.done||sel.type==='UNKNOWN')return;
 const target=sel;
 const threat=target.type==='HOSTILE'||target.type==='IRREGULAR'||target.type==='CYBER';
 const ok=(threat&&a==='INTERCEPT')||(!threat&&a==='CLEAR');const ciIntegrityBefore=integrity;
 if(campaignMission==='RETRO'){
   if(ok){score+=100;if(threat)ints++;log(a+' // '+designation(target)+' // CORRECT');if((target.type==='HOSTILE'||target.type==='IRREGULAR')&&a==='INTERCEPT')sound('explosion');else if(target.type==='CYBER'&&a==='INTERCEPT')sound('cyberDisrupt');else if(a==='CLEAR')sound('clear');}
   else{score-=50;log(a+' // '+designation(target)+' // ERROR');sound('wrong');}
   decisionTotal++;if(ok)decisionCorrect++;integrity=decisionTotal?Math.round(decisionCorrect/decisionTotal*100):100;ciRadioDisposition(target.type,ok,ciIntegrityBefore,integrity);
   cpDecisionFloat(target,ok);
   target.done=true;ensureRing(target);resolved++;sel=null;ui(true);return;
 }
 if(ok){
   if(campaignMission==='ARCADE'){arcadeCorrect++;arcadeStreak++;arcadeBestStreak=Math.max(arcadeBestStreak,arcadeStreak);score+=Math.min(250,arcadeStreak*10);}
   score+=100;
   if((target.type==='HOSTILE'||target.type==='IRREGULAR')&&a==='INTERCEPT')sound('explosion');
   if(target.type==='CYBER'&&a==='INTERCEPT'){sound('cyberDisrupt');cpNotice('CYBER/EW INTERCEPT','THREAT NODE DISRUPTION IN PROGRESS // 2 SEC','intel');ciRuntimeTimeout(()=>{if(cpCyberActive()){cpCyberGlitchBurst(true);ciRuntimeTimeout(()=>{if(cpCyberActive())cpCyberClear('THREAT NODE DISRUPTED // ISR SYSTEMS RESTORED')},120)}},2000);}
   passiveAward(target.naiDerived?5:10,target.naiDerived?'NAI DISPOSITION':'CORRECT DISPOSITION');
   if(campaignMission==='01-01'||campaignMission==='01-02'||campaignMission==='01-03'||campaignMission==='01-04'||campaignMission==='01-05'||campaignMission==='05-01'||/^02-/.test(campaignMission||'')||/^06-0[1-5]$/.test(campaignMission||'')||campaignMission==='ARCADE'){
     campaignCorrect++;
     if(threat)campaignThreatResolved++;else campaignNonThreatResolved++;
   }
   if(cpThreatMission()&&threat&&target.hostileCollect){
     campaignCollectionInterrupted++;passiveAward(10,'HOSTILE COLLECTION INTERRUPTED');
     const before=campaignCompromise;
     campaignCompromise=Math.max(cpCompromiseFloor(),campaignCompromise-2);
     const reduced=before-campaignCompromise;
     log('HOSTILE COLLECTION DISRUPTED // AO COMPROMISE -'+reduced.toFixed(1)+'%');
     cpRecoveryFlash('HOSTILE COLLECTION DISRUPTED','AO COMPROMISE -'+reduced.toFixed(1)+'%','HOSTILE');
   }
   if(cpThreatMission()&&!threat){
     if(target.truth==='FRIENDLY'){
       const before=campaignCompromise;campaignCompromise=Math.max(cpCompromiseFloor(),campaignCompromise-5);
       const reduced=before-campaignCompromise;
       log('FRIENDLY PRESENCE CONFIRMED // AO COMPROMISE -'+reduced.toFixed(1)+'%');
       cpRecoveryFlash('FRIENDLY PRESENCE CONFIRMED','AO COMPROMISE -'+reduced.toFixed(1)+'%','FRIENDLY');
     }else if(target.truth==='NEUTRAL'){
       const before=campaignCompromise;campaignCompromise=Math.max(cpCompromiseFloor(),campaignCompromise-3);
       const reduced=before-campaignCompromise;
       log('NEUTRAL REPORTING CORROBORATED // AO COMPROMISE -'+reduced.toFixed(1)+'%');
       cpRecoveryFlash('NEUTRAL REPORTING CORROBORATED','AO COMPROMISE -'+reduced.toFixed(1)+'%','NEUTRAL');
     }
   }
   if(threat)ints++;
   log(a+' // '+designation(target)+' // CORRECT');
 }else{
   if(campaignMission==='ARCADE'){arcadeWrong++;arcadeStreak=0;}
   score-=50;
   log(a+' // '+designation(target)+' // ERROR');
 }
 decisionTotal++;if(ok)decisionCorrect++;ciCommendationRecordDisposition(ok);
 // Integrity is analytical accuracy with a four-call confidence buffer. One early error matters,
 // but no single contact can erase 20 points of mission health.
 integrity=Math.round(((decisionCorrect+4)/(decisionTotal+4))*100);ciRadioDisposition(target.type,ok,ciIntegrityBefore,integrity);
 if(!ok){sound('wrong');if(campaignMission==='05-01'&&target.maritime){log('UNSUPPORTED DISPOSITION // INTELLIGENCE INTEGRITY PENALTY');cpNotice('UNSUPPORTED CLASSIFICATION','Disposition conflicts with collected maritime ISR evidence. Intelligence integrity reduced.','intel')}}else if(!threat&&a==='CLEAR')sound('clear');
 cpDecisionFloat(target,ok);if(campaignMission==='TUTORIAL'&&ok){tutorialAdvance('decision');}
 target.done=true;ensureRing(target);resolved++;
 if(ciEnforceTerrestrialIntegrity()){sel=null;ui(true);return;}
 if(ok){
   if(campaignMission==='01-01')cpCheck0101();
   else if(campaignMission==='01-02')cpCheck0102();
   else if(campaignMission==='01-03')cpCheck0103();
   else if(campaignMission==='01-04')cpCheck0104();
   else if(campaignMission==='01-05')cpCheck0105();
   else if(/^02-/.test(campaignMission||''))cpCheckCampaign02();
 }
 if(/^05-0[1-5]$/.test(campaignMission||'')){if(!ok&&target.maritime&&campaignMission!=='05-01')cpTempestPenalty('Disposition conflicts with collected maritime evidence.');if(campaignFinished){sel=null;ui(true);return;}if(ok&&!['HOSTILE','IRREGULAR'].includes(target.truth)&&target.maritime)tempestMissionStats.benign.add(target.id);if(campaignMission==='05-01')cpCheck0501();else cpTempestCheck()}if(cpPolarisId())cpPolarisRecordResolution(target,ok);/* Arcade integrity enforced before completion checks. */
 sel=null;ui(true);
}
function compromise(){return B.reduce((a,b)=>a+b.exposure,0)/B.length}let cpRecoveryTimer=0;
function cpThreatMission(){return usesThreatEnvironment()}
function cpRecoveryFlash(title,detail,kind){
 cpNotice(title,detail,kind==='FRIENDLY'?'friendly':kind==='NEUTRAL'?'neutral':'hostile');
}
function cpIntelDropReset(){
 intelDropOffered=false;intelDropActive=false;intelDropAt=performance.now()+65000;intelDropExpires=0;intelFusionUntil=0;
 const d=$('#intelDrop'),b=$('#intelFusionBadge');if(d)d.classList.add('hidden');if(b)b.classList.add('hidden');
}
function cpIntelDropOffer(){
 if(!usesIntelDrops()||campaignMission==='TUTORIAL'||intelDropOffered||campaignFinished)return;
 intelDropOffered=true;intelDropActive=true;intelDropExpires=performance.now()+10000;
 const d=$('#intelDrop');if(d)d.classList.remove('hidden');
 log('INTEL DROP // NEW REPORTING AVAILABLE');sound('intel');cpNotice('INTEL DROP','NEW REPORTING AVAILABLE','intel');ciRadioEvent('isrIntelAvailable');
}
function reconstituteSite(b){if(!supplyRepairMode||supplyPackages<1||!b||!b.degraded||b.reconstituting)return;supplyPackages--;supplyRepairMode=false;B.forEach(x=>x.el.classList.remove('blue-repairable'));b.reconstituting=true;tutorialAdvance('supply-target');b.repairStarted=performance.now();b.repairUntil=b.repairStarted+12000;b.repairGraceUntil=0;cpRenderBlueSite(b);cpNotice('RECONSTITUTION',b.id+' // SUPPLY RECEIVED // 12 SEC','friendly');banner('RECONSTITUTING // '+b.id,1400);log('SUPPLY // '+b.id+' // RECONSTITUTING');ui(true)}
function reconstitutionTick(now){B.forEach(b=>{if(!b.reconstituting)return;const left=Math.max(0,b.repairUntil-now),f=Math.min(1,1-left/12000);b.repairPct=Math.round(f*100);b.exposure=Math.max(35,100-65*f);if(left<=0){b.reconstituting=false;b.degraded=false;b.exposure=35;b.repairGraceUntil=now+15000;b.repairPct=100;b.el.classList.remove('training-degraded');campaignCompromise=cpCompromiseFloor();cpRenderBlueSite(b);cpNotice('SITE RESTORED',b.id+' // OPERATIONAL // 35% EXPOSURE // 15 SEC PROTECTED','friendly');banner(b.id+' // RESTORED',1800);log('RECONSTITUTION COMPLETE // '+b.id);tutorialAdvance('repair-complete')}ui(true)})}
function supplyActivate(){if(supplyPackages<1){cpNotice('SUPPLY','NO RECONSTITUTION PACKAGE HELD','intel');return}const lost=B.filter(b=>b.degraded&&!b.reconstituting);if(!lost.length){cpNotice('SUPPLY HELD','NO DEGRADED SITE // PACKAGE RETAINED','intel');return}supplyRepairMode=!supplyRepairMode;B.forEach(b=>b.el.classList.toggle('blue-repairable',supplyRepairMode&&b.degraded&&!b.reconstituting));cpNotice('SUPPLY PACKAGE',supplyRepairMode?'SELECT A RED DEGRADED BLUFOR SITE':'RECONSTITUTION TARGETING CANCELLED','intel');if(supplyRepairMode)banner('RECONSTITUTION // SELECT DEGRADED SITE',1400);ui(true)}
function cpIntelDropChoose(kind){
 if(!intelDropActive)return;
 if(campaignMission==='TUTORIAL'){tutorialIntelSeen.add(kind);}
 intelDropActive=false;const d=$('#intelDrop');if(d)d.classList.add('hidden');
 if(kind==='MITIGATE'){
   campaignCompromise=Math.max(cpCompromiseFloor(),campaignCompromise-10);
   log('INTEL DROP // MITIGATION APPLIED // AO COMPROMISE -10%');cpNotice('INTEL DROP // MITIGATE','AO COMPROMISE -10%','intel');ciRadioEvent('isrIntelReceived');
 }else if(kind==='SUPPLY'){
   supplyPackages=Math.min(1,supplyPackages+1);log('INTEL DROP // RECONSTITUTION SUPPLY ACQUIRED');cpNotice('SUPPLY ACQUIRED','PACKAGE HELD // USE SUPPLY WHEN A SITE IS DEGRADED','intel');sound('intel');ciRadioEvent('isrIntelReceived');ui(true);
 }else{
   intelFusionUntil=performance.now()+20000;
   const b=$('#intelFusionBadge');if(b)b.classList.remove('hidden');
   log('INTEL DROP // ISR FUSION ACTIVE // 20 SEC');sound('fusion');cpNotice('INTEL DROP // EXPLOIT','ISR FUSION ACTIVE // 20 SEC','intel');ciRadioEvent('isrFusionActive');
 }
 if(campaignMission==='TUTORIAL'){tutorialAdvance('intel');}else if(campaignMission==='ARCADE'){intelDropOffered=false;intelDropAt=performance.now()+70000+Math.random()*25000;}
}
function cpIntelDropTick(){
 if(!usesIntelDrops()||campaignFinished)return;
 const now=performance.now();
 if(campaignMission!=='TUTORIAL'&&!intelDropOffered&&intelDropAt&&now>=intelDropAt)cpIntelDropOffer();
 if(intelDropActive){
   const left=Math.max(0,Math.ceil((intelDropExpires-now)/1000));
   const t=$('#intelDropTimer');if(t)t.textContent='REPORT EXPIRES // '+left;
   if(now>=intelDropExpires){intelDropActive=false;const d=$('#intelDrop');if(d)d.classList.add('hidden');log('INTEL DROP EXPIRED');cpNotice('INTEL DROP','REPORT EXPIRED','intel');if(campaignMission==='ARCADE'){intelDropOffered=false;intelDropAt=now+70000+Math.random()*25000;}}
 }
 if(intelFusionUntil){
   const left=Math.max(0,Math.ceil((intelFusionUntil-now)/1000));
   const b=$('#intelFusionBadge');
   if(now<intelFusionUntil){if(b){b.classList.remove('hidden');b.textContent='INTEL FUSION // '+left+' SEC';}}
   else{intelFusionUntil=0;if(b)b.classList.add('hidden');log('INTEL FUSION // ENDED');cpNotice('INTEL FUSION','EFFECT ENDED','intel');ciRadioEvent('isrFusionEnded');}
 }
}
function cpFusionActive(){return usesIntelDrops()&&intelFusionUntil&&performance.now()<intelFusionUntil}
function cpEffectiveISRRadius(){
    const posture=Number.isFinite(A.sensorPosture)?
        A.sensorPosture:1;
    if(campaignMission==='RETRO')return A.r*posture;
    normalizeISRCapability();
    const packageRadius=isrCapability==='WRAITH'?
        (A.mode==='LOITER'?1.40:1.25):
        isrCapability==='ORACLE'?1.20:
        isrCapability==='WIDE'?1.10:
        isrCapability==='ORBIT'&&A.mode==='LOITER'?1.15:1;
    const cyberFactor=cpCyberActive()?
        (isrCapability==='WRAITH'?1:
        isrCapability==='HARDENED'?.75:.60):1;
    return A.r*posture*packageRadius*
        (cpFusionActive()?1.30:1)*cyberFactor*
        ciEnvironmentISRRadiusFactor(isrCapability);
}
function cpDegradedCount(){return B.filter(b=>b.degraded).length}
function cpRenderBlueSite(b){
    if(!b||!b.el)return;

    const c=b.reconstituting?'#d8a83e':b.degraded?'#ff5b55':'#4da3ff';
    const health=Math.max(0,Math.min(100,100-(b.exposure||0)));

    const attr=(el,name,value)=>{
        if(!el)return;
        const next=String(value);
        if(el.getAttribute(name)!==next)el.setAttribute(name,next);
    };

    const text=(el,value)=>{
        if(!el)return;
        const next=String(value);
        if(el.textContent!==next)el.textContent=next;
    };

    attr(b.circle,'stroke',c);
    attr(b.icon,'stroke',c);

    if(b.label){
        attr(b.label,'fill',c);
        text(b.label,b.id+(b.reconstituting?' // RECON':b.degraded?' // DEGRADED':''));
    }

    if(b.healthFill){
        attr(b.healthFill,'width',50*health/100);
        attr(b.healthFill,'fill',c);
    }

    if(b.healthText){
        attr(b.healthText,'fill',c);
        text(b.healthText,Math.round(health)+'%');
    }
}
function cpCompromiseFloor(){const exposure=B.reduce((sum,b)=>sum+(b.exposure||0),0);if(campaignMission==='ARCADE')return Math.min(100,exposure/20+cpDegradedCount()*8);return Math.min(50,exposure/10)}
function cpApplyCompromiseFloor(){const floor=cpCompromiseFloor();if(cpThreatMission()&&campaignCompromise<floor)campaignCompromise=floor;return floor}
function cpMobilizeFromDegradedSite(siteName){
 T.forEach(t=>{
   if(t.done||t.dead||t.proxSite!==siteName)return;
   t.stationary=false;t.hostileCollect=false;t.collectStarted=0;t.proxSince=0;
   const a=Math.random()*Math.PI*2,s=2.0+Math.random()*1.8;
   t.vx=Math.cos(a)*s;t.vy=Math.sin(a)*s;
   t.proxSite=null;
   t.stallX=t.x;t.stallY=t.y;t.stallAt=performance.now();t.stallLogged=false;
 });
}
function cpContestedTick(dt){
 if(!cpThreatMission()||campaignFinished)return;
 let active=0,pendingAdds=[],requestedTotal=0;
 T.forEach(t=>{
   const threat=(t.truth==='HOSTILE'||t.truth==='IRREGULAR');
   if(threat&&t.proxSite&&!t.dead&&!t.done){
     const site=B.find(b=>b.id===t.proxSite);
     if(site&&site.reconstituting){t.hostileCollect=false;t.collectStarted=0;return;}
     if(site&&site.repairGraceUntil&&performance.now()<site.repairGraceUntil){t.hostileCollect=false;t.collectStarted=0;return;}
     if(site&&site.degraded){
       t.stationary=false;t.hostileCollect=false;t.collectStarted=0;t.proxSite=null;
       const a=Math.random()*Math.PI*2,s=2.0+Math.random()*1.8;t.vx=Math.cos(a)*s;t.vy=Math.sin(a)*s;
       return;
     }
     if(!t.collectStarted)t.collectStarted=performance.now();
     const setupMs=campaignMission==='ARCADE'?Math.max(6000,12000-(arcadeThreatLevel-1)*750):5000;
     if(performance.now()-t.collectStarted>setupMs&&!t.hostileCollect){t.hostileCollect=true;sound('warning');ciRadioCampaignEmit('KES-02',80);}
     if(t.hostileCollect){
       active++;
       const room=Math.max(0,10-(t.compromiseAdded||0));
       const requested=Math.min(room,dt*.12);
       if(requested>0)pendingAdds.push([t,site,requested]),requestedTotal+=requested;
     }
   }
 });
 if(requestedTotal>0){
   const aoAllowed=Math.min(requestedTotal,dt*.25),scale=aoAllowed/requestedTotal;
   pendingAdds.forEach(([t,site,requested])=>{
     const add=requested*scale;
     t.compromiseAdded=(t.compromiseAdded||0)+add;
     campaignCompromise=Math.min(100,campaignCompromise+add);
     if(site&&!site.degraded){
       site.exposure=Math.min(100,(site.exposure||0)+add*4);
       if(site.exposure>=100){
         site.exposure=100;site.degraded=true;cpRenderBlueSite(site);
         const floor=cpApplyCompromiseFloor();
         log(site.id+' // FULLY EXPOSED // BASE DEGRADED // OE FLOOR '+floor+'%');
         sound('degraded');cpNotice(site.id+' // DEGRADED','OE FLOOR '+floor+'% // TRACKS MOBILIZING','hostile');
         cpMobilizeFromDegradedSite(site.id);
       }
     }
   });
 }
 cpApplyCompromiseFloor();
 const w=$('#hostileCollectionWarning');if(w)w.classList.toggle('hidden',active===0);
 if(campaignMission==='01-05')cpCheck0105();
 if(campaignCompromise>=60&&!campaignFinished){if(campaignMission==='ARCADE')arcadeFinish('OE COMPROMISED');else cpFinish0104('COMPROMISE');}
}
function cpTrackStallGuard(){
if(!running||window.CP_PAUSED)return;
const now=performance.now();
T.forEach(t=>{if(t.done||t.dead||t.stationary)return;if(t.stallX===null){t.stallX=t.x;t.stallY=t.y;t.stallAt=now;return}
let moved=Math.hypot(t.x-t.stallX,t.y-t.stallY);
if(moved>3){t.stallX=t.x;t.stallY=t.y;t.stallAt=now;t.stallLogged=false}
else if(now-t.stallAt>8000&&!t.stallLogged){t.stallLogged=true;log('TRACK STALL // '+String(t.type||'UNKNOWN')+'-'+String(t.id).padStart(3,'0'));}
});
}
function enemy(dt){
 if(campaignMission==='RETRO'){T.forEach(t=>{if(t.done||(t.truth!=='HOSTILE'&&t.truth!=='IRREGULAR'))return;B.forEach(b=>{if(D(t,b)<=t.enemyRange){let mult=t.truth==='IRREGULAR'?2.15:1,burn=(t.stationary?1.8:1.05)*mult*dt;b.exposure=Math.min(100,b.exposure+burn);score-=burn*.12}})});return;}
 if(campaignMission==='01-02'||campaignMission==='01-03')return;
 T.forEach(t=>{
  if(t.done||(t.truth!=='HOSTILE'&&t.truth!=='IRREGULAR'))return;
  B.forEach(b=>{
   if(b.reconstituting||(b.repairGraceUntil&&performance.now()<b.repairGraceUntil))return;
   if(D(t,b)<=t.enemyRange&&!b.degraded){
    let mult=t.truth==='IRREGULAR'?2.15:1,burn=(t.stationary?1.8:1.05)*mult*dt;
    b.exposure=Math.min(100,b.exposure+burn);score-=burn*.12;
    if(b.exposure>=100){
     b.exposure=100;b.degraded=true;cpRenderBlueSite(b);
     const floor=cpApplyCompromiseFloor();
     log(b.id+' // FULLY EXPOSED // BASE DEGRADED // OE FLOOR '+floor.toFixed(1)+'%');
     sound('degraded');cpNotice(b.id+' // DEGRADED','OE FLOOR '+floor.toFixed(1)+'% // TRACKS MOBILIZING','hostile');
     cpMobilizeFromDegradedSite(b.id);
    }
   }
  });
 });
}
function intelClock(ms){if(!ms)return '--';let sec=Math.max(0,Math.floor((ms-start)/1000));return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')}
function patternBaseline(points){if(!points||points.length<3)return null;let best=[];for(const seed of points){let cluster=points.filter(o=>Math.hypot(o.x-seed.x,o.y-seed.y)<=135);if(cluster.length>best.length)best=cluster}if(best.length<3)return null;let x=best.reduce((sum,o)=>sum+o.x,0)/best.length,y=best.reduce((sum,o)=>sum+o.y,0)/best.length;return{x,y,count:best.length}}
function recordPatternObservation(t,now){let i=t.intel;if(!i)return;let p={x:t.x,y:t.y,at:now},prior=i.obsPoints.slice(),baseline=patternBaseline(prior);if(baseline){i.baselineEstablished=true;i.baselineX=baseline.x;i.baselineY=baseline.y;let delta=Math.hypot(p.x-baseline.x,p.y-baseline.y);if(delta>=190){i.deviationCount=(i.deviationCount||0)+1;i.lastDeviationAt=now;i.lastDeviationX=p.x;i.lastDeviationY=p.y;rec('PATTERN_DEVIATION',t.id+' delta='+Math.round(delta)+' count='+i.deviationCount);cpNotice('PATTERN DEVIATION // OBSERVED',designation(t)+' // '+Math.round(delta)+' GRID FROM ESTABLISHED BASELINE','intel');if(!t.maritime||t.discovered)ciRadioEvent('isrIndicators')}}if(i.obsPoints.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<=115))i.areaRecurrence=true;i.obsPoints.push(p);if(i.obsPoints.length>12)i.obsPoints.shift();let refreshed=patternBaseline(i.obsPoints);if(refreshed){i.baselineEstablished=true;i.baselineX=refreshed.x;i.baselineY=refreshed.y}let near=null,nearD=Infinity;B.forEach(site=>{let d=Math.hypot(site.x-p.x,site.y-p.y);if(d<nearD){nearD=d;near=site}});if(near&&nearD<=145)i.siteObs[near.id]=(i.siteObs[near.id]||0)+1;if(activeOA==='VANTAGE'&&window.CP_VANTAGE_MAP){i.hotspotObs=i.hotspotObs||{};let h=null,hd=Infinity;window.CP_VANTAGE_MAP.hotspots.forEach(q=>{let d=Math.hypot(q.x-p.x,q.y-p.y);if(d<hd){hd=d;h=q}});if(h&&hd<=115){i.hotspotObs[h.id]=(i.hotspotObs[h.id]||0)+1;if(i.hotspotObs[h.id]>=2)campaign02PatternTracks.add(t.id)}}}
function patternIndicators(t){let i=t?.intel;if(!i)return[];let out=[];if(i.observations>=2)out.push(['REPEATED ACTIVITY',i.observations+' OBS']);if(i.baselineEstablished)out.push(['BASELINE','ESTABLISHED']);if(i.deviationCount>0)out.push(['PATTERN DEVIATION',i.deviationCount+' OBSERVED']);let hs=Object.entries(i.hotspotObs||{}).filter(([,n])=>n>=2).sort((a,b)=>b[1]-a[1]);hs.slice(0,2).forEach(([id,n])=>out.push([id.replaceAll('-',' ')+' ACTIVITY',n+' OBS']));let sites=Object.entries(i.siteObs||{}).filter(([,n])=>n>=2).sort((a,b)=>b[1]-a[1]);sites.slice(0,2).forEach(([id,n])=>out.push([id+' PROXIMITY',n+' OBS']));if(i.areaRecurrence)out.push(['AREA RECURRENCE','DETECTED']);return out}
function intelligenceAssessment(t){let i=t?.intel;if(!i||i.observations<2)return'INSUFFICIENT INFORMATION';let pats=patternIndicators(t),siteRepeated=Object.values(i.siteObs||{}).some(n=>n>=2),signals=(i.areaRecurrence?1:0)+(siteRepeated?1:0)+(i.observations>=3?1:0)+(i.deviationCount>0?1:0);return signals>=2?'SIGNIFICANT ACTIVITY':pats.length?'PATTERN DEVELOPING':'INSUFFICIENT INFORMATION'}
function updateTrackMemory(now){if(!running||campaignMission==='RETRO')return;T.forEach(t=>{if(t.done||!t.intel)return;const observed=cpMapRadialDistance(A,t)<=cpEffectiveISRRadius(),was=t.intel.wasObserved;if(observed){if(!was){t.intel.observations++;if(!t.intel.firstObserved)t.intel.firstObserved=now;recordPatternObservation(t,now);cpPolarisRecordObservation(t);rec('TRACK_OBS',t.id+' observation='+t.intel.observations);}t.intel.lastObserved=now;t.intel.lastX=t.x;t.intel.lastY=t.y}else if(was){rec('TRACK_LKP',t.id+' '+Math.round(t.intel.lastX)+'/'+Math.round(t.intel.lastY))}ciRadioObserveContact(t,observed,now);t.intel.wasObserved=observed})}
function associationLevel(n){return n>=1?'SUPPORTED':'POSSIBLE'}
function associationEntries(t){let out=[];networkAssociations.forEach((v,k)=>{let [a,b]=k.split('|');if(a===t.id||b===t.id)out.push({id:a===t.id?b:a,count:v.count,level:associationLevel(v.count),hotspot:v.hotspot})});return out.sort((a,b)=>b.count-a.count)}
function networkTick(now){
 if(!/^02-/.test(campaignMission||''))return;

 let obs=T.filter(t=>!t.done&&t.intel?.wasObserved);

 obs.forEach(t=>{
  if(t.intel.observations>=2)campaign02ContinuityTracks.add(t.id)
 });

 for(let a=0;a<obs.length;a++)for(let b=a+1;b<obs.length;b++){
  let x=obs[a],y=obs[b];

  if(vantageNetworkMission()){
   if(
    !x.vantageAffinity||
    !y.vantageAffinity||
    x.vantageAffinity!==y.vantageAffinity
   )continue;
  }

  if(Math.hypot(x.x-y.x,x.y-y.y)>125)continue;

  let key=[x.id,y.id].sort().join('|');

  /*
   Relationship discovery is binary.
   Once this legitimate pair has been observed, it is known.
  */
  if(networkAssociations.has(key))continue;

  let hotspot='CO-LOCATION';

  if(window.CP_VANTAGE_MAP){
   let best=Infinity;

   window.CP_VANTAGE_MAP.hotspots.forEach(h=>{
    let d=(
     Math.hypot(x.x-h.x,x.y-h.y)+
     Math.hypot(y.x-h.x,y.y-h.y)
    )/2;

    if(d<best&&d<135){
     best=d;
     hotspot=h.id
    }
   })
  }

  networkAssociations.set(key,{
   count:1,
   hotspot,
   affinity:x.vantageAffinity||null
  });

  campaign02AssocEvents++;ciRadioCampaignAssociation(networkAssociations.size);

  cpNotice(
   'RELATIONSHIP DEVELOPED',
   x.id+' + '+y.id+' // SUPPORTED',
   'intel'
  );
 }
}
function campaign02Stats(){
 let supported=networkAssociations.size;

 /*
  An established network means the analyst has developed
  at least three legitimate observed relationships.
 */
 let established=supported>=3?1:0;

 return{
  continuity:campaign02ContinuityTracks.size,
  patterns:campaign02PatternTracks.size,
  associations:campaign02AssocEvents,
  supported,
  established
 }
}
function updateSpotReport(t,inside){const box=$('#spotReport');if(!box)return;if(/^04-0[1-5]$/.test(campaignMission||'')&&(mirageSiteSel||mirageTrafficSel)){mirageSpot();return;}if(verdantSmartActive&&activeOA==='VERDANT'&&verdantTrafficSel){verdantTrafficSpot();return;}if(!t||t.done){box.hidden=true;return}box.hidden=false;const c=color(t);box.style.setProperty('--spot-color',c);$('#spotTitle').textContent='SPOT // '+designation(t);$('#spotClass').textContent=t.type;let context=t.type==='UNKNOWN'?(t.collecting?'COLLECTION // '+pct+'%':inside?'COLLECT // AVAILABLE':'COLLECT // NO COVERAGE'):'CONF // CONFIRMED';$('#spotContext').textContent=context;if(t.maritime&&/^05-0[2-5]$/.test(campaignMission||''))$('#spotContext').textContent='AIS // '+(t.aisAvailable?'REPORTING':'INTERMITTENT')+' // OBS '+(t.tempestObservationCount||0)+(t.identityDiscrepancy?' // ID DISCREPANCY':'')+(t.routeDeviation?' // ROUTE DEVIATION':'')+(t.collectionEvidence?' // EVIDENCE COLLECTED':'')+(['05-03','05-05'].includes(campaignMission)?' // SHARED PORT '+t.networkGroup:'')+' // HISTORY '+(t.tempestHistory?.length||0)+(t.intel?.lastX!=null?' // LKP '+Math.round(t.intel.lastX)+'/'+Math.round(t.intel.lastY):'')+(['05-04','05-05'].includes(campaignMission)?' // WINDOW '+Math.max(0,Math.ceil((t.priorityWindowMs-(performance.now()-t.tempestSpawnAt))/1000))+'s':'')}function detail(){if(/^04-0[1-5]$/.test(campaignMission||'')&&(mirageSiteSel||mirageTrafficSel)){mirageDetail();return;}if(/^03-0[1-5]$/.test(campaignMission||'')&&verdantTrafficSel){const m=verdantTrafficSel,inside=!!m.inCoverage,u=m.type==='UNKNOWN';$('#collect').hidden=false;$('#collect').textContent=u?(inside?(m.collectMs?'RESUME COLLECT':'COLLECT'):'COLLECT // NO COVERAGE'):'COLLECTION COMPLETE';$('#collect').disabled=!running||!u||!inside||m.collecting;$('#prog').hidden=!m.collecting;$('#pct').textContent=Math.floor((m.collectMs||0)/VERDANT_TRAFFIC_COLLECT_MS*100)+'%';$('#bar').style.width=Math.floor((m.collectMs||0)/VERDANT_TRAFFIC_COLLECT_MS*100)+'%';$('#dec').hidden=true;return;}if(!sel||sel.done){updateSpotReport(null,false);const pb=$('#tempestPriority'),priorityRow=$('#tempestPriorityRow');if(pb)pb.hidden=true;if(priorityRow)priorityRow.hidden=true;document.querySelector("#dec").classList.remove("has-tempest-priority");$('#none').hidden=false;$('#detail').hidden=true;return}$('#none').hidden=true;$('#detail').hidden=false;let d=D(A,sel),inside=d<=cpEffectiveISRRadius(),u=sel.type==='UNKNOWN';updateSpotReport(sel,inside);$('#tid').textContent=designation(sel);$('#type').textContent=sel.type;$('#motion').textContent=sel.stationary?'STATIONARY':'MOBILE';if(sel.maritime&&/^05-0[2-5]$/.test(campaignMission||'')){$('#type').textContent=sel.type;$('#motion').textContent='AIS '+(sel.aisAvailable?'REPORTING':'INTERMITTENT')+' // OBS '+(sel.tempestObservationCount||0)}
let obsRow=$('#observedRow');if(obsRow){let show=sel.type!=='UNKNOWN';obsRow.hidden=!show;if(show){let sec=Math.max(0,Math.floor((performance.now()-sel.bornAt)/1000));$('#observed').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')}}
let intel=sel.intel;if(intel){$('#intelObs').textContent=String(intel.observations);$('#intelFirst').textContent=intelClock(intel.firstObserved);$('#intelLast').textContent=intelClock(intel.lastObserved);$('#intelPos').textContent=intel.lastX==null?'--':Math.round(intel.lastX)+' / '+Math.round(intel.lastY);let posStatus=$('#intelPositionStatus'),posConf=$('#intelPositionConfidence'),assessment=$('#intelAssessment');if(posStatus)posStatus.textContent=intel.wasObserved?'CURRENT':'LAST KNOWN';if(posConf)posConf.textContent=intel.wasObserved?'CURRENT':lkpConfidence(sel);if(assessment){let a=intelligenceAssessment(sel);assessment.textContent=a;assessment.className=a==='SIGNIFICANT ACTIVITY'?'assessment-significant':a==='PATTERN DEVELOPING'?'assessment-developing':'assessment-insufficient'}let pats=patternIndicators(sel),box=$('#patternIndicators'),list=$('#patternList');if(box&&list){box.classList.toggle('hidden',intelAssistMode()!=='FULL'||!pats.length);list.textContent='';pats.forEach(([label,val])=>{let row=document.createElement('div');row.className='pattern-indicator';let a=document.createElement('span'),b=document.createElement('b');a.textContent=label;b.textContent=val;row.append(a,b);list.append(row)})}let nb=$('#networkAssociations'),nl=$('#networkAssociationList');if(nb&&nl){let ae=associationEntries(sel);nb.classList.toggle('hidden',!usesNetworkAnalysis()||!ae.length);nl.textContent='';ae.slice(0,5).forEach(e=>{let r=document.createElement('div');r.className='pattern-indicator';r.innerHTML='<span>'+e.id+' // '+e.hotspot.replaceAll('-',' ')+'</span><b>'+e.level+' // '+e.count+'</b>';nl.append(r)})}applyIntelAssistPresentation()}$('#dist').textContent=Math.round(d)+' GRID';$('#sense').textContent=inside?'IN RANGE':'OUT OF RANGE';$('#collect').hidden=false;$('#collect').textContent=u?(inside?'COLLECT':'COLLECT // NO COVERAGE'):'COLLECTION COMPLETE';$('#collect').disabled=!u||!inside||!!col;$('#prog').hidden=col!==sel;$('#pct').textContent=pct+'%';$('#bar').style.width=pct+'%';$('#dec').hidden=u;const pb=$('#tempestPriority'),priorityRow=$('#tempestPriorityRow');if(pb){const show=['05-04','05-05'].includes(campaignMission)&&!!sel?.maritime;if(priorityRow)priorityRow.hidden=!show;document.querySelector("#dec").classList.toggle("has-tempest-priority",show);pb.hidden=!show;pb.disabled=!running||!sel||sel.type==='UNKNOWN'||!cpTempestPrioritySupported(sel)||!sel.priorityWindowOpen||tempestPrioritized.has(sel.id);pb.textContent=sel&&tempestPrioritized.has(sel.id)?'PRIORITY SET':'PRIORITIZE // SUPPORTED TARGET'}}function cpStatusClass(el,state){if(!el)return;el.classList.remove('status-good','status-warn','status-bad');el.classList.add(state)}
function cpRefreshStatusColors(){
 let integrityState=integrity>=80?'status-good':integrity>=60?'status-warn':'status-bad';
 let oeState=campaignCompromise<30?'status-good':campaignCompromise<50?'status-warn':'status-bad';
 cpStatusClass($('#integrity'),integrityState);cpStatusClass($('#objIntegrity'),integrityState);
 cpStatusClass($('#comp'),oeState);cpStatusClass($('#objCompromise'),oeState);
}
function displayMode(mode){return String(mode||'STANDBY').replaceAll('_',' ')}function ui(force=false){document.body.classList.toggle('arcade-ui',campaignMission==='ARCADE'||campaignMission==='RETRO');document.body.classList.toggle('verdant-timeless-ui',/^03-0[1-5]$/.test(campaignMission||''));let now=performance.now();if(!force&&now-lastUi<200)return;lastUi=now;ciWeatherHUDUpdate();const cpVerdantUiValues=/^03-0[1-5]$/.test(campaignMission||'')?verdantMissionValues():null;let p=parms(),c=(cpThreatMission()?campaignCompromise:compromise()),n=/^04-0[1-5]$/.test(campaignMission||'')?mirageTraffic.filter(t=>t.type==='UNKNOWN'&&Math.hypot(A.x-t.x,A.y-t.y)<=cpEffectiveISRRadius()).length:T.filter(t=>!t.done&&t.type==='UNKNOWN'&&cpMapRadialDistance(A,t)<=cpEffectiveISRRadius()).length;$('#stateLine').textContent=campaignMission==='RETRO'?(A.controlSelected?'ISR CONTROL // SELECT DESTINATION':'ISR // '+displayMode(A.mode)):(ciOperationalISRAsset().designation+' // '+ciOperationalISRAsset().name+' // '+(A.controlSelected?'SELECT DESTINATION':displayMode(A.mode)));ciRadioThreatTick(arcadeThreatLevel,integrity,c,n);ciRenderText($('#rangeLine'),(verdantSmartActive&&activeOA==='VERDANT'&&/^03-0[1-5]$/.test(campaignMission||''))?'SENSOR // ROADWAY DISCOVERY ACTIVE':'SENSOR // '+n+' UNKNOWN IN RANGE');$('#score').textContent=String(Math.max(0,Math.round(score))).padStart(4,'0');$('#integrity').textContent=Math.round(integrity)+'%';$('#comp').textContent=Math.round(c)+'%';const compCard=$('#comp')?.closest('.op-status-item');if(compCard)compCard.style.display=((activeOA==='VERDANT'&&/^03-/.test(campaignMission||''))||(activeOA==='MIRAGE'&&/^04-/.test(campaignMission||'')))?'none':'';const cm=$('#compMeter'),im=$('#integrityMeter');if(cm){cm.style.width=Math.min(100,Math.max(0,c))+'%';cm.className=c>=50?'danger':c>=30?'warn':''}if(im){im.style.width=Math.min(100,Math.max(0,integrity))+'%';im.className=integrity<40?'danger':integrity<80?'warn':''}$('#compTop').textContent=Math.round(c)+'%';$('#resolved').textContent=resolved;$('#ints').textContent=ints;
let or=$('#objResolved'),oi=$('#objInterrupted'),og=$('#objIntegrity'),oc=$('#objCompromise'),ot=$('#objectiveTracker'),
    ott=$('#objectiveTitle'),osl=$('#objectiveSecondaryLabel'),osc=$('#objectiveSecondaryChip'),otc=$('#objectiveThirdChip'),otl=$('#objectiveThirdLabel'),oec=$('#objectiveOEChip');
if(ot)ot.style.display=usesObjectiveTracker()?'flex':'none';if(ot)ot.classList.toggle('ci-campaign-objectives',isCampaignMission());cpTempestObjectiveExtra();cpPolarisObjectiveExtra();
if(campaignMission&&or){
 let title='ESTABLISH',resolveTarget=10,secondaryLabel='',secondaryValue='',secondaryComplete=false,showOE=false;
 if(campaignMission==='ARCADE'){title='ARCADE // THREAT '+arcadeThreatLevel;resolveTarget=Math.max(1,arcadeCorrect);secondaryLabel='STREAK';secondaryValue=arcadeStreak+' / '+arcadeBestStreak;secondaryComplete=arcadeStreak>=5;showOE=true}
 if(campaignMission==='RETRO'){title='SURVIVE';resolveTarget=Math.max(1,resolved);secondaryLabel='';secondaryValue='';secondaryComplete=false;showOE=true}
 if(campaignMission==='01-02'){title='PATTERN';resolveTarget=12;secondaryLabel='STATIONARY';secondaryValue=campaignStationaryAssessed+'/4';secondaryComplete=campaignStationaryAssessed>=4}
 if(campaignMission==='01-03'){title='INDICATORS';resolveTarget=14;secondaryLabel='PROXIMITY';secondaryValue=campaignProximityAssessed+'/5';secondaryComplete=campaignProximityAssessed>=5}
 if(campaignMission==='01-04'){title='CONTESTED';resolveTarget=14;secondaryLabel='INTERRUPT';secondaryValue=campaignCollectionInterrupted+'/4';secondaryComplete=campaignCollectionInterrupted>=4;showOE=true}
 if(campaignMission==='01-05'){title='CONDITIONS SET';resolveTarget=16;secondaryLabel='INTERRUPT';secondaryValue=campaignCollectionInterrupted+'/5';secondaryComplete=campaignCollectionInterrupted>=5;showOE=true}
 if(campaignMission==='05-01'){title='SEA LANES';resolveTarget=10;secondaryLabel='EVIDENCE';secondaryValue=Math.min(tempestEvidence,8)+'/8';secondaryComplete=tempestEvidence>=8;showOE=false;campaignCorrect=resolved}else if(/^05-0[2-5]$/.test(campaignMission||'')){const m=cpTempestMetrics(),g=TEMPEST_CAMPAIGN_OBJECTIVES[campaignMission];title=TEMPEST_BRIEFS[campaignMission].title;resolveTarget=g.resolve;secondaryLabel='EVIDENCE';secondaryValue=Math.min(m.evidence,g.evidence)+'/'+g.evidence;secondaryComplete=m.evidence>=g.evidence;showOE=false;campaignCorrect=Math.min(resolved,g.resolve)}
 if(campaignMission==='04-01'){const v=mirageMissionValues();title='INVENTORY';resolveTarget=4;secondaryLabel='TRACKS';secondaryValue=Math.min(v[1],4)+'/4';secondaryComplete=v[1]>=4;showOE=false;campaignCorrect=Math.min(v[0],4);}else if(campaignMission==='04-02'){const v=mirageMissionValues();title='CAPACITY';resolveTarget=3;secondaryLabel='LINKS';secondaryValue=Math.min(v[1],5)+'/5';secondaryComplete=v[1]>=5;showOE=false;campaignCorrect=Math.min(v[0],3);}else if(campaignMission==='04-03'){const v=mirageMissionValues();title='POSTURE';resolveTarget=3;secondaryLabel='CORROB';secondaryValue=Math.min(v[1],2)+'/2';secondaryComplete=v[1]>=2;showOE=false;campaignCorrect=Math.min(v[0],3);}else if(campaignMission==='04-04'){const v=mirageMissionValues();title='INDICATIONS';resolveTarget=3;secondaryLabel='CORROB';secondaryValue=Math.min(v[1],2)+'/2';secondaryComplete=v[1]>=2;showOE=false;campaignCorrect=Math.min(v[0],3);}else if(campaignMission==='04-05'){const v=mirageMissionValues();title='WARNING';resolveTarget=3;secondaryLabel='CORROB';secondaryValue=Math.min(v[1],2)+'/2';secondaryComplete=v[1]>=2;showOE=false;campaignCorrect=Math.min(v[0],3);}
 if(/^03-0[1-5]$/.test(campaignMission||'')){
   const m=VERDANT_MISSIONS[campaignMission],v=cpVerdantUiValues;
   title=m.title;resolveTarget=m.goals[0];secondaryLabel=campaignMission==='03-01'?'TRAFFIC':campaignMission==='03-02'?'ANOMALY':campaignMission==='03-03'?'TRANSFER':campaignMission==='03-04'?'SIGNATURE':'PRESERVE';
   secondaryValue=Math.min(v[1],m.goals[1])+'/'+m.goals[1];secondaryComplete=v[1]>=m.goals[1];showOE=false;campaignCorrect=Math.min(v[0],m.goals[0]);
  }
  if(/^06-0[1-5]$/.test(campaignMission||'')){const cfg=POLARIS_OBJECTIVES[campaignMission];title=POLARIS_BRIEFS[campaignMission].title;resolveTarget=cfg.resolve;secondaryLabel=cfg.metricLabel;secondaryValue=Math.min(cpPolarisMetricValue(),cfg.metricTarget)+'/'+cfg.metricTarget;secondaryComplete=cpPolarisMetricValue()>=cfg.metricTarget;showOE=false}if(/^02-/.test(campaignMission||'')){let s=campaign02Stats(),m=C02[campaignMission];title=m?m.title:'NETWORK';if(campaignMission==='02-01'){resolveTarget=8;secondaryLabel='CONTINUITY';secondaryValue=s.continuity+'/4';secondaryComplete=s.continuity>=4}else if(campaignMission==='02-02'){resolveTarget=10;secondaryLabel='PATTERNS';secondaryValue=s.patterns+'/3';secondaryComplete=s.patterns>=3}else if(campaignMission==='02-03'){resolveTarget=10;secondaryLabel='ASSOC';secondaryValue=s.associations+'/3';secondaryComplete=s.associations>=3}else if(campaignMission==='02-04'){resolveTarget=12;secondaryLabel='SUPPORTED';secondaryValue=s.supported+'/3';secondaryComplete=s.supported>=3&&s.established>=1}else{resolveTarget=14;secondaryLabel='SUPPORTED';secondaryValue=s.supported+'/3';secondaryComplete=s.supported>=3}showOE=usesThreatEnvironment()}
 if(ott){ott.textContent='OBJECTIVES // '+title;if(campaignMission==='RETRO'){ott.classList.remove('retro-survive-green','retro-survive-yellow','retro-survive-orange','retro-survive-red');ott.classList.add(c<25?'retro-survive-green':c<50?'retro-survive-yellow':c<75?'retro-survive-orange':'retro-survive-red')}}
 if(or.previousElementSibling)or.previousElementSibling.textContent=/^05-0[1-5]$/.test(campaignMission||'')?'RESOLVE':campaignMission==='04-01'?'SITES':campaignMission==='04-02'?'CAPABILITY':campaignMission==='04-03'?'ANOMALY':campaignMission==='04-04'?'INDICATOR':campaignMission==='04-05'?'INDICATOR':/^03-0[1-5]$/.test(campaignMission||'')?(campaignMission==='03-01'?'ROUTES':campaignMission==='03-02'?'PATTERN':campaignMission==='03-03'?'RECUR':campaignMission==='03-04'?'ANOMALY':'ACTION'):'RESOLVE';or.textContent=campaignMission==='RETRO'?String(resolved):(/^05-0[1-5]$/.test(campaignMission||'')?String(resolved)+'/'+resolveTarget:(campaignMission==='ARCADE'?String(arcadeCorrect):campaignCorrect+'/'+resolveTarget));
 if(osc)osc.style.display=secondaryLabel?'inline-flex':'none';
 if(osl)osl.textContent=secondaryLabel;
 if(oi)oi.textContent=secondaryValue;
 if(/^05-0[2-5]$/.test(campaignMission||'')){const m=cpTempestMetrics();if(otl)otl.textContent=campaignMission==='05-02'?'CORROB':campaignMission==='05-03'?'ASSOC':campaignMission==='05-04'?'PRIORITY':'ASSOC';og.textContent=campaignMission==='05-02'?Math.min(m.corroborated,2)+'/2':campaignMission==='05-03'||campaignMission==='05-05'?Math.min(m.associations,2)+'/2':Math.min(m.prioritized,3)+'/3';if(otc)otc.style.display='inline-flex'}else if(campaignMission==='04-01'){const v=mirageMissionValues();if(otl)otl.textContent='LINKS';og.textContent=Math.min(v[2],3)+'/3';if(otc)otc.style.display='inline-flex';}else if(campaignMission==='04-02'){const v=mirageMissionValues();if(otl)otl.textContent='NETWORK';og.textContent=Math.min(v[2],2)+'/2';if(otc)otc.style.display='inline-flex';}else if(campaignMission==='04-03'){const v=mirageMissionValues();if(otl)otl.textContent='TRACKS';og.textContent=Math.min(v[2],5)+'/5';if(otc)otc.style.display='inline-flex';}else if(/^04-0[45]$/.test(campaignMission||'')){const v=mirageMissionValues();if(otl)otl.textContent='TRACKS';og.textContent=Math.min(v[2],6)+'/6';if(otc)otc.style.display='inline-flex';}else if(/^03-0[1-5]$/.test(campaignMission||'')){const m=VERDANT_MISSIONS[campaignMission],v=cpVerdantUiValues;if(otl)otl.textContent=campaignMission==='03-01'?'RECUR':'CLASS';og.textContent=Math.min(v[2],m.goals[2])+'/'+m.goals[2];if(otc)otc.style.display='inline-flex';}else{if(otl)otl.textContent='INTEGRITY';og.textContent=campaignMission==='RETRO'?Math.round(integrity)+'%':(campaignMission==='ARCADE'?Math.round(integrity)+'/100':Math.round(integrity)+'/80');if(otc)otc.style.display='none';}
  if(/^06-0[1-5]$/.test(campaignMission||'')){const cfg=POLARIS_OBJECTIVES[campaignMission],v=cpPolarisThirdValue();if(otl)otl.textContent=cfg.thirdLabel;og.textContent=cfg.third==='relay'?Math.min(v,cfg.thirdTarget)+'/'+cfg.thirdTarget:Math.round(v)+'/80';if(otc)otc.style.display='inline-flex';const passed=cfg.third==='relay'?v>=cfg.thirdTarget:integrity>=80;og.parentElement.classList.toggle('complete',passed);og.parentElement.classList.toggle('danger',cfg.third!=='relay'&&integrity<80)}if(oec){oec.classList.remove('ci-oe-required');oec.style.display=showOE?'inline-flex':'none';}
 if(oc)oc.textContent=campaignMission==='RETRO'?Math.round(c)+'%':Math.round(campaignCompromise)+'/'+((campaignMission==='01-05'||campaignMission==='02-05')?'50':'60');
 or.parentElement.classList.toggle('complete',campaignMission==='ARCADE'?arcadeStreak>=5:campaignCorrect>=resolveTarget);
 if(oi&&oi.parentElement){oi.parentElement.classList.toggle('complete',secondaryComplete);oi.parentElement.classList.remove('danger')}
 if(/^05-0[2-5]$/.test(campaignMission||'')){const m=cpTempestMetrics(),complete=campaignMission==='05-02'?m.corroborated>=2:campaignMission==='05-03'||campaignMission==='05-05'?m.associations>=2:m.prioritized>=3;og.parentElement.classList.toggle('complete',complete);og.parentElement.classList.remove('danger')}else if(campaignMission==='04-01'){const v=mirageMissionValues();og.parentElement.classList.toggle('complete',v[2]>=3);og.parentElement.classList.remove('danger')}else if(campaignMission==='04-02'){const v=mirageMissionValues();og.parentElement.classList.toggle('complete',v[2]>=2);og.parentElement.classList.remove('danger')}else if(campaignMission==='04-03'){const v=mirageMissionValues();og.parentElement.classList.toggle('complete',v[2]>=5);og.parentElement.classList.remove('danger')}else if(/^04-0[45]$/.test(campaignMission||'')){const v=mirageMissionValues();og.parentElement.classList.toggle('complete',v[2]>=6);og.parentElement.classList.remove('danger')}else if(/^03-0[1-5]$/.test(campaignMission||'')){const m=VERDANT_MISSIONS[campaignMission],v=cpVerdantUiValues;og.parentElement.classList.toggle('complete',v[2]>=m.goals[2]);og.parentElement.classList.remove('danger')}else{og.parentElement.classList.toggle('complete',integrity>=80);og.parentElement.classList.toggle('danger',integrity<80);}
 if(oc&&oc.parentElement){oc.parentElement.classList.toggle('complete',showOE&&campaignCompromise<60);oc.parentElement.classList.toggle('danger',showOE&&campaignCompromise>=50)}
 let od=$('#objDegraded');if(od)od.textContent=cpDegradedCount()+' / 5 // FLOOR '+cpCompromiseFloor()+'%';
 cpRefreshStatusColors();


 /* .155 MIRAGE / TEMPEST / POLARIS objective reconciliation */

 if (ot) {
     const mission = campaignMission || '';

     const renderExtraObjective = (
         id, show, label, value, complete, danger = false
     ) => {
         let chip = document.getElementById(id);

         if (!chip && !show) return;

         if (!chip) {
             chip = document.createElement('span');
             chip.id = id;
             chip.className = 'objective-chip campaign-inline-objective';
             chip.innerHTML = '<em></em><b></b>';
             ot.appendChild(chip);
         }

         chip.hidden = !show;
         chip.style.display = show ? 'inline-flex' : 'none';

         if (!show) {
             chip.classList.remove('complete','danger');
             return;
         }

         chip.querySelector('em').textContent = label;
         chip.querySelector('b').textContent = value;
         chip.classList.toggle('complete', complete);
         chip.classList.toggle('danger', danger);
     };

     const mirageFinal = mission === '04-05';

     renderExtraObjective(
         'ciMirageAssessmentObjective',
         mirageFinal,
         'ASSESSMENT',
         mirageFinal
             ? (mirageAssessment
                 ? 'SUBMITTED'
                 : mirageAssessmentReady()
                     ? 'READY'
                     : 'PENDING')
             : '',
         mirageFinal && mirageAssessment === 'WARNING',
         mirageFinal && !!mirageAssessment &&
             mirageAssessment !== 'WARNING'
     );

     const tempestMission = /^05-0[2-5]$/.test(mission);
     if (mission === '05-01' && og && otc && otl) {
         otc.style.display = 'inline-flex';
         otl.textContent = 'INTEGRITY';
         og.textContent = Math.round(integrity) + '/80';
         otc.classList.toggle('complete', integrity >= 80);
         otc.classList.toggle('danger', integrity < 80);
     }

     renderExtraObjective(
         'ciTempestIntegrityObjective',
         tempestMission,
         'INTEGRITY',
         Math.round(integrity) + '/80',
         integrity >= 80,
         integrity < 80
     );

     const tempestExtra = document.getElementById(
         'tempestObjectiveExtra'
     );

     if (tempestExtra) {
         let complete = false;

         if (mission === '05-04' || mission === '05-05') {
             const m = cpTempestMetrics();
             const g = TEMPEST_CAMPAIGN_OBJECTIVES[mission];

             complete = mission === '05-04'
                 ? m.legitimate >= g.legitimate
                 : m.prioritized >= g.prioritized &&
                   m.sustainedMs >= g.sustainedMs;
         }

         tempestExtra.classList.toggle('complete', complete);
         tempestExtra.classList.remove('danger');
     }

     renderExtraObjective(
         'ciPolarisIntegrityObjective',
         mission === '06-05',
         'INTEGRITY',
         Math.round(integrity) + '/80',
         integrity >= 80,
         integrity < 80
     );

     if (/^06-0[1-5]$/.test(mission) && og) {
         const cfg = POLARIS_OBJECTIVES[mission];
         const value = cpPolarisThirdValue();
         const relay = cfg.third === 'relay';

         og.parentElement.classList.toggle(
             'complete',
             relay ? value >= cfg.thirdTarget : integrity >= 80
         );

         og.parentElement.classList.toggle(
             'danger',
             !relay && integrity < 80
         );
     }
 }

 /* End .155 MIRAGE / TEMPEST / POLARIS objective reconciliation */

 /* .155 VERDANT objective terminology */
 if (campaignMission === '03-05') {
     if (or && or.previousElementSibling) {
         or.previousElementSibling.textContent = 'ACTIONABLE';
     }
     const label = document.getElementById('objectiveSecondaryLabel');
     if (label) label.textContent = 'LEGITIMATE';
     if (otl) otl.textContent = 'CLASSIFIED';
 }

 /* .155 KESTREL / VANTAGE objective reconciliation */
 const ciObjectiveMission = campaignMission || '';
 const ciKestrelObjective = /^01-0[1-5]$/.test(ciObjectiveMission);
 const ciVantageNetwork = /^02-0[45]$/.test(ciObjectiveMission);

 if (ciKestrelObjective && og && otc && otl) {
     otc.style.display = 'inline-flex';
     otl.textContent = 'INTEGRITY';
     og.textContent = Math.round(integrity) + '/80';
     og.parentElement.classList.toggle('complete', integrity >= 80);
     og.parentElement.classList.toggle('danger', integrity < 80);
 }

 if (ciVantageNetwork && og && otc && otl) {
     const stats = campaign02Stats();
     otc.style.display = 'inline-flex';
     otl.textContent = 'NETWORK';
     og.textContent = stats.established + '/1';
     og.parentElement.classList.toggle('complete', stats.established >= 1);
     og.parentElement.classList.remove('danger');
 }

 if (oc && oc.parentElement &&
     ['01-04','01-05','02-04','02-05'].includes(ciObjectiveMission)) {
     const limit = ['01-05','02-05'].includes(ciObjectiveMission) ? 50 : 60;
     oc.parentElement.classList.add('ci-oe-required');
      oc.parentElement.style.display = 'inline-flex';
      oc.textContent = Math.round(campaignCompromise) + '% / <' + limit + '%';
     oc.parentElement.classList.toggle('complete', campaignCompromise < limit);
     oc.parentElement.classList.toggle('danger', campaignCompromise >= limit);
 }

 if (ot) {
     let chip = document.getElementById('ciVantageIntegrityObjective');

     if (!chip) {
         chip = document.createElement('span');
         chip.id = 'ciVantageIntegrityObjective';
         chip.className = 'objective-chip campaign-inline-objective';
         chip.innerHTML = '<em>INTEGRITY</em><b></b>';
         ot.appendChild(chip);
     }

     const show = ciObjectiveMission === '02-05';
     chip.hidden = !show;
     chip.style.display = show ? 'inline-flex' : 'none';

     if (show) {
         chip.querySelector('b').textContent = Math.round(integrity) + '/80';
         chip.classList.toggle('complete', integrity >= 80);
         chip.classList.toggle('danger', integrity < 80);
     }
 }

}
B.forEach(cpRenderBlueSite);$('#active').textContent=/^04-0[1-5]$/.test(campaignMission||'')?mirageTraffic.length:T.filter(t=>!t.done).length;$('#cap').textContent=/^04-0[1-5]$/.test(campaignMission||'')?mirageTraffic.length:p.cap;$('#isrTop').textContent=displayMode(A.mode);let mb=$('#isrModeBadge');mb.textContent=A.controlSelected?'ISR // CONTROL ACTIVE // SELECT DESTINATION':A.mode==='ENROUTE'?'ISR // ENROUTE':A.mode==='LOITER_ENTRY'?'ISR // ESTABLISHING LOITER':A.mode==='LOITER_EXIT'?'ISR // DEPARTING LOITER':A.mode==='LOITER'?'ISR // LOITERING':A.mode==='ON_STATION'?'ISR // ON STATION':'ISR // STANDBY';mb.classList.toggle('active',A.controlSelected);const sitePanel=$('#sites');if(sitePanel)sitePanel.innerHTML='';const pp=$('#passiveIsrPanel'),pb=$('#passiveDeploy'),it=$('#isrTask');if(pp){pp.classList.remove('hidden');pp.classList.toggle('passive-unavailable',!passiveEnabled())}if(it){it.textContent=A.controlSelected?'CANCEL ISR TASKING':(A.mode==='ON_STATION'||A.mode==='IDLE'?'TASK ISR':'RETASK ISR');it.classList.toggle('deploying',A.controlSelected)}if(passiveEnabled()){const pc=$('#passiveCredits'),pn=$('#passiveCount'),ph=$('#passiveHint');if(pc)pc.textContent=passiveCredits;if(pn)pn.textContent=passiveNodes.length+' / '+PASSIVE_MAX;if(pb){const cost=passiveCost(),maxed=passiveNodes.length>=PASSIVE_MAX;pb.textContent=maxed?'NODE LIMIT // 9 / 9':(passiveDeployMode?'CANCEL DEPLOYMENT':'DEPLOY NODE // '+cost);pb.disabled=!running||(campaignMission==='TUTORIAL'&&!(tutorialStep===6||tutorialStep===7))||(!passiveDeployMode&&(maxed||passiveCredits<cost));pb.classList.toggle('deploying',passiveDeployMode)}if(ph)ph.textContent=ewoTargetMode?'EWO TARGETING // SELECT SWEEP ORIGIN':passiveDeployMode?'SELECT A POINT ON THE MAP // NODE FOOTPRINT '+PASSIVE_RADIUS:'Correct +10 // interrupt +10 // NAI: 3 nodes / 4 hex max // SUPPLY '+supplyPackages+'/1';const su=$('#supplyUse');if(su){su.textContent=supplyRepairMode?'CANCEL SUPPLY TARGETING':'SUPPLY // '+supplyPackages+' / 1'+(supplyPackages?' // READY':'');su.disabled=!running||supplyPackages<1||(campaignMission==='TUTORIAL'&&tutorialStep<9);}const ew=$('#ewoSweep');if(ew){ew.textContent=ewoTargetMode?'CANCEL EWO TARGETING':'EWO SWEEP // '+EWO_COST+' // BUY';ew.disabled=!running||(campaignMission==='TUTORIAL'&&tutorialStep!==8)||(!ewoTargetMode&&(passiveCredits<EWO_COST||!T.some(t=>!t.done&&t.type==='UNKNOWN')))}}detail()}/* CI ISR RENDERING // CONDITIONAL SVG MUTATIONS */
function ciISRRenderAttribute(el,name,value){
    const next=String(value);
    if(el.getAttribute(name)!==next){
        el.setAttribute(name,next);
    }
}
/* END CI ISR RENDERING */
function geometry(){let now=performance.now();if(running&&A.mode==='ENROUTE'&&valid(A.dest)&&now-A.lastMove>700&&!stallLogged){stallLogged=true;log('ISR MONITOR // STALL DETECTED')}{const k=activeOA==='VERDANT'?cpVerdantSymbolAspect():1;const sensorR=cpEffectiveISRRadius();ciISRRenderAttribute($('#sf'),'r',sensorR);ciISRRenderAttribute($('#sr'),'r',sensorR);ciISRRenderAttribute($('#sensor'),'transform',`translate(${A.x} ${A.y}) scale(${k} 1)`);ciISRRenderAttribute($('#asset'),'transform',`translate(${A.x} ${A.y}) scale(${k} 1)`);}ciRefreshOperationalISRIdentity();ciISRRenderAttribute($('#plane'),'transform',`rotate(${A.heading})`);ciISRRenderAttribute($('#halo'),'stroke-opacity',A.controlSelected?'.8':'0');ciISRRenderAttribute($('#alabel'),'x',A.x+31);ciISRRenderAttribute($('#alabel'),'y',A.y+5);if(valid(A.dest)){ ciISRRenderAttribute($('#wp'),'visibility','visible');ciISRRenderAttribute($('#route'),'x1',A.x);ciISRRenderAttribute($('#route'),'y1',A.y);ciISRRenderAttribute($('#route'),'x2',A.dest.x);ciISRRenderAttribute($('#route'),'y2',A.dest.y);ciISRRenderAttribute($('#dest'),'cx',A.dest.x);ciISRRenderAttribute($('#dest'),'cy',A.dest.y)}else ciISRRenderAttribute($('#wp'),'visibility','hidden');if(col){ciISRRenderAttribute($('#beam'),'visibility','visible');ciISRRenderAttribute($('#beamLine'),'x1',A.x);ciISRRenderAttribute($('#beamLine'),'y1',A.y);ciISRRenderAttribute($('#beamLine'),'x2',col.x);ciISRRenderAttribute($('#beamLine'),'y2',col.y)}else ciISRRenderAttribute($('#beam'),'visibility','hidden');ciDrawContactBatch(T)}function diagnostic(now){if(now-lastDiag<100)return;lastDiag=now;let age=Math.round(now-A.lastMove),stall=running&&A.mode==='ENROUTE'&&valid(A.dest)&&age>700;
if(stall&&!stallLogged){
 stallLogged=true;
 rec('STALL',`mode=${A.mode} pos=${A.x.toFixed(2)},${A.y.toFixed(2)} dest=${A.dest.x.toFixed(2)},${A.dest.y.toFixed(2)} age=${age} gap=${C.maxGap.toFixed(1)}`);
}
if(!$('#devPanel')?.open)return;
$('#diagStatus').textContent=stall?'ISR STALL DETECTED':'NOMINAL';$('#diagStatus').classList.toggle('stall',stall);$('#diag1').textContent=`FPS ${C.fps} | RAF ${C.raf} | GAP ${Math.round(C.maxGap)}ms | ERR ${C.errors}`;$('#diag2').textContent=`ISR POINTER ${C.isr} | MAP POINTER ${C.map} | TRACK POINTER ${C.track} | ORDERS ${C.orders}`;$('#diag3').textContent=`MODE ${A.mode} | POS ${A.x.toFixed(1)},${A.y.toFixed(1)} | DEST ${valid(A.dest)?A.dest.x.toFixed(1)+','+A.dest.y.toFixed(1):'--'} | MOVE AGE ${age}ms`;let vv=window.visualViewport,vw=Math.round(window.innerWidth),vh=Math.round(window.innerHeight),vww=vv?Math.round(vv.width):vw,vvh=vv?Math.round(vv.height):vh,vs=vv?vv.scale:1;$('#viewportDiag').textContent=`VIEWPORT // ${vw}x${vh} -> ${vww}x${vvh} | SCALE ${vs.toFixed(2)}`;}function diagText(){return [`CONTACT IMMINENT v0.11.6.164 OA KESTREL / OA VANTAGE CAMPAIGN RUNTIME DIAGNOSTICS`,new Date().toISOString(),`running=${running} phase=${phase} score=${Math.round(score)} integrity=${integrity} compromise=${compromise().toFixed(2)}`,`fps=${C.fps} raf=${C.raf} maxGapMs=${C.maxGap.toFixed(1)} errors=${C.errors}`,`isrClicks=${C.isr} mapClicks=${C.map} trackClicks=${C.track} orders=${C.orders}`,`mode=${A.mode} pos=${A.x.toFixed(2)},${A.y.toFixed(2)} dest=${valid(A.dest)?A.dest.x.toFixed(2)+','+A.dest.y.toFixed(2):'--'} moveAgeMs=${Math.round(performance.now()-A.lastMove)}`,'','ROLLING DEBUG LOG',...dbg].join('\n')}async function copyDiag(){let t=diagText();try{await navigator.clipboard.writeText(t);log('DIAGNOSTICS // COPIED')}catch(e){rec('COPY_FAIL',String(e));let ta=document.createElement('textarea');ta.value=t;document.body.append(ta);ta.select();document.execCommand('copy');ta.remove();log('DIAGNOSTICS // COPIED')}}function saveDiag(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([diagText()],{type:'text/plain'}));a.download='contact-imminent-v0.11.6.164-debug.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),(cpFusionActive()?600:1000));log('DIAGNOSTICS // SAVED')}function cpFailKestrelTimeout(){
 if(campaignFinished)return;
 const id=campaignMission;
 if(!/^01-0[1-3]$/.test(id||''))return;
 campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;
 A.dest=null;A.mode='IDLE';
 const w=$('#hostileCollectionWarning');if(w)w.classList.add('hidden');
 const lead=id==='01-01'?'INITIAL OPERATIONAL PICTURE INCOMPLETE':id==='01-02'?'PATTERN OF ACTIVITY INCOMPLETE':'INDICATORS ASSESSED INCOMPLETE';
 let detail='';
 if(id==='01-01')detail='<br>CONTACTS IDENTIFIED&nbsp;&nbsp;&nbsp;&nbsp;'+campaignIds+'<br>CORRECT DISPOSITIONS&nbsp;&nbsp;'+campaignCorrect;
 if(id==='01-02')detail='<br>CONTACTS RESOLVED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignCorrect+'<br>MOBILE CONTACTS&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.max(0,campaignCorrect-campaignStationaryAssessed)+'<br>STATIONARY ASSESSED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignStationaryAssessed;
 if(id==='01-03')detail='<br>CONTACTS RESOLVED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignCorrect+'<br>SITE-PROXIMITY EVENTS&nbsp;&nbsp;&nbsp;'+campaignProximityAssessed;
 $('#resultTitle').textContent='CONDITIONS NOT SET';
 $('#resultBody').innerHTML='OA KESTREL<br>'+lead+' // TIME EXPIRED'+detail+
  '<br>HOSTILE / IRREGULAR&nbsp;&nbsp;&nbsp;'+campaignThreatResolved+
  '<br>FRIENDLY / NEUTRAL&nbsp;&nbsp;&nbsp;'+campaignNonThreatResolved+
  '<br>INTELLIGENCE INTEGRITY&nbsp;'+Math.round(integrity)+'%'+
  '<br>SCORE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.max(0,Math.round(score));
 $('#resultContinue').classList.add('hidden');
 $('#resultRetry').classList.remove('hidden');
 $('#campaignResult').classList.remove('hidden');
 outcomeFeedback(false);
}function finish(){if(!running)return;if(cpPolarisId()){cpPolarisFinish(false,'TIME EXPIRED');return;}if(/^02-/.test(campaignMission||'')){cpFinishCampaign02(false);return;}if(/^01-0[1-3]$/.test(campaignMission||'')){cpFailKestrelTimeout();return;}if(campaignMission==='01-04'){cpFinish0104('TIMEOUT');return;}if(campaignMission==='01-05'){cpFinish0105('TIMEOUT');return;}running=false;stopCollect();A.dest=null;A.mode='IDLE';let c=compromise();$('#endTitle').textContent=c<60?'CONDITIONS HAVE BEEN SET':'CONDITIONS NOT SET';$('#fs').textContent=Math.max(0,Math.round(score));$('#fr').textContent=resolved;$('#fi').textContent=ints;$('#fc').textContent=Math.round(c)+'%';$('#end').classList.add('show');ui(true)}function headerMissionTitle(){
 const id=campaignMission||'';
 const kestrel={'01-01':'ESTABLISH','01-02':'PATTERN','01-03':'INDICATORS','01-04':'CONTESTED','01-05':'CONDITIONS SET'};
 if(kestrel[id])return id+' // '+kestrel[id];
 if(/^02-0[1-5]$/.test(id))return id+' // '+(C02[id]?.title||'VANTAGE');
 if(/^03-0[1-5]$/.test(id))return id+' // '+(VERDANT_MISSIONS[id]?.title||'VERDANT');
 if(/^04-0[1-5]$/.test(id))return id+' // '+(MIRAGE_MISSIONS[id]?.title||'MIRAGE');
 if(/^05-0[1-5]$/.test(id))return id+' // '+(TEMPEST_BRIEFS[id]?.title||'TEMPEST');
 if(/^06-0[1-5]$/.test(id))return id+' // '+(POLARIS_BRIEFS[id]?.title||'POLARIS');
 if(id==='ARCADE')return 'ARCADE // SURVIVAL';
 if(id==='RETRO')return 'RETRO // SURVIVE';
 if(id==='TUTORIAL')return 'TRAINING // COMMAND ORIENTATION';
 return 'OA KESTREL // OPERATIONS';
}/* CI DEPLOYMENT COUNTDOWN // ACTIVE FRAME TIMING */
let ciDeploymentActive=null;

function ciDeploymentDispose(){
    ciDeploymentActive=null;
}

function ciDeploymentSuspend(){
    if(ciDeploymentActive)ciDeploymentActive.last=null;
}

function ciDeploymentSchedule(callback,delay){
    ciDeploymentActive={
        generation:ciRuntimeGeneration,
        mission:campaignMission,
        callback,
        remaining:delay,
        last:performance.now()
    };
}

function ciDeploymentTick(now){
    const task=ciDeploymentActive;
    if(!task)return;

    if(!ciRuntimeCurrent(task.generation,task.mission)||
       window.CP_MENU){
        ciDeploymentDispose();
        return;
    }

    if(window.CP_PAUSED||document.hidden||ciGameplayPageHidden){
        ciDeploymentSuspend();
        return;
    }

    if(task.last!==null){
        task.remaining-=Math.max(0,now-task.last);
    }

    task.last=now;

    if(task.remaining>0)return;

    ciDeploymentActive=null;
    task.callback();
}
/* END CI DEPLOYMENT COUNTDOWN */
/* CI GAMEPLAY SCHEDULER // SINGLE FRAME OWNER */
let ciGameplayFrame=null;
let ciGameplayFrameEpoch=0;
let ciGameplayArmed=false;
let ciGameplayHasRun=false;
let ciGameplayPageHidden=false;

/* Controller menu lifecycle */

let ciControllerMenuFrame = null;
let ciControllerMenuFaulted = false;
let ciControllerMenuOwner = null;

/* .152 Pointer Interaction Protection */
let ciControllerPointerMode = false;
let ciControllerPointerHeld = false;
let ciControllerPointerReleaseRequired = false;



/* Controller confirmation interface */

let ciControllerConfirmationPending = null;

function ciControllerConfirm(message) {
    if (ciControllerConfirmationPending) {
        return Promise.resolve(false);
    }

    let overlay = document.getElementById(
        'ciControllerConfirmation'
    );

    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'ciControllerConfirmation';
        overlay.className = 'gameoverlay hidden';

        overlay.setAttribute('role','alertdialog');
        overlay.setAttribute('aria-modal','true');
        overlay.setAttribute(
            'aria-labelledby',
            'ciControllerConfirmationTitle'
        );

        overlay.style.zIndex = '2147483100';

        overlay.innerHTML =
            '<div class="menupanel">' +
            '<div class="menu-kicker">CONFIRM ACTION</div>' +
            '<div id="ciControllerConfirmationTitle" ' +
            'class="menu-title small">ARE YOU SURE?</div>' +
            '<p id="ciControllerConfirmationMessage" ' +
            'class="brief-copy"></p>' +
            '<button id="ciControllerConfirmCancel" ' +
            'class="menu-primary">CANCEL</button>' +
            '<button id="ciControllerConfirmAccept" ' +
            'class="menu-secondary active">CONFIRM</button>' +
            '</div>';

        document.body.appendChild(overlay);

        document.getElementById(
            'ciControllerConfirmCancel'
        ).addEventListener('click',()=>{
            ciControllerResolveConfirmation(false);
        });

        document.getElementById(
            'ciControllerConfirmAccept'
        ).addEventListener('click',()=>{
            ciControllerResolveConfirmation(true);
        });
    }

    document.getElementById(
        'ciControllerConfirmationMessage'
    ).textContent = String(message);

    overlay.classList.remove('hidden');

    window.CIController?.reset();
    window.CIControllerMenu?.leave();
    ciControllerMenuOwner = null;

    return new Promise(resolve=>{
        ciControllerConfirmationPending = resolve;
    });
}

window.CIControllerConfirm = ciControllerConfirm;

function ciControllerResolveConfirmation(accepted) {
    const resolve = ciControllerConfirmationPending;

    if (!resolve) return;

    ciControllerConfirmationPending = null;

    document.getElementById(
        'ciControllerConfirmation'
    )?.classList.add('hidden');

    window.CIControllerMenu?.leave();
    window.CIController?.reset();

    ciControllerMenuOwner = null;

    resolve(accepted === true);
}

/* End controller confirmation interface */

function ciControllerMenuContext() {
    const menu = window.CIControllerMenu;

    if (!menu ||
        document.hidden ||
        !document.hasFocus() ||
        ciGameplayPageHidden) return null;

    /* .155 Retro AAR Controller Context */
    const retroResult = document.querySelector(
        'body.retro-mode #end.show'
    );

    if (retroResult && menu.visible(retroResult)) {
        return retroResult;
    }
    /* END .155 Retro AAR Controller Context */

    if(ciEclipseActive()){
        if(ciEclipseAARActive()){
            const root=ciEclipseAARSession.root;
            return menu.visible(root)?root:null;
        }

        if(!ciEclipseCommandHoldActive() ||
           !document.body.classList.contains(
               'ci-eclipse-shared-command-hold'
           ))return null;

        for(const id of [
            'ciControllerCaptureDialog',
            'ciControllerConfirmation',
            'abortConfirmation',
            'controllerConfigMenu',
            'settingsMenu',
            'utilityMenu',
            'operationalReferenceMenu',
            'pauseMenu'
        ]){
            const el=document.getElementById(id);
            if(menu.visible(el))return el;
        }

        return null;
    }

    if (!window.CP_MENU &&
        !window.CP_PAUSED) return null;

    const visible = id => {
        const el = document.getElementById(id);
        return menu.visible(el) ? el : null;
    };

    if(document.getElementById('ciCredits').open)return document.getElementById('ciCredits');
    // Modal contexts take precedence.
    for (const id of [
        'ciControllerCaptureDialog',
        'ciControllerConfirmation',
        'abortConfirmation',
        'globalPlanning',
        'settingsMenu',
        'utilityMenu',
        'operationalReferenceMenu',
        'pauseMenu'
    ]) {
        const el = visible(id);
        if (el) return el;
    }

    const overlays = Array.from(
        document.querySelectorAll('.gameoverlay')
    ).filter(el =>
        el.id !== 'mirageAssessmentOverlay' &&
        menu.visible(el)
    );

    if (overlays.length) {
        return overlays[overlays.length - 1];
    }

    return visible('startScreen');
}

function ciControllerMenuBack(root) {
    if(root.id==='ciCredits'){ciCloseCredits();return;}
    if (root.id === 'ciControllerCaptureDialog') {
        ciControllerCaptureCancel();
        return;
    }
    if (root.id === 'globalMenu') {
        if (ciControllerGlobeCursor.active ||
            ciControllerGlobalMode === 'activity') {
            ciControllerGlobalRegionMode();
            return;
        }
    }
    if (
        root.id === 'controllerConfigMenu' &&
        !window.CIControllerMenu?.editing
    ) {
        document.getElementById('controllerConfigBack')?.click();
        return;
    }
    const menu = window.CIControllerMenu;

    if (menu.editing) {
        menu.stopEditing();
        return;
    }

    const backIds = {
        ciControllerConfirmation: 'ciControllerConfirmCancel',
        abortConfirmation: 'abortCancelBtn',
        globalPlanning: 'planningClose',
        globalMenu: 'globalBack',
        settingsMenu: 'settingsBack',
        utilityMenu: 'utilityBack',
        operationalReferenceMenu: 'operationalReferenceBack',
        pauseMenu: 'resumeBtn',
        campaignMenu: 'campaignBack',
        arcadeBriefing: 'arcadeBack',
        tutorialBriefing: 'tutorialBack',
        hangarMenu: 'hangarBack',
        commandProfileMenu: 'commandProfileBack',
        campaignResult: 'resultReturnCommand',
        arcadeResult: 'arcadeMenuBtn',
        briefing0701: 'briefBack0701',
        briefing0101: 'briefBack',
        briefing02: 'briefing02Back',
        briefingTempest: 'tempestBriefBack',
        briefingPolaris: 'polarisBriefBack'
    };

    let id = backIds[root.id];

    if (!id && /^briefing\d{4}$/.test(root.id)) {
        id = 'briefBack' + root.id.slice(-4);
    }

    const target = id
        ? document.getElementById(id)
        : null;

    if (menu.available(target)) {
        target.click();
    }
}



/* Controller geographic navigation */

const ciControllerPlanningCursor = {
    x: 0.5,
    y: 0.5,
    active: false,
    element: null
};

let ciControllerGeoLast = 0;

/* .154 Global Operations selection ownership */

let ciControllerGlobalMode = 'region';

function ciControllerGlobalRegionMode() {
    ciControllerGlobalMode = 'region';
    ciControllerGlobeHide();

    window.CIControllerMenu?.selected?.classList.remove(
        'ci-controller-focused'
    );
}

function ciControllerGlobalActivityControls() {
    const menu = window.CIControllerMenu;

    return [
        'globalCampaign',
        'globalArcade',
        'globalPlanNAI',
        'globalTraining',
        'globalAudioBtn',
        'globalBack'
    ].map(id => document.getElementById(id))
        .filter(el => menu.available(el));
}

function ciControllerGlobalActivityMode(systemOnly=false) {
    const menu = window.CIControllerMenu;

    const controls = ciControllerGlobalActivityControls();

    const target = systemOnly
        ? controls.find(el => el.id === 'globalTraining')
        : controls.find(el => el.closest('#globalActivities'));

    if (!target) return false;

    ciControllerGlobeHide();
    ciControllerGlobalMode = 'activity';
    menu.focus(target);

    return true;
}

function ciControllerGlobalActivityMove(delta) {
    const menu = window.CIControllerMenu;
    const controls = ciControllerGlobalActivityControls();

    if (!controls.length) return false;

    const current = controls.indexOf(menu.selected);

    const next = current < 0
        ? (delta > 0 ? 0 : controls.length - 1)
        : (current + delta + controls.length) % controls.length;

    return menu.focus(controls[next]);
}

function ciControllerPlanningCursorHide() {
    ciControllerPlanningCursor.active = false;
    if (ciControllerMenuOwner?.id !== "globalMenu") {
        ciControllerGlobeHide();
    }
    const el = ciControllerPlanningCursor.element;

    if (el) el.style.display = 'none';
}

function ciControllerPlanningCursorRender() {
    const map = document.getElementById('planningMap');

    if (!map) return;

    let el = ciControllerPlanningCursor.element;

    if (!el || !el.isConnected) {
        el = document.createElement('div');
        el.id = 'ciControllerPlanningCursor';
        el.setAttribute('aria-hidden','true');

        Object.assign(el.style,{
            position:'fixed',
            width:'34px',
            height:'34px',
            color:'#ffffff',
            filter:'drop-shadow(0 1px 2px #000)',
            transform:'translate(-50%,-50%)',
            pointerEvents:'none',
            zIndex:'2147483000'
        });

        el.innerHTML =
            '<svg viewBox="0 0 40 40" width="100%" height="100%">' +
            '<circle cx="20" cy="20" r="12" fill="none" ' +
            'stroke="currentColor" stroke-width="1.7"/>' +
            '<path d="M0 20H10 M30 20H40 M20 0V10 M20 30V40" ' +
            'fill="none" stroke="currentColor" stroke-width="2"/>' +
            '<circle cx="20" cy="20" r="1.5" fill="currentColor"/>' +
            '</svg>';

        document.body.appendChild(el);
        ciControllerPlanningCursor.element = el;
    }

    const r = map.getBoundingClientRect();
    if (!r.width || !r.height) return;

    el.style.left =
        (r.left + r.width *
            ciControllerPlanningCursor.x) + 'px';

    el.style.top =
        (r.top + r.height *
            ciControllerPlanningCursor.y) + 'px';

    el.style.color =
        !globalPlanningCommitted &&
        globalPlanningDrag < 0 &&
        globalPlanningPoints.length < 4
            ? '#ffffff'
            : '#ffb547';

    el.style.display = 'block';
}

function ciControllerPlanningPlace() {
    if (!globalSelectedOA ||
        globalPlanningCommitted ||
        globalPlanningDrag >= 0 ||
        globalPlanningPoints.length >= 4) return;

    const map = document.getElementById('planningMap');

    if (!map) return;

    const r = map.getBoundingClientRect();
    if (!r.width || !r.height) return;

    placeGlobalNAI({
        target: map,
        clientX: r.left + r.width *
            ciControllerPlanningCursor.x,
        clientY: r.top + r.height *
            ciControllerPlanningCursor.y
    });

    ciControllerPlanningCursorRender();
}


/* Controller globe geographic targeting */

const ciControllerGlobeCursor = {
    x: .5,
    y: .5,
    active: false,
    element: null,
    target: null
};

/* BEGIN CI158 ECLIPSE // PROTOTYPE INTEGRATION */

let ciEclipseScene = null;
let ciEclipseHost = null;
let ciEclipseGlobalMenu = null;
let ciEclipsePreviousFocus = null;
let ciEclipseControllerRelease = false;
let ciEclipseExitArmed = false;
let ciEclipsePauseRevision = -1;
let ciEclipseClosing = false;
let ciEclipseTransitionTimer = null;
let ciEclipseMissionContext = null;
let ciEclipseSelector = null;
let ciEclipseSelectorArmed = false;
let ciEclipseSelectorIndex = 0;

const CI_ECLIPSE_POLARIS_KEY='ci-c06-05-complete';
const CI_ECLIPSE_COMPLETE_KEY='ci-c07-01-complete';

/* BEGIN DEV21 // ECLIPSE OUTCOME PERSISTENCE */

const CI_ECLIPSE_ARCADE_BEST_KEY='ci-eclipse-arcade-best-seconds';

function ciEclipseArcadeBest(){
    const raw=localStorage.getItem(
        CI_ECLIPSE_ARCADE_BEST_KEY
    );

    if(raw===null || !/^\d+$/.test(raw))return 0;

    const value=Number(raw);

    return Number.isSafeInteger(value) && value>=0
        ?value:0;
}

/* BEGIN CI158 ORBITAL COMMENDATIONS */

const ciEclipseCommendationProcessed=new WeakSet();

function ciEclipseCommendationCriteria(result){
    if(!result || result.outcome!=='DEFEAT')return [];

    const context=result.missionContext;

    if(!context ||
       context.operation!=='ECLIPSE' ||
       context.persistenceAllowed!==true)return [];

    const campaign=context.mode==='CAMPAIGN' &&
        context.missionId==='07-01';

    const arcade=context.mode==='ARCADE' &&
        context.missionId==='ARCADE-07';

    if(!campaign&&!arcade)return [];

    const values=[
        result.hostileDestroyed,
        result.irregularDestroyed,
        result.friendlyDestroyed,
        result.neutralDestroyed,
        result.destroyed,
        result.seconds
    ];

    if(!values.every(value=>
        Number.isSafeInteger(value)&&value>=0
    ))return [];

    const enemy=result.hostileDestroyed+
        result.irregularDestroyed;

    const collateral=result.friendlyDestroyed+
        result.neutralDestroyed;

    if(!Number.isSafeInteger(enemy+collateral) ||
       enemy+collateral!==result.destroyed)return [];

    const awards=[];

    if(enemy>=25)awards.push('orbital-sentinel');

    if(enemy>=10&&collateral===0){
        awards.push('cyber-superiority');
    }

    if(arcade&&result.seconds>=300){
        awards.push('against-all-odds');
    }

    return awards;
}

function ciEclipseCommendationFinalize(result,status){
    if(!result ||
       typeof result!=='object' ||
       !Object.isFrozen(result) ||
       ciEclipseCommendationProcessed.has(result))return [];

    if(!ciEclipseActive() ||
       ciEclipseClosing ||
       ciEclipseScene?.outcome?.()!==result ||
       !ciCommendationEligible() ||
       devAccessActive() ||
       devProgressionSimulationActive() ||
       devProgressionBypassActive())return [];

    const context=ciEclipseMissionContext;
    const reported=result.missionContext;

    if(!context||!reported||
       context.persistenceAllowed!==true ||
       reported.persistenceAllowed!==true ||
       context.operation!=='ECLIPSE' ||
       reported.operation!==context.operation ||
       reported.mode!==context.mode ||
       reported.missionId!==context.missionId)return [];

    if(![
        'CAMPAIGN_COMPLETE',
        'CAMPAIGN_ALREADY_COMPLETE',
        'ARCADE_NEW_RECORD',
        'ARCADE_RECORD_RETAINED'
    ].includes(status))return [];

    const state=ciCommendationReadForUpdate();

    if(!state)return [];

    const direct=[];

    for(const id of ciEclipseCommendationCriteria(result)){
        if(ciCommendationAward(state,id)){
            direct.push(id);
        }
    }

    const evaluated=ciCommendationEvaluate(state);
    const awards=[...direct,...evaluated.newlyEarned];

    if(awards.length &&
       !ciCommendationWrite(evaluated.state))return [];

    ciEclipseCommendationProcessed.add(result);

    if(awards.length){
        ciPublishCommendations(awards);
    }

    return awards;
}

/* CI158 ECLIPSE NARRATIVE LIFECYCLE */

function ciNarrativeEclipseEligible(){
    const context=ciEclipseMissionContext;

    return Boolean(
        ciNarrativeCampaignAdapter &&
        context &&
        context.mode==='CAMPAIGN' &&
        context.missionId==='07-01' &&
        context.persistenceAllowed===true &&
        !devAccessActive() &&
        !devProgressionSimulationActive() &&
        !devProgressionBypassActive()
    );
}

function ciNarrativeEclipseDeploy(continuation){
    if(!ciNarrativeEclipseEligible()){
        ciNarrativeEndOperation();
        continuation();
        return;
    }

    if(ciNarrativeDeploymentPending ||
       ciNarrativeRuntimeAdapter?.busy())return;

    const host=ciEclipseHost;
    const context=ciEclipseMissionContext;

    let continued=false;

    ciNarrativeDeploymentPending=true;
    ciEclipseSoundtrackPrepare();

    const proceed=()=>{
        if(continued)return;
        continued=true;

        ciNarrativeDeploymentPending=false;

        if(ciEclipseHost!==host ||
           ciEclipseMissionContext!==context ||
           ciEclipseClosing)return;

        continuation();
    };

    try{
        ciNarrativeCampaignAdapter.deploy(
            '07-01',proceed
        );
    }catch(error){
        console.error('ECLIPSE narrative deployment',error);
        ciNarrativeEndOperation();
        proceed();
    }
}

/* BEGIN CI158 CONTEXTUAL ORBITAL SOUNDTRACK */
let ciEclipseSoundtrackCombatSeconds=0;
let ciEclipseSoundtrackQuietSeconds=0;

function ciEclipseSoundtrackPrepare(){
 if(ciEclipseSoundtrackPhase==='opening')return;

 ciEclipseSoundtrackPhase='opening';
 ciEclipseSoundtrackCombatSeconds=0;
 ciEclipseSoundtrackQuietSeconds=0;

 ciSelectMusicContext('eclipseOpening',true);
 musicSetMode('mission');
}

function ciEclipseSoundtrackTick(dt,phase){
 if(!ciEclipseActive() || ciEclipseClosing)return;

 if(ciEclipseSoundtrackPhase!=='patrol' &&
    ciEclipseSoundtrackPhase!=='combat')return;

 if(!Number.isFinite(dt) || dt<=0 || dt>.05)return;

 const combat=phase==='ELEVATED' ||
              phase==='CONTESTED' ||
              phase==='OVERWHELMING' ||
              phase==='CRITICAL';

 if(combat){
  ciEclipseSoundtrackQuietSeconds=0;

  if(ciEclipseSoundtrackPhase==='patrol'){
   ciEclipseSoundtrackCombatSeconds+=dt;

   if(ciEclipseSoundtrackCombatSeconds>=2-1e-9){
    ciEclipseSoundtrackPhase='combat';
    ciEclipseSoundtrackCombatSeconds=0;
    ciSelectMusicContext('eclipseCombat');
   }
  }
 }else if(phase==='PATROL'){
  ciEclipseSoundtrackCombatSeconds=0;

  if(ciEclipseSoundtrackPhase==='combat'){
   ciEclipseSoundtrackQuietSeconds+=dt;

   if(ciEclipseSoundtrackQuietSeconds>=15-1e-9){
    ciEclipseSoundtrackPhase='patrol';
    ciEclipseSoundtrackQuietSeconds=0;
    ciSelectMusicContext('eclipsePatrol');
   }
  }
 }else{
  ciEclipseSoundtrackCombatSeconds=0;
  ciEclipseSoundtrackQuietSeconds=0;
 }
}

function ciEclipseSoundtrackTerminal(result,status){
 if(ciEclipseSoundtrackPhase==='terminal' ||
    status==='IGNORED')return;

 if(!ciEclipseActive() || ciEclipseClosing ||
    ciEclipseScene?.outcome?.()!==result)return;

 ciEclipseSoundtrackPhase='terminal';
 ciEclipseSoundtrackCombatSeconds=0;
 ciEclipseSoundtrackQuietSeconds=0;

 const canonical=
  result.outcome==='DEFEAT' &&
  result.missionContext?.mode==='CAMPAIGN' &&
  (status==='CAMPAIGN_COMPLETE' ||
   status==='CAMPAIGN_ALREADY_COMPLETE');

 ciSelectMusicContext(
  canonical?'eclipseEnding':'missionFailure',
  true
 );

 musicSetMode('mission');
}
/* END CI158 CONTEXTUAL ORBITAL SOUNDTRACK */

/* BEGIN CI158 ECLIPSE DEPLOYMENT SOUNDTRACK */
let ciEclipseSoundtrackGeneration=0;
let ciEclipseSoundtrackPhase='idle';

function ciEclipseSoundtrackBegin(){
 const generation=++ciEclipseSoundtrackGeneration;

 if(ciEclipseSoundtrackPhase!=='opening'){
  ciEclipseSoundtrackPrepare();
 }

 ciEclipseSoundtrackPhase='deployment';
 ciEclipseSoundtrackCombatSeconds=0;
 ciEclipseSoundtrackQuietSeconds=0;

 return function(context){
  if(generation!==ciEclipseSoundtrackGeneration ||
     !ciEclipseActive() ||
     ciEclipseClosing ||
     ciEclipseSoundtrackPhase!=='deployment'){
   return;
  }

  ciEclipseSoundtrackPhase='patrol';
  ciSelectMusicContext('eclipsePatrol');

  ciNarrativeEclipseStarted(context);
 };
}

function ciEclipseSoundtrackReset(){
 ++ciEclipseSoundtrackGeneration;
 ciEclipseSoundtrackPhase='idle';
 ciEclipseSoundtrackCombatSeconds=0;
 ciEclipseSoundtrackQuietSeconds=0;
}
/* END CI158 ECLIPSE DEPLOYMENT SOUNDTRACK */

function ciNarrativeEclipseStarted(context){
    if(!ciNarrativeEclipseEligible() ||
       !context ||
       context.mode!=='CAMPAIGN' ||
       context.missionId!=='07-01' ||
       context.persistenceAllowed!==true ||
       !ciEclipseActive() ||
       ciEclipseClosing)return;

    ciNarrativeGameplayStarted('07-01');
}
function ciNarrativeEclipseOutcome(status){
    if(!ciNarrativeCampaignAdapter)return;

    if(status!=='CAMPAIGN_COMPLETE' &&
       status!=='CAMPAIGN_ALREADY_COMPLETE')return;

    if(!ciNarrativeEclipseEligible())return;

    try{
        ciNarrativeCampaignAdapter.complete(
            '07-01','DEFEAT',()=>{}
        );
    }catch(error){
        console.error('ECLIPSE narrative completion',error);
    }
}

/* END CI158 ECLIPSE NARRATIVE LIFECYCLE */
function ciEclipseFinalizeOutcome(result){
    if(result?.outcome==="INTELLIGENCE_FAILURE"){
        if(!ciEclipseActive() || ciEclipseClosing ||
           ciEclipseScene?.outcome?.()!==result){
            return "IGNORED";
        }
        ciEclipseSoundtrackTerminal(result,"INTELLIGENCE_FAILURE");
        ciNarrativeEndOperation();
        return "INTELLIGENCE_FAILURE";
    }
    const status=ciEclipsePersistOutcome(result);

    try{
        ciEclipseCommendationFinalize(result,status);
    }catch(error){
        console.error('ECLIPSE commendation integration',error);
    }

    ciEclipseSoundtrackTerminal(result,status);
    ciNarrativeEclipseOutcome(status);

    return status;
}

/* END CI158 ORBITAL COMMENDATIONS */
function ciEclipsePersistOutcome(result){
    const context=ciEclipseMissionContext;
    const reported=result?.missionContext;

    if(!ciEclipseActive() || ciEclipseClosing ||
       !context || !reported ||
       result.outcome!=='DEFEAT' ||
       (context.mode!=='ARCADE' &&
        ((result.friendlyDestroyed || 0)>0 ||
         (result.neutralDestroyed || 0)>0))){
        return 'IGNORED';
    }

    // Only the current mounted scene owns a valid outcome.
    if(ciEclipseScene?.outcome?.()!==result){
        return 'IGNORED';
    }

    if(context.persistenceAllowed!==true ||
       reported.persistenceAllowed!==true ||
       devAccessActive() ||
       devProgressionBypassActive() ||
       devProgressionSimulationActive()){
        return 'NON_PERSISTENT';
    }

    if(reported.operation!=='ECLIPSE' ||
       reported.mode!==context.mode ||
       reported.missionId!==context.missionId){
        return 'IGNORED';
    }

    if(!Number.isSafeInteger(result.seconds) ||
       result.seconds<0){
        return 'IGNORED';
    }

    try{
        if(localStorage.getItem(
            CI_ECLIPSE_POLARIS_KEY
        )!=='1'){
            return 'LOCKED';
        }

        if(context.mode==='CAMPAIGN' &&
           context.missionId==='07-01' &&
           reported.persistence==='CAMPAIGN'){

            if(localStorage.getItem(
                CI_ECLIPSE_COMPLETE_KEY
            )==='1'){
                return 'CAMPAIGN_ALREADY_COMPLETE';
            }

            campaignProgressionWrite(
                CI_ECLIPSE_COMPLETE_KEY,'1'
            );

            return localStorage.getItem(
                CI_ECLIPSE_COMPLETE_KEY
            )==='1'
                ?'CAMPAIGN_COMPLETE'
                :'WRITE_FAILED';
        }

        if(context.mode==='ARCADE' &&
           context.missionId==='ARCADE-07' &&
           reported.persistence==='ARCADE'){

            if(localStorage.getItem(
                CI_ECLIPSE_COMPLETE_KEY
            )!=='1'){
                return 'LOCKED';
            }

            if(result.seconds<=ciEclipseArcadeBest()){
                return 'ARCADE_RECORD_RETAINED';
            }

            localStorage.setItem(
                CI_ECLIPSE_ARCADE_BEST_KEY,
                String(result.seconds)
            );

            return ciEclipseArcadeBest()===result.seconds
                ?'ARCADE_NEW_RECORD'
                :'WRITE_FAILED';
        }
    }catch(error){
        console.error('ECLIPSE persistence:',error);
        return 'WRITE_FAILED';
    }

    return 'IGNORED';
}

/* END DEV21 // ECLIPSE OUTCOME PERSISTENCE */

function ciEclipseMissionAvailability(){
    const development=devAccessActive();
    const bypass=devProgressionBypassActive();
    const simulation=devProgressionSimulationActive();

    const polarisComplete=progressionComplete(
        CI_ECLIPSE_POLARIS_KEY
    );

    const eclipseComplete=polarisComplete &&
        progressionComplete(CI_ECLIPSE_COMPLETE_KEY);

    return Object.freeze({
        development,
        campaign:polarisComplete || bypass,
        arcade:eclipseComplete || bypass,
        polarisComplete,
        eclipseComplete,
        persistenceAllowed:!development &&
            !bypass && !simulation
    });
}

function ciEclipseMissionContextFor(mode){
    const available=ciEclipseMissionAvailability();

    if(mode==='DEVELOPMENT' && available.development){
        return Object.freeze({
            operation:'ECLIPSE',
            mode:'DEVELOPMENT',
            missionId:'DEV-07',
            persistenceAllowed:false
        });
    }

    if(mode==='CAMPAIGN' && available.campaign){
        return Object.freeze({
            operation:'ECLIPSE',
            mode:'CAMPAIGN',
            missionId:'07-01',
            persistenceAllowed:available.persistenceAllowed
        });
    }

    if(mode==='ARCADE' && available.arcade){
        return Object.freeze({
            operation:'ECLIPSE',
            mode:'ARCADE',
            missionId:'ARCADE-07',
            persistenceAllowed:available.persistenceAllowed
        });
    }

    return null;
}

function ciEclipseActive(){
    return !!ciEclipseHost;
}

function ciEclipseAvailable(){
    const available=ciEclipseMissionAvailability();

    return (available.development || available.campaign) &&
        !!window.CIEclipse &&
        typeof window.CIEclipse.mount === 'function';
}

function ciEclipseContactRefresh(el,front){
    if(!el)return;

    const enabled = ciEclipseAvailable() && front;

    el.style.pointerEvents = enabled ? 'auto' : 'none';
    el.style.cursor = enabled ? 'pointer' : '';

    if(enabled){
        el.setAttribute('role','button');
        el.setAttribute('aria-label','ECLIPSE mission selection');
        el.removeAttribute('aria-hidden');
        el.tabIndex = 0;
    }else{
        el.removeAttribute('role');
        el.removeAttribute('aria-label');
        el.setAttribute('aria-hidden','true');
        el.tabIndex = -1;
    }
}

function ciEclipseRestore(){ciCombatAudioStop();
    ciEclipseSoundtrackReset();ciNarrativeEndOperation();
    ciEclipseAARCleanup();
    if(document.body.classList.contains(
        'ci-eclipse-shared-command-hold'
    )){
        ciEclipseCommandHoldCleanup();
    }
    if(ciEclipseClosing)return;
    ciEclipseClosing = true;

    if(ciEclipseTransitionTimer!==null){
        clearTimeout(ciEclipseTransitionTimer);
        ciEclipseTransitionTimer=null;
    }

    const scene = ciEclipseScene;
    const host = ciEclipseHost;
    const globalMenu = ciEclipseGlobalMenu;
    const previousFocus = ciEclipsePreviousFocus;

    ciEclipseScene = null;

    try{
        scene?.dispose();
    }catch(error){
        console.error('ECLIPSE disposal:',error);
    }finally{
        host?.remove();

        ciEclipseHost = null;
        ciEclipseMissionContext = null;
        ciEclipseSelector = null;
        ciEclipseSelectorArmed = false;
        ciEclipseSelectorIndex = 0;
        ciEclipseGlobalMenu = null;
        ciEclipsePreviousFocus = null;
        ciEclipseExitArmed = false;

        if(globalMenu){
            globalMenu.classList.remove('hidden');
            if(globalMenu.id==='campaignMenu'){
                ciEclipseRefreshCampaignIdentity();
            }
        }

        document.body.classList.remove('ci-eclipse-active');

        ciEclipseControllerRelease = true;

        ciControllerGlobeHide();
        ciControllerPlanningCursorHide();
        window.CIControllerMenu?.leave();
        ciControllerMenuOwner = null;
        ciControllerGeoLast = 0;

        globalGlobe.lastT = performance.now();
        ciStrategicReconcile();

        ciSelectMusicContext(
            globalMenu && globalMenu.id!=='mainMenu'
                ? 'strategic'
                : 'title'
        );
        musicSetMode('menu');

        if(previousFocus?.isConnected){
            previousFocus.focus({preventScroll:true});
        }

        ciEclipseClosing = false;
    }
}


function ciCreditsBackdrop(modal){
    const grid=modal.querySelector('.ci-blueprints');
    if(grid.childElementCount)return;
    grid.innerHTML=['STANDARD','WIDE','RAPID','ORBIT','HARDENED','ORACLE'].map(key=>
        '<svg viewBox="0 0 220 150" fill="none" stroke="currentColor">'+
        '<path opacity=".45" stroke-dasharray="4 4" d="M110 0V150 M0 75H220 M12 10H208V140H12Z"/>'+
        '<circle cx="110" cy="75" r="52" opacity=".4"/>'+
        '<path transform="translate(10 13)" fill="currentColor" fill-opacity=".08" stroke-width="1.6" d="'+CI_ISR_AIRFRAMES[key]+'"/>'+
        '<path d="M110 36V106 M6 16V5H17 M203 5H214V16 M6 134V145H17 M203 145H214V134"/>'+
        '</svg>').join('');
    ciOracleDome(grid.lastElementChild,'translate(10 13)');
}

// Sample the roll's clock so backgrounding never separates the text from the artwork.
function ciCreditsDecode(modal,motion){
    const lines=Array.from(modal.querySelector('.ci-signoff').children);
    const originals=lines.map(el=>el.textContent);
    const codes=GLOBAL_OA_SCRAMBLE_FRAMES.join('').replace(/[\[\]]/g,'');
    // Keep the text encoded on entry. Resolve it just before the reading hold.
    const stop=motion.effect.getTiming().duration;
    let tick;
    function update(){
        const time=motion.currentTime||0;
        if(time<stop-6000){tick=setTimeout(update,200);return;}
        if(time>=stop-100){restore();return;}
        lines.forEach((line,i)=>{
            const text=originals[i];
            const reveal=Math.max(0,(time-(stop-2750)-i*510)/(i===2?1500:900));
            if(reveal>=1){if(line.textContent!==text)line.textContent=text;return;}
            const resolved=Math.floor(text.length*reveal);
            line.textContent=text.slice(0,resolved)+text.slice(resolved).replace(/[a-z0-9]/gi,
                ()=>codes[Math.floor(Math.random()*codes.length)]);
        });
        tick=setTimeout(update,85);
    }
    function restore(){
        clearTimeout(tick);
        lines.forEach((line,i)=>line.textContent=originals[i]);
    }
    tick=setTimeout(update,stop-6100);
    return restore;
}
let ciCreditsRestoreText=null;
let ciCreditsMotion=null;
let ciCreditsFade=null;
function ciCloseCredits(){
    const modal=document.getElementById('ciCredits');
    if(!modal.open || ciCreditsFade)return;
    if(ciCreditsMotion){
        ciCreditsMotion.onfinish=null;
        // A manual fade keeps the roll moving until the dialog closes.
    }
    const finish=()=>{
        ciCreditsRestoreText?.();
        ciCreditsRestoreText=null;
        ciCreditsMotion?.cancel();
        ciCreditsMotion=null;
        modal.close();
        ciCreditsFade?.cancel();
        ciCreditsFade=null;
        window.CIControllerMenu?.leave();
        ciControllerMenuOwner=null;
        document.getElementById('ciCreditsBtn').focus({preventScroll:true});
    };
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){
        finish();
        return;
    }
    // Keep menu input blocked until the dialog is fully transparent.
    ciCreditsFade=modal.animate([{opacity:1},{opacity:0}],{
        duration:680,easing:'ease-in-out',fill:'forwards'
    });
    ciCreditsFade.onfinish=finish;
}
function ciOpenCredits(completed=false){
    const modal=document.getElementById('ciCredits');
    if(modal.open || ciEclipseActive() || ciNarrativeModalActive())return;
    document.getElementById('ciCreditsHeading').textContent=
        completed?'CAMPAIGN COMPLETE':'INACTIVE STUDIOS PRESENTS';
    window.CIControllerMenu?.leave();
    ciControllerMenuOwner=null;
    ciCreditsBackdrop(modal);
    modal.showModal();
    const roll=modal.querySelector('.ci-roll');
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frames=still?[{opacity:1},{opacity:1}]:[
        {transform:'translate3d(0,0,0)'},
        {transform:'translate3d(0,-75%,0)'}
    ];
    ciCreditsMotion=roll.animate(frames,{duration:still?18000:22000,endDelay:4000,easing:'linear',fill:'both'});
    if(!still)ciCreditsRestoreText=ciCreditsDecode(modal,ciCreditsMotion);
    ciCreditsMotion.onfinish=ciCloseCredits;
}
document.getElementById('ciCreditsBtn').addEventListener('click',e=>{
    e.preventDefault();
    ciOpenCredits();
});
document.getElementById('ciCreditsClose').addEventListener('click',ciCloseCredits);
document.getElementById('ciCredits').addEventListener('cancel',e=>{
    e.preventDefault();
    ciCloseCredits();
});
window.addEventListener('keydown',e=>{
    if(!document.getElementById('ciCredits').open)return;
    e.stopImmediatePropagation();
    if(['Escape','Enter',' '].includes(e.key)){
        e.preventDefault();
        if(!e.repeat)ciCloseCredits();
    }
},true);

/* BEGIN CI158 SHARED ORBITAL AAR */

let ciEclipseAARSession=null;

function ciEclipseAARTime(seconds){
    const n=Math.max(0,Math.floor(Number(seconds)||0));
    return String(Math.floor(n/60)).padStart(2,'0')+
        ':'+String(n%60).padStart(2,'0');
}

function ciEclipseAARData(result,presentation){
    const mode=result.missionContext.mode;
    const metric=(label,value,state='neutral')=>({
        label,value:String(value),state
    });
    const detail=(label,value)=>({
        label,value:String(value)
    });

    const data={
        state:mode==='CAMPAIGN'&&presentation.confirmed
            ?'success':'neutral',
        status:presentation.status,
        mission:presentation.kicker,
        metrics:[
            metric('SURVIVAL TIME',ciEclipseAARTime(result.seconds)),
            metric('CORRECT ENGAGEMENTS',result.correct,'success'),
            metric('INCORRECT ENGAGEMENTS',result.incorrect,
                result.incorrect?'failure':'neutral'),
            metric('TARGETS DESTROYED',result.destroyed)
        ],
        details:[
            detail('HOSTILE DESTROYED',result.hostileDestroyed),
            detail('IRREGULAR DESTROYED',result.irregularDestroyed),
            detail('FRIENDLY DESTROYED',result.friendlyDestroyed),
            detail('NEUTRAL DESTROYED',result.neutralDestroyed),
            detail('DAMAGE INFLICTED',result.damageInflicted),
            detail('SHIELD DAMAGE',result.shieldDamage),
            detail('HULL DAMAGE',result.hullDamage),
            detail('HITS RECEIVED',result.hitsReceived),
            detail('EWO ACTIVATIONS',result.ewoActivations),
            detail('MISSILES DISRUPTED',result.missilesDisrupted),
            detail('SUPPRESSION EVENTS',result.suppressionEvents),
            detail('DEGRADATION EVENTS',result.degradationEvents)
        ],
        assessment:presentation.narrative
    };

    if(mode==='ARCADE'&&presentation.confirmed){
        data.metrics.push(
            metric('PERSONAL BEST',
                ciEclipseAARTime(ciEclipseArcadeBest()),'gold')
        );
    }

    return data;
}


function ciEclipseAARActive(){
    const session=ciEclipseAARSession;

    return Boolean(
        session &&
        ciEclipseActive() &&
        !ciEclipseClosing &&
        !session.root.classList.contains('hidden') &&
        ciEclipseScene?.outcome?.()===session.result
    );
}

function ciEclipseAARControllerReady(root,input){
    if(!ciEclipseAARActive())return true;

    const session=ciEclipseAARSession;

    if(root!==session.root)return false;

    if(document.hidden ||
       !document.hasFocus() ||
       !input?.connected ||
       !input?.profile){
        session.controllerArmed=false;
        return false;
    }

    if(session.controllerArmed)return true;

    const neutral=
        !Object.values(input.buttons||{}).some(Boolean) &&
        !Object.values(input.pressed||{}).some(Boolean) &&
        Math.hypot(input.left?.x||0,input.left?.y||0)<.2 &&
        Math.hypot(input.right?.x||0,input.right?.y||0)<.2;

    if(neutral){
        session.controllerArmed=true;
    }

    // Consume the neutral frame. Dispatch begins next frame.
    return false;
}

function ciEclipseAARCleanup(){
    const session=ciEclipseAARSession;
    ciEclipseAARSession=null;

    if(!session)return false;

    session.root.classList.add('hidden');
    session.root.classList.remove('ci-eclipse-shared-aar');

    for(const item of session.saved){
        item.node.className=item.className;

        if(item.content){
            item.node.replaceChildren(...item.children);
        }

        item.node.hidden=item.hidden;

        if('disabled' in item.node){
            item.node.disabled=item.disabled;
        }
    }

    session.root.classList.add('hidden');

    window.CIControllerMenu?.leave();
    ciControllerMenuOwner=null;

    return true;
}

function ciEclipseAARShow(result,presentation,activate){
    if(!ciEclipseActive()||ciEclipseClosing||
       !result||!presentation||
       typeof activate!=='function'||
       ciEclipseScene?.outcome?.()!==result){
        return false;
    }

    if(ciEclipseAARSession){
        return ciEclipseAARSession.result===result;
    }

    const mode=result.missionContext.mode;
    const arcade=mode==='ARCADE';

    const root=document.getElementById(
        arcade?'arcadeResult':'campaignResult'
    );

    const title=document.getElementById(
        arcade?'arcadeResultTitle':'resultTitle'
    );

    const body=document.getElementById(
        arcade?'arcadeResultBody':'resultBody'
    );

    const kicker=root?.querySelector('.menu-kicker');

    const actions=arcade
        ?{
            arcadeRedeploy:['REDEPLOY','REDEPLOY'],
            arcadeMenuBtn:['EXIT','MAIN MENU']
        }
        :{
            resultRetry:['REDEPLOY','REDEPLOY'],
            resultContinue:['EXIT','CONTINUE'],
            resultReturnCommand:['EXIT','RETURN TO COMMAND']
        };

    if(!root||!title||!body||!kicker)return false;

    const buttons=Object.keys(actions).map(
        id=>document.getElementById(id)
    );

    if(buttons.some(button=>!button))return false;

    const saved=[root,title,body,kicker,...buttons].map(node=>({
        node,
        className:node.className,
        hidden:node.hidden,
        disabled:node.disabled,
        content:node!==root,
        children:node!==root?Array.from(node.childNodes):[]
    }));

    ciEclipseAARSession={
        root,result,activate,actions,saved,mode,
        credits:mode==='CAMPAIGN' && result.missionContext.missionId==='07-01' &&
            presentation.confirmed===true,
        actionTaken:false,
        controllerArmed:false
    };

    try{
        if(!ciAARRender(body,ciEclipseAARData(result,presentation))){
            throw Error('Shared AAR renderer rejected data');
        }

        kicker.textContent=presentation.kicker;
        title.textContent=presentation.title;

        if(result.outcome==="INTELLIGENCE_FAILURE"){
            const violationDetail=document.createElement("div");
            violationDetail.className="result-body";
            violationDetail.textContent=
                "ENGAGEMENT VIOLATION // FRIENDLY DESTROYED: "+
                result.friendlyDestroyed+
                " // NEUTRAL DESTROYED: "+result.neutralDestroyed+
                " // SHIELD: "+Math.ceil(result.shieldRemaining)+"%"+
                " // HULL: "+Math.ceil(result.hullRemaining)+"%";
            body.appendChild(violationDetail);
        }

        for(const button of buttons){
            button.textContent=actions[button.id][1];
            button.disabled=false;
            button.hidden=false;
            button.classList.remove('hidden');
        }

        if(!arcade){
            document.getElementById('resultContinue')
                .classList.toggle('hidden',
                    mode!=='CAMPAIGN'||!presentation.confirmed);
        }

        root.classList.add('ci-eclipse-shared-aar');
        root.classList.remove('hidden');

        ciEclipseExitArmed=false;

        window.CIControllerMenu?.leave();
        ciControllerMenuOwner=null;

        buttons[0]?.focus({preventScroll:true});

        return true;
    }catch(error){
        console.error('ECLIPSE shared AAR:',error);
        ciEclipseAARCleanup();
        return false;
    }
}

function ciEclipseAARAction(action){
    if(ciNarrativeModalActive())return false;

    const session=ciEclipseAARSession;

    if(!session||session.actionTaken||
       !ciEclipseActive()||ciEclipseClosing||
       document.hidden||
       session.root.classList.contains('hidden')||
       ciEclipseScene?.outcome?.()!==session.result||
       !['REDEPLOY','EXIT'].includes(action)){
        return false;
    }

    session.actionTaken=true;

    const accepted=session.activate(action);
    if(accepted===true && action==='EXIT' && session.credits){
        // EXIT synchronously disposes the scene and restores its origin menu.
        document.getElementById('campaignMenu').classList.add('hidden');
        document.body.classList.remove('global-context-campaign');
        globalActivityContext=false;
        closeGlobal();
        ciStrategicReconcile();
        ciOpenCredits(true);
    }

    if(!accepted&&ciEclipseAARSession===session){
        session.actionTaken=false;
    }

    return accepted===true;
}

// Document capture precedes target-level terrestrial handlers,
// including the existing POLARIS retry capture listener.

document.addEventListener('click',event=>{
    const session=ciEclipseAARSession;
    if(!session)return;

    const button=event.target?.closest?.('button');
    if(!button||!session.root.contains(button))return;

    const action=session.actions[button.id];
    if(!action)return;

    event.preventDefault();
    event.stopImmediatePropagation();

    if(!button.disabled&&!button.hidden&&
       !button.classList.contains('hidden')){
        ciEclipseAARAction(action[0]);
    }
},true);

/* END CI158 SHARED ORBITAL AAR */

function ciEclipseRedeploy(){
    if(!ciEclipseActive() || ciEclipseClosing ||
       (!ciEclipseScene?.outcome?.() &&
        !ciEclipseScene?.paused?.())){
        return false;
    }

    if(!ciNarrativeEclipseEligible()){
        ciNarrativeEndOperation();
        return ciNarrativeOriginalEclipseRedeploy();
    }

    if(ciNarrativeDeploymentPending ||
       ciNarrativeRuntimeAdapter?.busy()){
        return false;
    }

    const previous=ciEclipseScene;
    const host=ciEclipseHost;

    let accepted=true;

    ciNarrativeEclipseDeploy(()=>{
        if(ciEclipseScene!==previous ||
           ciEclipseHost!==host ||
           ciEclipseClosing){
            accepted=false;
            ciNarrativeEndOperation();
            return;
        }

        accepted=ciNarrativeOriginalEclipseRedeploy();

        if(!accepted){
            ciNarrativeEndOperation();
        }
    });

    return accepted;
}

function ciNarrativeOriginalEclipseRedeploy(){
    if(!ciEclipseActive() || ciEclipseClosing ||
       (!ciEclipseScene?.outcome?.() &&
        !ciEclipseScene?.paused?.())){
        return false;
    }

    const host=ciEclipseHost;
    const previous=ciEclipseScene;
    ciEclipseAARCleanup();

    ciEclipseExitArmed=false;
    ciEclipseScene=null;

    try{
        previous.dispose();

        ciEclipseScene=window.CIEclipse.mount(host,{
            missionContext:ciEclipseMissionContext,
            onDeploymentComplete:ciEclipseSoundtrackBegin(),
            onSoundtrackTick:ciEclipseSoundtrackTick,
            onCombatAudio:ciCombatPlay,
            onEnemyDestroyed:ciEclipseKillRadio(),
            onCombatPropulsion:ciCombatPropulsionTick,
            onCombatAudioStop:ciCombatAudioStop,
            getAudioState:ciEclipseAudioState,
            onAudioCycle:ciCycleAudioMode,
            onOutcome:ciEclipseFinalizeOutcome,
            onShowOutcome:ciEclipseAARShow,
            onExit:ciEclipseRestore,
            onRedeploy:ciEclipseRedeploy
        });

        host.querySelector('button')?.blur();

        return true;
    }catch(error){
        console.error('ECLIPSE redeployment:',error);
        ciEclipseRestore();
        return false;
    }
}

/* BEGIN DEV21 // SHARED ORBITAL ENTRY */

/* BEGIN CI158 SHARED ECLIPSE BRIEFING */
function ciEclipseOpenCampaignBriefing(){
    if(ciEclipseActive() || document.hidden ||
       campaignMenuOA!=='ECLIPSE' ||
       !ciEclipseMissionAvailability().campaign)return false;

    const menu=document.getElementById('campaignMenu');
    const brief=document.getElementById('briefing0701');

    if(!menu || !brief || menu.classList.contains('hidden')){
        return false;
    }

    menu.classList.add('hidden');
    brief.classList.remove('hidden');
    window.CIControllerMenu?.leave();
    ciControllerMenuOwner=null;
    document.getElementById('briefBegin0701')?.focus();
    return true;
}

function ciEclipseBackToCampaign(){
    const brief=document.getElementById('briefing0701');
    const menu=document.getElementById('campaignMenu');

    if(ciEclipseActive() || !brief || !menu ||
       brief.classList.contains('hidden'))return false;

    brief.classList.add('hidden');
    menu.classList.remove('hidden');

    window.CIControllerMenu?.leave();
    ciControllerMenuOwner=null;

    ciEclipseRefreshCampaignIdentity();

    selectCampaignOA(
        ciEclipseMissionAvailability().campaign
            ?'ECLIPSE':'KESTREL'
    );

    document.getElementById('mission0701')?.focus();
    return true;
}

document.addEventListener('click',event=>{
    const button=event.target.closest?.(
        '#mission0701,#briefBegin0701,#briefBack0701'
    );

    if(!button || button.disabled)return;

    if(button.id==='mission0701'){
        ciEclipseOpenCampaignBriefing();
    }else if(button.id==='briefBegin0701'){
        ciEclipseLaunchDirect(
            'CAMPAIGN','briefing0701',button
        );
    }else if(button.id==='briefBack0701'){
        ciEclipseBackToCampaign();
    }
});
/* END CI158 SHARED ECLIPSE BRIEFING */
function ciEclipseLaunchDirect(mode,originMenu,trigger){
    if(ciEclipseActive() || ciEclipseClosing ||
       document.hidden || !ciEclipseAvailable())return false;

    if(mode!=='CAMPAIGN' && mode!=='ARCADE')return false;

    const expectedMenu=mode==='CAMPAIGN'
        ? 'briefing0701' : 'arcadeBriefing';

    if(originMenu!==expectedMenu)return false;

    const menu=document.getElementById(originMenu);
    if(!menu || menu.classList.contains('hidden'))return false;

    if(mode==='CAMPAIGN' && campaignMenuOA!=='ECLIPSE')return false;
    if(mode==='ARCADE' && arcadeOA!=='ECLIPSE')return false;

    const context=ciEclipseMissionContextFor(mode);
    if(!context)return false;

    const rect=trigger?.getBoundingClientRect?.();
    const originX=rect ? rect.left+rect.width/2 : innerWidth/2;
    const originY=rect ? rect.top+rect.height/2 : innerHeight/2;

    audioUnlock();

    const host=document.createElement('div');
    host.id='ciEclipseHost';

    Object.assign(host.style,{
        position:'fixed',
        inset:'0',
        zIndex:'10001',
        pointerEvents:'auto'
    });

    ciEclipseHost=host;
    ciEclipseMissionContext=context;
    ciEclipseGlobalMenu=menu;
    ciEclipsePreviousFocus=trigger || document.activeElement;
    ciEclipseExitArmed=false;

    try{
        document.body.appendChild(host);
        document.body.classList.add('ci-eclipse-active');
        menu.classList.add('hidden');

        ciControllerGlobeHide();
        ciControllerPlanningCursorHide();
        ciMenuHintClear();
        window.CIControllerMenu?.leave();
        ciControllerMenuOwner=null;

        ciStrategicSuspend();

        return ciEclipseBeginTransition(host,originX,originY);
    }catch(error){
        console.error('ECLIPSE direct entry:',error);
        ciEclipseRestore();
        return false;
    }
}
/* END DEV21 // SHARED ORBITAL ENTRY */
/* BEGIN CI158 // SHARED GLOBAL ECLIPSE SELECTION */
function ciEclipseLaunch(){
    if(ciEclipseActive() || ciEclipseClosing ||
       document.hidden || !ciEclipseAvailable())return false;

    const menu=document.getElementById('globalMenu');
    if(!menu || menu.classList.contains('hidden'))return false;

    selectGlobalOA('ECLIPSE',true);
    return true;
}
/* END CI158 // SHARED GLOBAL ECLIPSE SELECTION */
function ciEclipseLegacyLaunch(){
    if(ciEclipseActive() || !ciEclipseAvailable())return false;

    const globalMenu = document.getElementById('globalMenu');

    if(!globalMenu || globalMenu.classList.contains('hidden')){
        return false;
    }

    const contact = document.querySelector('.globe-unk-contact');

    if(!contact || contact.classList.contains('backside')){
        return false;
    }

    const contactStyle = getComputedStyle(contact);

    if(Number(contactStyle.opacity) <= .05 ||
        contactStyle.pointerEvents === 'none'){
        return false;
    }

    audioUnlock();

    const marker = contact.querySelector('i') || contact;
    const markerRect = marker.getBoundingClientRect();

    const originX = markerRect.left + markerRect.width/2;
    const originY = markerRect.top + markerRect.height/2;

    const host = document.createElement('div');
    host.id = 'ciEclipseHost';

    Object.assign(host.style,{
        position:'fixed',
        inset:'0',
        zIndex:'10001',
        pointerEvents:'auto'
    });

    ciEclipseHost = host;
    ciEclipseMissionContext=null;
    ciEclipseGlobalMenu = globalMenu;
    ciEclipsePreviousFocus = document.activeElement;
    ciEclipseExitArmed = false;

    try{
        document.body.appendChild(host);
        document.body.classList.add('ci-eclipse-active');

        globalMenu.classList.add('hidden');

        ciControllerGlobeHide();
        ciControllerPlanningCursorHide();
        ciMenuHintClear();

        window.CIControllerMenu?.leave();
        ciControllerMenuOwner = null;

        ciStrategicSuspend();

        return ciEclipseShowSelector(host,originX,originY);

    }catch(error){
        console.error('ECLIPSE selector:',error);
        ciEclipseRestore();
        return false;
    }
}

function ciEclipseSelectorButtons(){
    if(!ciEclipseSelector)return [];

    return Array.from(
        ciEclipseSelector.querySelectorAll(
            'button[data-eclipse-mode]:not(:disabled)'
        )
    );
}

function ciEclipseSelectorFocus(index){
    const buttons=ciEclipseSelectorButtons();
    if(!buttons.length)return false;

    ciEclipseSelectorIndex=
        (index+buttons.length)%buttons.length;

    buttons.forEach((button,i)=>{
        button.classList.toggle(
            'ci-eclipse-selected',
            i===ciEclipseSelectorIndex
        );
    });

    buttons[ciEclipseSelectorIndex].focus({
        preventScroll:true
    });

    return true;
}

function ciEclipseShowSelector(host,originX,originY){
    if(ciEclipseHost!==host ||
       ciEclipseClosing ||
       ciEclipseSelector ||
       ciEclipseMissionContext){
        return false;
    }

    const available=ciEclipseMissionAvailability();
    const selector=document.createElement('div');

    selector.className='ci-eclipse-mission-selector ci-eclipse-command-popup';
    selector.setAttribute('role','dialog');
    selector.setAttribute('aria-modal','true');
    selector.setAttribute(
        'aria-label','ECLIPSE mission selection'
    );

    selector.innerHTML=`
        <div class="ci-eclipse-mission-panel menupanel ci-popup-panel ci-popup-structured ci-operational-popup">
            <header class="ci-eclipse-command-header">
                <div class="menu-kicker">CONTACT IMMINENT // OA 07</div>
                <div class="menu-title small">ECLIPSE</div>
                <div class="ci-eclipse-command-sub">ORBITAL OPERATIONS // MISSION SELECTION</div>
            </header>
            <div class="ci-eclipse-command-body" data-ci-menu-scroll>

            <button type="button"
                data-eclipse-mode="CAMPAIGN"
                ${available.campaign?'':'disabled'}>
                <strong>CAMPAIGN // 07-01</strong>
                <span>${available.eclipseComplete
                    ?'COMPLETE // REPLAY'
                    :available.campaign
                    ?'AVAILABLE'
                    :'LOCKED // COMPLETE POLARIS'}</span>
                <small>WRAITH ORBITAL INTERCEPTION</small>
            </button>

            <button type="button"
                data-eclipse-mode="ARCADE"
                ${available.arcade?'':'disabled'}>
                <strong>ARCADE // SURVIVAL</strong>
                <span>${available.arcade
                    ?'AVAILABLE'
                    :'LOCKED // COMPLETE ECLIPSE'}</span>
                <small>ENDLESS ORBITAL OPERATIONS</small>
            </button>

            ${available.development?`
                <button type="button"
                    data-eclipse-mode="DEVELOPMENT">
                    <strong>DEVELOPMENT</strong>
                    <span>PROGRESSION DISABLED</span>
                    <small>ORBITAL SYSTEMS TEST</small>
                </button>
            `:''}

            <button type="button"
                data-eclipse-mode="BACK">
                <strong>RETURN TO OPERATIONS</strong>
            </button>

            </div><footer class="ci-eclipse-command-footer">D-PAD NAVIGATE // A SELECT // B BACK</footer>
        </div>
    `;

    ciEclipseSelector=selector;
    ciEclipseSelectorArmed=false;
    ciEclipseSelectorIndex=0;

    host.appendChild(selector);

    selector.querySelectorAll(
        'button[data-eclipse-mode]'
    ).forEach(button=>{
        button.addEventListener('focus',()=>{
            const buttons=ciEclipseSelectorButtons();
            const index=buttons.indexOf(button);

            if(index<0)return;

            ciEclipseSelectorIndex=index;

            buttons.forEach((item,i)=>{
                item.classList.toggle(
                    'ci-eclipse-selected',i===index
                );
            });
        });

        button.addEventListener('click',()=>{
            if(button.disabled ||
               ciEclipseSelector!==selector ||
               ciEclipseHost!==host ||
               ciEclipseClosing ||
               document.hidden){
                return;
            }

            const mode=button.dataset.eclipseMode;

            if(mode==='BACK'){
                ciEclipseRestore();
                return;
            }

            const context=ciEclipseMissionContextFor(mode);

            if(!context)return;

            ciEclipseMissionContext=context;
            ciEclipseSelector=null;
            ciEclipseSelectorArmed=false;
            ciEclipseExitArmed=false;

            selector.remove();

            ciEclipseBeginTransition(
                host,originX,originY
            );
        });
    });

    ciEclipseSelectorFocus(0);
    return true;
}

function ciEclipseSelectorController(pressed,neutral){
    if(!ciEclipseSelector)return false;

    if(document.hidden){
        ciEclipseSelectorArmed=false;
        return true;
    }

    if(neutral)ciEclipseSelectorArmed=true;

    if(!ciEclipseSelectorArmed)return true;

    if(pressed.B){
        ciEclipseRestore();
    }else if(pressed.UP){
        ciEclipseSelectorFocus(ciEclipseSelectorIndex-1);
    }else if(pressed.DOWN){
        ciEclipseSelectorFocus(ciEclipseSelectorIndex+1);
    }else if(pressed.A){
        ciEclipseSelectorButtons()[
            ciEclipseSelectorIndex
        ]?.click();
    }

    return true;
}

function ciEclipseBeginTransition(host,originX,originY){
    if(ciEclipseHost!==host ||
       ciEclipseClosing ||
       ciEclipseSelector ||
       !ciEclipseMissionContext ||
       ciEclipseScene ||
       ciEclipseTransitionTimer!==null){
        return false;
    }

    try{
        const transition = document.createElement('div');
        transition.className='ci-eclipse-interception';
        transition.setAttribute('role','status');
        transition.setAttribute('aria-live','polite');

        transition.style.setProperty(
            '--ci-intercept-x',`${originX}px`
        );
        transition.style.setProperty(
            '--ci-intercept-y',`${originY}px`
        );

        transition.innerHTML=
            '<div class="ci-eclipse-intercept-reticle" aria-hidden="true"></div>'+
            '<div class="ci-eclipse-intercept-card">'+
            '<small>OA 07 // ECLIPSE</small>'+
            '<h2>ORBITAL INTERCEPTION</h2>'+
            '<p>WRAITH SORTIE INITIALIZING</p>'+
            '<div class="ci-eclipse-intercept-rule" aria-hidden="true"></div>'+
            '</div>';

        /* Transition attachment deferred until narrative continuation. */

        const reduced=window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        ciNarrativeEclipseDeploy(()=>{host.appendChild(transition);ciEclipseTransitionTimer=setTimeout(()=>{
            ciEclipseTransitionTimer=null;

            if(ciEclipseHost!==host || ciEclipseClosing){
                return;
            }

            if(document.hidden){
                ciEclipseRestore();
                return;
            }

            try{
                transition.remove();
                ciEclipseExitArmed=false;
                ciEclipsePauseRevision=-1;

                ciEclipseScene=window.CIEclipse.mount(host,{
                    missionContext:ciEclipseMissionContext,
            onDeploymentComplete:ciEclipseSoundtrackBegin(),
            onSoundtrackTick:ciEclipseSoundtrackTick,
            onCombatAudio:ciCombatPlay,
            onEnemyDestroyed:ciEclipseKillRadio(),
            onCombatPropulsion:ciCombatPropulsionTick,
            onCombatAudioStop:ciCombatAudioStop,
            getAudioState:ciEclipseAudioState,
            onAudioCycle:ciCycleAudioMode,
            onOutcome:ciEclipseFinalizeOutcome,
            onShowOutcome:ciEclipseAARShow,
                    onExit:ciEclipseRestore,
                    onRedeploy:ciEclipseRedeploy
                });

                host.querySelector('button')?.blur();
            }catch(error){
                console.error('ECLIPSE transition:',error);
                ciEclipseRestore();
            }
        },reduced?120:1600);});

        return true;

    }catch(error){
        console.error('ECLIPSE activation:',error);
        ciEclipseRestore();
        return false;
    }
}

function ciEclipseControllerOwn(controller){
    if(ciEclipseAARActive()){
        ciEclipseExitArmed=false;

        if(document.hidden || !document.hasFocus()){
            ciEclipseAARSession.controllerArmed=false;
        }

        // Shared menu scheduler owns the AAR.
        // Do not poll or dispatch orbital combat input.
        return false;
    }

    if(!ciEclipseActive() && !ciEclipseControllerRelease){
        return false;
    }

    if(ciEclipseCommandHoldActive() &&
       document.body.classList.contains(
           'ci-eclipse-shared-command-hold'
       )){
        ciEclipseExitArmed=false;

        // The existing menu scheduler owns input during
        // shared Command Hold. Do not poll twice.
        return false;
    }

    if(ciEclipseCommandHoldActive()){
        ciEclipseExitArmed=false;
        ciEclipseCommandHoldShow();
        return true;
    }

    if(!controller){
        ciEclipseExitArmed=false;
        ciEclipseScene?.setPhysicalInputOwner?.(false);
        return true;
    }

    const input = controller.poll();

    ciEclipseScene?.setPhysicalInputOwner?.(
        Boolean(input.connected)
    );

    if(!input.connected || !input.profile){
        ciEclipseExitArmed=false;
        ciEclipseSelectorArmed=false;

        // Ownership transitions clear both input sources.
        // Do not erase touch input on every disconnected poll.
        if(input.connected){
            ciEclipseScene?.clearEwoInput?.();
            ciEclipseScene?.clearFlightInput?.();
            ciEclipseScene?.clearHeadingInput?.();
            ciEclipseScene?.clearTriggerInput?.();
        }

        if(!ciEclipseActive()){
            ciEclipseControllerRelease = false;
        }
        return true;
    }

    const buttons = input.buttons || {};
    const pressed = input.pressed || {};

    const neutral =
        !Object.values(buttons).some(Boolean) &&
        Math.hypot(input.left?.x || 0,input.left?.y || 0) < .2 &&
        Math.hypot(input.right?.x || 0,input.right?.y || 0) < .2;

    if(ciEclipseActive()){
        if(ciEclipseSelector){
            ciEclipseSelectorController(pressed,neutral);
            return true;
        }

        if(!ciEclipseScene){
            ciEclipseExitArmed=false;
            return true;
        }

        if(!document.hidden){
            const revision=ciEclipseScene?.pauseRevision?.() ?? -1;

            if(revision!==ciEclipsePauseRevision){
                ciEclipsePauseRevision=revision;
                ciEclipseExitArmed=false;
            }

            if(neutral)ciEclipseExitArmed = true;

            if(ciEclipseScene?.outcome?.()){
                if(ciEclipseExitArmed && pressed.A){
                    ciEclipseScene.activateOutcomeAction('REDEPLOY');
                }else if(ciEclipseExitArmed && pressed.B){
                    ciEclipseScene.activateOutcomeAction('EXIT');
                }
                return true;
            }

            if(ciEclipseScene?.paused?.()){
                ciEclipseExitArmed=false;
                ciEclipseCommandHoldShow();
                return true;
            }

            if(ciEclipseExitArmed &&
               (pressed.START || pressed.B)){
                ciEclipseExitArmed=false;
                cpSetPause(true);
                return true;
            }

            if(!ciEclipseExitArmed){
                return true;
            }

            ciEclipseScene?.setFlightInput?.(
                input.left?.x || 0,
                input.left?.y || 0
            );

            ciEclipseScene?.setHeadingInput?.(
                input.right?.x || 0,
                input.right?.y || 0
            );

            if(ciEclipseExitArmed && pressed.L1){
                ciEclipseScene?.cycleTargetSelection?.();
            }

            // ECLIPSE assessment is now automatic.

            if(ciEclipseExitArmed){
                // DEV21: RB electronic warfare defensive pulse.
                ciEclipseScene?.setEwoInput?.(
                    Boolean(buttons.R1)
                );

                ciEclipseScene?.setTriggerInput?.(
                    Boolean(buttons.L2),
                    Boolean(buttons.R2)
                );
            }else{
                ciEclipseScene?.clearTriggerInput?.();
            }
        }else{
            ciEclipseExitArmed=false;
            ciEclipseScene?.clearEwoInput?.();
            ciEclipseScene?.clearFlightInput?.();
            ciEclipseScene?.clearHeadingInput?.();
            ciEclipseScene?.clearTriggerInput?.();
        }

        return true;
    }

    if(neutral){
        ciEclipseControllerRelease = false;
    }

    return true;
}

/* CI158 NARRATIVE CONTROLLER OWNERSHIP */
let ciNarrativeControllerOwned=false;
const ciNarrativeKeyboardHeld=new Set();

function ciNarrativeModalActive(){
    return Boolean(
        ciNarrativeRuntimeAdapter &&
        ciNarrativeRuntimeAdapter.busy()
    );
}

function ciNarrativeClearControllerInputs(){
    ciControllerFlightArmed=false;
    ciControllerCursorHide();

    ciEclipseExitArmed=false;
    ciEclipseSelectorArmed=false;

    ciEclipseScene?.clearEwoInput?.();
    ciEclipseScene?.clearFlightInput?.();
    ciEclipseScene?.clearHeadingInput?.();
    ciEclipseScene?.clearTriggerInput?.();
}

function ciNarrativeControllerOwn(controller){
    const active=ciNarrativeModalActive();

    if(!active){
        if(!ciNarrativeControllerOwned)return false;

        ciNarrativeControllerOwned=false;
        controller?.reset();
        ciNarrativeClearControllerInputs();
        return true;
    }

    if(!ciNarrativeControllerOwned){
        ciNarrativeControllerOwned=true;

        controller?.reset();
        ciNarrativeClearControllerInputs();

        window.CIControllerMenu?.leave();
        ciControllerMenuOwner=null;
        ciMenuHintClear();

        return true;
    }

    if(!controller)return true;

    if(document.hidden || !document.hasFocus()){
        controller.reset();
        return true;
    }

    const input=controller.poll();

    if(!input || !input.connected || !input.profile){
        return true;
    }

    const pressed=input.pressed || {};

    const mappings=[
        ['B','back'],
        ['A','confirm'],
        ['UP','up'],
        ['DOWN','down'],
        ['LEFT','left'],
        ['RIGHT','right']
    ];

    for(const [button,action] of mappings){
        if(!pressed[button])continue;

        ciNarrativeRuntimeAdapter.handleAction(action);

        if(!ciNarrativeModalActive()){
            controller.reset();
            ciNarrativeClearControllerInputs();
        }

        break;
    }

    return true;
}

function ciNarrativeKeyboardAction(event){
    const active=ciNarrativeModalActive();
    const key=event.code || event.key;

    if(!active && !ciNarrativeKeyboardHeld.has(key)){
        return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();

    if(event.type==='keyup'){
        ciNarrativeKeyboardHeld.delete(key);
        return;
    }

    if(!active || event.repeat ||
       ciNarrativeKeyboardHeld.has(key)){
        return;
    }

    ciNarrativeKeyboardHeld.add(key);

    const actions={
        Escape:'back',
        Enter:'confirm',
        ' ':'confirm',
        ArrowUp:'up',
        ArrowDown:'down',
        ArrowLeft:'left',
        ArrowRight:'right'
    };

    const action=event.key==='Tab'?(event.shiftKey?'left':'right'):actions[event.key];

    if(action){
        ciNarrativeRuntimeAdapter.handleAction(action);
    }
}

window.addEventListener(
    'keydown',
    ciNarrativeKeyboardAction,
    {capture:true}
);

window.addEventListener(
    'keyup',
    ciNarrativeKeyboardAction,
    {capture:true}
);

window.addEventListener('blur',()=>{
    ciNarrativeKeyboardHeld.clear();
});

/* END CI158 NARRATIVE CONTROLLER OWNERSHIP */

/* CI158 NARRATIVE AAR NAVIGATION ISOLATION */
function ciNarrativeAARClickGuard(event){
    if(!ciNarrativeModalActive())return;

    const button=event.target?.closest?.('button');

    if(!button)return;

    if(![
        'resultContinue',
        'resultRetry',
        'resultReturnCommand',
        'arcadeRedeploy',
        'arcadeMenuBtn'
    ].includes(button.id))return;

    event.preventDefault();
    event.stopImmediatePropagation();
}

window.addEventListener(
    'click',
    ciNarrativeAARClickGuard,
    {capture:true}
);
/* END CI158 NARRATIVE AAR NAVIGATION ISOLATION */

window.addEventListener('keydown',event=>{
    if(!ciEclipseActive())return;

    if(event.key === 'Escape'){
        event.preventDefault();
        event.stopImmediatePropagation();

        if(event.repeat)return;

        if(!ciEclipseScene){
            ciEclipseRestore();
            return;
        }

        ciEclipseExitArmed=false;

        if(ciEclipseAARActive()){
            const root=ciControllerMenuContext();

            if(root){
                ciControllerMenuBack(root);
            }
        }else if(ciEclipseScene?.outcome?.()){
            ciEclipseRestore();
        }else if(ciEclipseCommandHoldActive()){
            const root=ciControllerMenuContext();

            if(root){
                ciControllerMenuBack(root);
            }else{
                ciEclipseCommandHoldShow();
            }
        }else{
            cpSetPause(true);
        }

        return;
    }

    if(ciEclipseSelector &&
       (event.key==='ArrowUp' ||
        event.key==='ArrowDown' ||
        event.key==='Tab')){

        event.preventDefault();
        event.stopImmediatePropagation();

        if(!event.repeat){
            const delta=event.key==='ArrowUp' ||
                (event.key==='Tab' && event.shiftKey)
                ?-1:1;

            ciEclipseSelectorFocus(
                ciEclipseSelectorIndex+delta
            );
        }

        return;
    }

    if(event.key === 'Tab' ||
        event.key === 'Enter' ||
        event.key === ' '){

        const sharedRoot=ciEclipseCommandHoldActive()
            ?ciControllerMenuContext():null;

        if(ciEclipseHost.contains(event.target) ||
           sharedRoot?.contains(event.target)){
            return;
        }
    }

    event.preventDefault();
    event.stopImmediatePropagation();

},{capture:true});

window.addEventListener('keyup',event=>{
    if(!ciEclipseActive())return;
    event.stopImmediatePropagation();
},{capture:true});

window.CIEclipseIntegration = Object.freeze({
    active:ciEclipseActive,
    missionContext:()=>ciEclipseMissionContext,
    missionAvailability:ciEclipseMissionAvailability,
    selectingMission:()=>!!ciEclipseSelector,
    status:()=>ciEclipseScene?.status() || null
});

/* END CI158 ECLIPSE // PROTOTYPE INTEGRATION */

function ciControllerGlobeHide() {
    const c = ciControllerGlobeCursor;
    c.active = false;
    c.target = null;

    if (c.element) {
        c.element.style.display = 'none';
    }
}

function ciControllerGlobeMarkers() {
    const overlay = document.getElementById(
        'globalGlobeOverlay'
    );

    if (!overlay) return [];

    return Array.from(overlay.querySelectorAll(
        '.globe-oa-marker[data-oa],.globe-retro-station,.globe-unk-contact'
    )).filter(el => {
        if (el.disabled ||
            el.hidden ||
            el.classList.contains('backside') ||
            !window.CIControllerMenu.visible(el)) {
            return false;
        }

        const style = getComputedStyle(el);

        return style.pointerEvents !== 'none' &&
            Number(style.opacity) > .05;
    });
}

function ciControllerGlobeMarkerPoint(el) {
    const anchor = (
        el.classList.contains('globe-unk-contact')
            ? el.querySelector('.ci-eclipse-satellite-art')
            : null
    ) || el.querySelector('.oa-anchor,i') || el;
    const rect = anchor.getBoundingClientRect();

    return {
        x: rect.left + rect.width/2,
        y: rect.top + rect.height/2
    };
}

function ciControllerGlobeRender() {
    const c = ciControllerGlobeCursor;
    const overlay = document.getElementById(
        'globalGlobeOverlay'
    );

    if (!c.active || !overlay) {
        ciControllerGlobeHide();
        return;
    }

    const rect = overlay.getBoundingClientRect();

    if (!rect.width || !rect.height) {
        ciControllerGlobeHide();
        return;
    }

    if (!c.element) {
        const el = document.createElement('div');

        el.id = 'ciControllerGlobeCursor';
        el.setAttribute('aria-hidden','true');

        Object.assign(el.style,{
            position:'fixed',
            width:'34px',
            height:'34px',
            transform:'translate(-50%,-50%)',
            pointerEvents:'none',
            zIndex:'2147483000',
            color:'#ffffff',
            filter:'drop-shadow(0 1px 2px #000)'
        });

        el.innerHTML =
            '<svg viewBox="0 0 40 40" width="100%" height="100%">' +
            '<circle cx="20" cy="20" r="12" fill="none" ' +
            'stroke="currentColor" stroke-width="1.7"/>' +
            '<path d="M0 20H10 M30 20H40 M20 0V10 M20 30V40" ' +
            'fill="none" stroke="currentColor" stroke-width="2"/>' +
            '<circle cx="20" cy="20" r="1.5" fill="currentColor"/>' +
            '</svg>';

        document.body.appendChild(el);
        c.element = el;
    }

    const x = rect.left + c.x * rect.width;
    const y = rect.top + c.y * rect.height;

    let target = null;
    let best = 30;
    let displayX = x;
    let displayY = y;

    for (const el of ciControllerGlobeMarkers()) {
        const point = ciControllerGlobeMarkerPoint(el);

        if (point.x < 0 ||
            point.y < 0 ||
            point.x > window.innerWidth ||
            point.y > window.innerHeight) {
            continue;
        }

        const distance = Math.hypot(
            point.x-x,point.y-y
        );

        if (distance <= best) {
            best = distance;
            target = el;
            displayX = point.x;
            displayY = point.y;
        }
    }

    c.target = target;

    c.element.style.display = 'block';
    c.element.style.left = displayX+'px';
    c.element.style.top = displayY+'px';
    c.element.style.color = target
        ? '#55d67a'
        : '#ffffff';
}

function ciControllerGlobeConfirm() {
    const c = ciControllerGlobeCursor;

    if (!c.active) return false;

    ciControllerGlobeRender();

    const target = c.target;

    if (target &&
        ciControllerGlobeMarkers().includes(target)) {

        audioUnlock();

        if (target.classList.contains('globe-unk-contact')) {
            ciControllerGlobeHide();
            ciEclipseLaunch();
            return true;
        }

        if (target.classList.contains(
            'globe-retro-station'
        )) {
            selectGlobalOA('RETRO');
        } else if (target.dataset.oa) {
            selectGlobalOA(target.dataset.oa,true);
        }

        ciControllerGlobeHide();

        ciControllerGlobalActivityMode();
    }

    // Never activate an unrelated menu button
    // when geographic targeting is active.
    return true;
}

function ciControllerGlobeTick(input,dt) {
    const c = ciControllerGlobeCursor;
    const p = input.pressed || {};
    const b = input.buttons || {};
    const menu = window.CIControllerMenu;

    const x = input.right?.x || 0;
    const y = input.right?.y || 0;

    const dpad = b.UP || b.DOWN ||
        b.LEFT || b.RIGHT ||
        p.UP || p.DOWN ||
        p.LEFT || p.RIGHT;

    if (dpad) {
        ciControllerGlobeHide();
        return false;
    }

    if (p.R3) {
        c.x = .5;
        c.y = .5;
        c.active = true;
    }

    if (Math.hypot(x,y) > .001) {
        c.active = true;

        const rect = document.getElementById(
            'globalGlobeOverlay'
        )?.getBoundingClientRect();

        if (rect?.width && rect?.height) {
            c.x = Math.max(.02,Math.min(.98,
                c.x + x*300*dt/rect.width
            ));

            c.y = Math.max(.02,Math.min(.98,
                c.y + y*300*dt/rect.height
            ));

            // Keep the cursor inside the visible screen.
            const minX = Math.max(.02,
                (18-rect.left)/rect.width);
            const maxX = Math.min(.98,
                (window.innerWidth-18-rect.left)/rect.width);
            const minY = Math.max(.02,
                (18-rect.top)/rect.height);
            const maxY = Math.min(.98,
                (window.innerHeight-18-rect.top)/rect.height);

            if (minX <= maxX) {
                c.x = Math.max(minX,Math.min(maxX,c.x));
            }

            if (minY <= maxY) {
                c.y = Math.max(minY,Math.min(maxY,c.y));
            }
        }
    }

    if (c.active) {
        menu.selected?.classList.remove(
            'ci-controller-focused'
        );

        ciControllerGlobeRender();

        if (p.A) {
            ciControllerGlobeConfirm();
        }

        return true;
    }

    return false;
}

/* End controller globe geographic targeting */

function ciControllerCycleGlobalOA(delta) {
    const areas = [
        ...new Set(
            Array.from(
                document.querySelectorAll('.globe-oa-marker[data-oa]')
            ).map(el => el.dataset.oa)
                .filter(Boolean)
        )
    ];

    if (!areas.includes('RETRO')) {
        areas.push('RETRO');
    }

    if (!areas.length) return;

    const current = areas.indexOf(globalSelectedOA);

    const next = current < 0
        ? (delta > 0 ? 0 : areas.length - 1)
        : (current + delta + areas.length) %
            areas.length;

    selectGlobalOA(areas[next],true);
}

function ciControllerGeographicActions(root,input,now) {
    const menu = window.CIControllerMenu;
    const p = input.pressed || {};
    const b = input.buttons || {};

    const dt = ciControllerGeoLast
        ? Math.max(0,Math.min(.05,
            (now-ciControllerGeoLast)/1000))
        : 0;

    ciControllerGeoLast = now;

    if (root.id === 'globalMenu') {
        ciControllerPlanningCursorHide();

        if (p.B || menu.editing) return false;

        if (globalGlobe.drag) return true;

        globalGlobe.yaw +=
            (input.left?.x || 0) * 85 * dt;

        globalGlobe.pitch = Math.max(-70,Math.min(70,
            globalGlobe.pitch -
            (input.left?.y || 0) * 65 * dt
        ));

        const zoom =
            (b.R2 ? 1 : 0) - (b.L2 ? 1 : 0);

        globalGlobe.zoom = Math.max(.78,Math.min(1.55,
            globalGlobe.zoom + zoom * .55 * dt
        ));

        if (p.L1 || p.R1) {
            ciControllerGlobalRegionMode();
            ciControllerCycleGlobalOA(p.L1 ? -1 : 1);
            return true;
        }

        if (p.X) {
            ciControllerGlobalActivityMode(true);
            return true;
        }

        const previous = p.LEFT || p.UP;
        const next = p.RIGHT || p.DOWN;

        if (previous || next) {
            const delta = previous ? -1 : 1;

            if (ciControllerGlobalMode === 'activity' &&
                !ciControllerGlobeCursor.active) {
                ciControllerGlobalActivityMove(delta);
            } else {
                ciControllerGlobalRegionMode();
                ciControllerCycleGlobalOA(delta);
            }

            return true;
        }

        const rightMoving = Math.hypot(
            input.right?.x || 0,
            input.right?.y || 0
        ) > .001;

        if (rightMoving || p.R3) {
            ciControllerGlobalMode = 'region';
        }

        if (ciControllerGlobeTick(input,dt)) {
            return true;
        }

        if (ciControllerGlobalMode === 'region') {
            menu.selected?.classList.remove(
                'ci-controller-focused'
            );

            if (p.A) {
                audioUnlock();

                if (!globalSelectedOA) {
                    ciControllerCycleGlobalOA(1);
                }

                ciControllerGlobalActivityMode();
            }

            return true;
        }

        if (p.A) {
            const controls = ciControllerGlobalActivityControls();

            if (controls.includes(menu.selected)) {
                audioUnlock();
                menu.activate();
            }

            return true;
        }

        return true;
    }

    ciControllerGlobeHide();

    if (root.id === 'globalPlanning') {
        const cursor = ciControllerPlanningCursor;

        const x = input.right?.x || 0;
        const y = input.right?.y || 0;

        const dpad = b.UP || b.DOWN ||
            b.LEFT || b.RIGHT ||
            p.UP || p.DOWN ||
            p.LEFT || p.RIGHT;

        const moving = Math.hypot(x,y) > .001;

        if (dpad) {
            ciControllerPlanningCursorHide();

            if (menu.selected) {
                menu.selected.classList.add(
                    'ci-controller-focused'
                );
            }

            menu.navigationTick({
                ...input,
                left:{x:0,y:0}
            },now);

            return true;
        }

        if (p.X) {
            const undo = document.getElementById(
                'planningUndo'
            );

            if (menu.available(undo)) undo.click();

            return true;
        }

        if (p.Y) {
            const revise = document.getElementById(
                'planningRevise'
            );

            if (menu.available(revise)) {
                revise.click();
                cursor.active = true;
                ciControllerPlanningCursorRender();
            }

            return true;
        }

        if (p.R3) {
            cursor.x = .5;
            cursor.y = .5;
            cursor.active = true;
        }

        if (moving) {
            cursor.active = true;

            cursor.x = Math.max(.02,Math.min(.98,
                cursor.x + x*.55*dt
            ));

            cursor.y = Math.max(.02,Math.min(.98,
                cursor.y + y*.55*dt
            ));
        }

        if (cursor.active) {
            menu.selected?.classList.remove(
                'ci-controller-focused'
            );

            ciControllerPlanningCursorRender();

            if (p.A) {
                audioUnlock();
                ciControllerPlanningPlace();
            }

            // Consume geographic confirmation even
            // when placement is unavailable.
            return true;
        }

        if (menu.selected) {
            menu.selected.classList.add(
                'ci-controller-focused'
            );
        }

        return false;
    }

    ciControllerPlanningCursorHide();
    return false;
}

/* End controller geographic navigation */

/* .154 Function Map Interaction */

function ciControllerFunctionMap() {
    return document.getElementById(
        'ciControllerVisualMap'
    );
}

function ciControllerFunctionMapActive() {
    return !!ciControllerFunctionMap()
        ?.classList.contains('ci-map-engaged');
}

function ciControllerFunctionMapExit(restoreFocus = false) {
    const map = ciControllerFunctionMap();

    if (!map) return;

    map.classList.remove('ci-map-engaged');
    map.setAttribute('aria-expanded','false');

    if (restoreFocus &&
        window.CIControllerMenu?.available(map)) {
        window.CIControllerMenu.focus(map);
    }
}

function ciControllerFunctionMapEnter() {
    const map = ciControllerFunctionMap();
    const menu = window.CIControllerMenu;

    if (!map || !menu) return false;

    const controls = Array.from(
        map.querySelectorAll('.ci-visual-control')
    ).filter(el => menu.available(el));

    if (!controls.length) return false;

    map.classList.add('ci-map-engaged');
    map.setAttribute('aria-expanded','true');

    const preferred = controls.find(el =>
        el.dataset.physical === 'A'
    ) || controls[0];

    if (!menu.focus(preferred)) {
        ciControllerFunctionMapExit(true);
        return false;
    }

    return true;
}

function ciControllerFunctionMapDispatch(root,input,now) {
    if (root.id !== 'controllerConfigMenu') {
        return false;
    }

    const menu = window.CIControllerMenu;
    const map = ciControllerFunctionMap();
    const p = input.pressed || {};

    if (!map || !menu) return false;

    if (!ciControllerFunctionMapActive()) {
        if (p.A && menu.selected === map) {
            audioUnlock();
            ciControllerFunctionMapEnter();
            return true;
        }

        return false;
    }

    if (p.B) {
        ciControllerFunctionMapExit(true);
        return true;
    }

    if (!map.contains(menu.selected) ||
        menu.selected === map ||
        !menu.available(menu.selected)) {
        ciControllerFunctionMapEnter();
        return true;
    }

    if (p.A) {
        audioUnlock();
        menu.activate();
        return true;
    }

    if (p.L1 || p.R1) {
        menu.cycle(p.L1 ? -1 : 1);
        return true;
    }

    menu.navigationTick(input,now);

    return true;
}

/* End .154 Function Map Interaction */

function ciControllerMenuDispatch(root,input,now) {
    const menu = window.CIControllerMenu;
    const p = input.pressed || {};

    if (ciControllerFunctionMapDispatch(root,input,now)) {
        return;
    }

    if (p.B) {
        if (root.id === 'globalPlanning' &&
            ciControllerPlanningCursor.active) {

            ciControllerPlanningCursorHide();

            if (menu.selected) {
                menu.selected.classList.add(
                    'ci-controller-focused'
                );
            }

            return;
        }

        ciControllerMenuBack(root);
        return;
    }

    if (ciControllerGeographicActions(root,input,now)) return;

    if (p.START && root.id === 'pauseMenu') {
        const resume = document.getElementById('resumeBtn');

        if (menu.available(resume)) resume.click();
        return;
    }

    if (p.A) {
        const selected = menu.selected;

        if (selected &&
            selected.matches('input[type="text"],textarea')) {
            return;
        }

        audioUnlock();
        menu.activate();
        return;
    }

    ciControllerMenuScrollTick(root,input,now);

    if (root.id === 'settingsMenu' && (p.L1 || p.R1)) {
        ciSettingsControllerCycle(p.L1 ? -1 : 1);
        return;
    }

    if (p.L1) {
        menu.cycle(-1);
        return;
    }

    if (p.R1) {
        menu.cycle(1);
        return;
    }

    menu.navigationTick(input,now);
}

/* .154 Universal menu scrolling */

const ciControllerMenuScrollState = {
    root: null,
    target: null,
    selected: null,
    last: 0,
    fraction: 0
};

function ciControllerMenuScrollable(el) {
    if (!el || !el.isConnected) return false;

    if (!window.CIControllerMenu.visible(el)) {
        return false;
    }

    if (el.clientHeight <= 0 ||
        el.scrollHeight <= el.clientHeight + 2) {
        return false;
    }

    const overflow = getComputedStyle(el).overflowY;

    return overflow === 'auto' ||
        overflow === 'scroll' ||
        overflow === 'overlay';
}

function ciControllerMenuScrollTarget(root,selected) {

    if (root && root.id === 'settingsMenu') {
        const body = root.querySelector('.ci-settings-body');

        return ciControllerMenuScrollable(body) ? body : null;
    }

    if (selected && root.contains(selected)) {
        let el = selected.parentElement;

        while (el && root.contains(el)) {
            if (ciControllerMenuScrollable(el)) {
                return el;
            }

            if (el === root) break;

            el = el.parentElement;
        }
    }

    const preferred = root.querySelectorAll(
        '[data-ci-menu-scroll], ' +
        '.briefing-scroll, ' +
        '.ci-briefing-scroll, ' +
        '.campaign-pane:not(.hidden), ' +
        '.menupanel'
    );

    for (const el of preferred) {
        if (ciControllerMenuScrollable(el)) {
            return el;
        }
    }

    if (ciControllerMenuScrollable(root)) {
        return root;
    }

    let best = null;
    let bestArea = 0;

    for (const el of root.querySelectorAll('*')) {
        if (!ciControllerMenuScrollable(el)) {
            continue;
        }

        const area = el.clientWidth * el.clientHeight;

        if (area > bestArea) {
            best = el;
            bestArea = area;
        }
    }

    return best;
}

function ciControllerMenuScrollTick(root,input,now) {
    const menu = window.CIControllerMenu;
    const state = ciControllerMenuScrollState;

    if (!menu || !root || menu.editing ||
        (root.id === 'controllerConfigMenu' &&
            ciControllerFunctionMapActive()) ||
        root.id === 'globalMenu' ||
        root.id === 'globalPlanning') {
        state.root = null;
        state.target = null;
        state.selected = null;
        state.last = 0;
        state.fraction = 0;
        return false;
    }

    /* .155 Retro AAR Directional Scrolling */
    let y = Number(input.right?.y) || 0;

    if (root.id === 'end' &&
        document.body.classList.contains('retro-mode')) {

        const b = input.buttons || {};

        if (b.UP || b.DOWN) {
            y = (b.DOWN ? 1 : 0) - (b.UP ? 1 : 0);
        } else if (Math.abs(y) <= .15) {
            y = Number(input.left?.y) || 0;
        }
    }
    /* END .155 Retro AAR Directional Scrolling */

    if (Math.abs(y) <= .15) {
        state.root = null;
        state.target = null;
        state.selected = null;
        state.last = 0;
        state.fraction = 0;
        return false;
    }

    const selected = menu.selected;

    if (state.root !== root ||
        state.selected !== selected ||
        !state.target ||
        !root.contains(state.target) ||
        !ciControllerMenuScrollable(state.target)) {

        state.root = root;
        state.selected = selected;
        state.target = ciControllerMenuScrollTarget(
            root,selected
        );
        state.last = now;
        state.fraction = 0;
    }

    if (!state.target) return false;

    const dt = Math.min(
        .05,
        Math.max(0,(now - state.last) / 1000)
    );

    state.last = now;

    const strength = Math.min(
        1,
        (Math.abs(y) - .15) / .85
    );

    const movement =
        Math.sign(y) * strength * 480 * dt +
        state.fraction;

    const pixels = Math.trunc(movement);

    state.fraction = movement - pixels;

    if (pixels !== 0) {
        state.target.scrollTop += pixels;
    }

    return true;
}

/* End universal menu scrolling */

function ciControllerMenuSchedule() {
    if (ciControllerMenuFaulted || ciControllerMenuFrame !== null) return;

    ciControllerMenuFrame = requestAnimationFrame(now => {
        ciControllerMenuFrame = null;

        try {
            const root = ciControllerMenuContext();
            ciFpsMenuTick(root,now);
            const menu = window.CIControllerMenu;
            const controller = window.CIController;

            if(ciNarrativeControllerOwn(controller)){
                return;
            }

            if(ciEclipseControllerOwn(controller)){
                return;
            }

            if (!root || !menu || !controller) {
                ciControllerFunctionMapExit();
                ciMenuHintClear();
                if (ciControllerMenuOwner) {
                    menu?.leave();
                    ciControllerGlobeHide();
                ciControllerPlanningCursorHide();
                    ciControllerMenuOwner = null;
                }
                return;
            }

            /* .152 Capture and pointer interaction isolation */

            const capture = controller.getCaptureState();

            if (capture.active ||
                capture.phase === 'settling') {
                ciMenuHintClear();

                controller.poll();
                return;
            }


        if (ciControllerPointerMode) {
                const pointerInput = controller.poll();
                ciMenuHintRefresh(root,pointerInput,now);

                if (ciControllerPointerHeld ||
                    !pointerInput.connected ||
                    !pointerInput.profile) return;

                const buttons = Object.values(
                    pointerInput.buttons || {}
                ).some(Boolean);

                const movement =
                    Math.hypot(
                        pointerInput.left?.x || 0,
                        pointerInput.left?.y || 0
                    ) > .35 ||
                    Math.hypot(
                        pointerInput.right?.x || 0,
                        pointerInput.right?.y || 0
                    ) > .35;

                if (ciControllerPointerReleaseRequired) {
                    if (!buttons && !movement) {
                        ciControllerPointerReleaseRequired = false;
                    }

                    return;
                }

                if (!buttons && !movement) return;

                ciControllerPointerMode = false;
            }

            if (ciControllerMenuOwner !== root) {
                if (root.id !== 'controllerConfigMenu' &&
                    root.id !== 'ciControllerCaptureDialog') {
                    ciControllerFunctionMapExit();
                }

                ciControllerMenuOwner = root;
                ciControllerMenuScrollState.root = null;
                ciControllerMenuScrollState.target = null;
                ciControllerMenuScrollState.selected = null;
                ciControllerMenuScrollState.last = 0;
                ciControllerMenuScrollState.fraction = 0;
                ciControllerGeoLast = 0;
                ciControllerGlobeHide();
                ciControllerPlanningCursorHide();
                controller.reset();
                menu.enter(root);

                if (root.id === 'ciControllerConfirmation') {
                    menu.focus(document.getElementById(
                        'ciControllerConfirmCancel'
                    ));
                }
            }

            const input = controller.poll();

            if (!input.connected || !input.profile) {
                if(ciEclipseAARActive()){
                    ciEclipseAARSession.controllerArmed=false;
                }

                ciControllerFunctionMapExit();
                ciMenuHintClear();
                ciControllerGlobeHide();
                ciControllerPlanningCursorHide();
                menu.leave();
                return;
            }

            menu.enter(root);

            if(!ciEclipseAARControllerReady(root,input)){
                ciMenuHintRefresh(root,input,now);
                return;
            }

            ciControllerMenuDispatch(root,input,now);
            ciMenuHintRefresh(ciControllerMenuContext(),input,now);

        } catch (error) {
            ciControllerMenuFaulted = true;
            ciMenuHintClear();
            console.error('Controller menu suspended:',error);
            window.CIControllerMenu?.leave();
            ciControllerGlobeHide();
                ciControllerPlanningCursorHide();
            ciControllerMenuOwner = null;
        } finally {
            ciControllerMenuSchedule();
        }
    });
}

document.addEventListener('pointerdown',()=>{
    ciControllerFunctionMapExit();
    ciControllerPointerMode = true;
    ciControllerPointerHeld = true;
    ciControllerPointerReleaseRequired = true;

    window.CIControllerMenu?.leave();
    ciControllerGlobeHide();
                ciControllerPlanningCursorHide();
    ciControllerMenuOwner = null;
},{capture:true});

for (const eventName of ['pointerup','pointercancel']) {
    document.addEventListener(eventName,()=>{
        ciControllerPointerHeld = false;
    },{capture:true});
}

window.addEventListener('blur',()=>{
    ciControllerPointerHeld = false;
});

document.addEventListener('visibilitychange',()=>{
    if (document.hidden) {
        ciControllerPointerHeld = false;
        ciControllerResolveConfirmation(false);
        ciControllerGlobeHide();
                ciControllerPlanningCursorHide();
        window.CIControllerMenu?.leave();
        ciControllerMenuOwner = null;
    }
});

ciControllerMenuSchedule();

/* End controller menu lifecycle */

/* BEGIN CI OPERATIONAL ENVIRONMENT STATE // .156 */

const ciEnvironmentSeverityThresholds = Object.freeze({
    favorable:.20,
    degraded:.60,
    adverse:.90
});

let ciEnvironmentOperationalSeed=
    ((Date.now()>>>0)^0x9E3779B9)>>>0;

let ciEnvironmentAttemptCounter=0;
let ciEnvironmentOperationalState=null;

/* BEGIN CI DYNAMIC ENVIRONMENT STATE // .156 */
const ciEnvironmentSeverityOrder=Object.freeze([
    'FAVORABLE',
    'DEGRADED',
    'ADVERSE',
    'SEVERE'
]);

const ciEnvironmentDynamicConfig=Object.freeze({
    initialMin:60,
    initialMax:90,
    reassessMin:45,
    reassessMax:90,
    visualTransitionSeconds:8,
    maxFrameGapMs:250
});

let ciEnvironmentProgressionSeed=1;
let ciEnvironmentActiveSeconds=0;
let ciEnvironmentOperationLast=null;
let ciEnvironmentNextReassessment=Infinity;

function ciEnvironmentProgressionRandom(){
    ciEnvironmentProgressionSeed=(
        Math.imul(1664525,ciEnvironmentProgressionSeed)+1013904223
    )>>>0;

    return ciEnvironmentProgressionSeed/4294967296;
}

function ciEnvironmentReassessmentDelay(initial){
    const config=ciEnvironmentDynamicConfig;

    const min=initial
        ? config.initialMin
        : config.reassessMin;

    const max=initial
        ? config.initialMax
        : config.reassessMax;

    return min+(max-min)*ciEnvironmentProgressionRandom();
}

function ciEnvironmentNextSeverity(severity,roll){
    switch(severity){
        case 'FAVORABLE':
            return roll<.70?'FAVORABLE':'DEGRADED';

        case 'DEGRADED':
            return roll<.20
                ? 'FAVORABLE'
                : roll<.80?'DEGRADED':'ADVERSE';

        case 'ADVERSE':
            return roll<.25
                ? 'DEGRADED'
                : roll<.85?'ADVERSE':'SEVERE';

        case 'SEVERE':
            return roll<.35?'ADVERSE':'SEVERE';

        default:
            return severity;
    }
}

function ciEnvironmentSuspendOperationClock(){
    ciEnvironmentOperationLast=null;
}

function ciEnvironmentResetProgression(){
    ciEnvironmentActiveSeconds=0;
    ciEnvironmentOperationLast=null;
    ciEnvironmentNextReassessment=Infinity;
}

function ciEnvironmentStartProgression(){
    ciEnvironmentResetProgression();

    ciEnvironmentProgressionSeed=(
        ciEnvironmentOperationalSeed ^
        Math.imul(ciEnvironmentAttemptCounter,0x85EBCA6B) ^
        0xC2B2AE35
    )>>>0;

    ciEnvironmentNextReassessment=
        ciEnvironmentReassessmentDelay(true);
}

function ciEnvironmentReassessOperation(){
    const state=ciEnvironmentCurrentOperation();

    if(!state)return;

    const roll=ciEnvironmentProgressionRandom();

    const severity=ciEnvironmentNextSeverity(
        state.severity,roll
    );

    const changed=severity!==state.severity;

    const peakSeverity=
        ciEnvironmentSeverityOrder.indexOf(severity)>
        ciEnvironmentSeverityOrder.indexOf(state.peakSeverity)
            ? severity
            : state.peakSeverity;

    ciEnvironmentOperationalState=Object.freeze({
        ...state,
        severity:severity,
        kind:severity==='FAVORABLE'
            ? 'clear'
            : ciEnvironmentProfiles[state.oa].kind,
        peakSeverity:peakSeverity,
        previousSeverity:changed
            ? state.severity
            : state.previousSeverity,
        severityChangedAt:changed
            ? ciEnvironmentActiveSeconds
            : state.severityChangedAt,
        transitionCount:state.transitionCount+(changed?1:0),
        reassessmentCount:state.reassessmentCount+1,
        lastReassessmentRoll:roll,
        lastReassessmentAt:ciEnvironmentActiveSeconds
    });

    ciEnvironmentNextReassessment=
        ciEnvironmentActiveSeconds+
        ciEnvironmentReassessmentDelay(false);
}

function ciEnvironmentAdvanceOperation(now){
    const state=ciEnvironmentCurrentOperation();

    if(!state ||
       !running ||
       window.CP_MENU ||
       window.CP_PAUSED ||
       document.hidden ||
       ciGameplayPageHidden){

        ciEnvironmentSuspendOperationClock();
        return;
    }

    if(!Number.isFinite(now)){
        ciEnvironmentSuspendOperationClock();
        return;
    }

    const previous=ciEnvironmentOperationLast;
    ciEnvironmentOperationLast=now;

    if(previous===null)return;

    const delta=now-previous;

    if(delta<=0 ||
       delta>ciEnvironmentDynamicConfig.maxFrameGapMs){
        return;
    }

    ciEnvironmentActiveSeconds+=delta/1000;

    if(ciEnvironmentActiveSeconds>=ciEnvironmentNextReassessment){
        ciEnvironmentReassessOperation();
    }
}
/* END CI DYNAMIC ENVIRONMENT STATE */

/* BEGIN CI ENVIRONMENTAL INTENSITY // .156 */
const ciEnvironmentIntensityLevels=Object.freeze({
    FAVORABLE:0,
    DEGRADED:.55,
    ADVERSE:1,
    SEVERE:1.35
});

function ciEnvironmentVisualIntensity(state){
    if(!state)return 0;

    const target=ciEnvironmentIntensityLevels[state.severity]??0;

    if(!state.transitionCount)return target;

    const previous=
        ciEnvironmentIntensityLevels[state.previousSeverity]??target;

    const elapsed=Math.max(
        0,ciEnvironmentActiveSeconds-state.severityChangedAt
    );

    const progress=Math.min(
        1,elapsed/ciEnvironmentDynamicConfig.visualTransitionSeconds
    );

    const eased=progress*progress*(3-2*progress);

    return previous+(target-previous)*eased;
}
/* END CI ENVIRONMENTAL INTENSITY */

/* BEGIN CI ISR ENVIRONMENTAL MODIFIERS // .156 */
const ciEnvironmentISRProfiles=Object.freeze({
    STANDARD:Object.freeze({
        FAVORABLE:1,DEGRADED:.95,ADVERSE:.85,SEVERE:.75
    }),
    WIDE:Object.freeze({
        FAVORABLE:1,DEGRADED:.95,ADVERSE:.85,SEVERE:.75
    }),
    RAPID:Object.freeze({
        FAVORABLE:1,DEGRADED:.95,ADVERSE:.85,SEVERE:.75
    }),
    ORBIT:Object.freeze({
        FAVORABLE:1,DEGRADED:.97,ADVERSE:.90,SEVERE:.85
    }),
    HARDENED:Object.freeze({
        FAVORABLE:1,DEGRADED:.98,ADVERSE:.94,SEVERE:.90
    }),
    ORACLE:Object.freeze({
        FAVORABLE:1,DEGRADED:.95,ADVERSE:.85,SEVERE:.75
    }),
    WRAITH:Object.freeze({
        FAVORABLE:1,DEGRADED:1,ADVERSE:1,SEVERE:1
    })
});

function ciEnvironmentISRRadiusFactor(capability){
    if(!/^(01|02|03|04|05|06)-0[1-5]$/.test(
        campaignMission||''
    ))return 1;

    const state=ciEnvironmentCurrentOperation();
    if(!state)return 1;

    if(capability==='WRAITH')return 1;

    const profile=Object.prototype.hasOwnProperty.call(
        ciEnvironmentISRProfiles,capability
    )?ciEnvironmentISRProfiles[capability]:
        ciEnvironmentISRProfiles.STANDARD;

    const target=profile[state.severity]??1;

    if(!state.transitionCount)return target;

    const previous=profile[state.previousSeverity]??target;

    if(previous===target)return target;

    const elapsed=Math.max(
        0,ciEnvironmentActiveSeconds-state.severityChangedAt
    );

    const progress=Math.min(
        1,elapsed/ciEnvironmentDynamicConfig.visualTransitionSeconds
    );

    const eased=progress*progress*(3-2*progress);

    return previous+(target-previous)*eased;
}
/* END CI ISR ENVIRONMENTAL MODIFIERS */

/* BEGIN CI ENVIRONMENTAL COLLECTION SAFEGUARDS // .156 */
function ciEnvironmentVerdantTrafficRadius(){
    normalizeISRCapability();
    return 118*ciEnvironmentISRRadiusFactor(isrCapability);
}

function ciEnvironmentCollectionCoverageLost(target){
    if(!target || !ciEnvironmentCurrentOperation())return false;

    normalizeISRCapability();

    const factor=ciEnvironmentISRRadiusFactor(isrCapability);

    if(factor>=1)return false;

    const effective=cpEffectiveISRRadius();
    const baseline=effective/factor;
    const distance=D(A,target);

    return distance>effective && distance<=baseline;
}
/* END CI ENVIRONMENTAL COLLECTION SAFEGUARDS */

function ciEnvironmentOperationalRandom(){
    ciEnvironmentOperationalSeed=(
        Math.imul(1664525,ciEnvironmentOperationalSeed)+1013904223
    )>>>0;

    return ciEnvironmentOperationalSeed/4294967296;
}

function ciEnvironmentSeverityFromRoll(roll){
    if(roll<ciEnvironmentSeverityThresholds.favorable)return 'FAVORABLE';
    if(roll<ciEnvironmentSeverityThresholds.degraded)return 'DEGRADED';
    if(roll<ciEnvironmentSeverityThresholds.adverse)return 'ADVERSE';
    return 'SEVERE';
}

function ciEnvironmentClearOperation(){ciWeatherHUDHide();
    ciEnvironmentOperationalState=null;
    ciEnvironmentResetProgression();
}

function ciEnvironmentBeginOperation(){
    ciEnvironmentClearOperation();

    if(!/^(01|02|03|04|05|06)-0[1-5]$/.test(campaignMission||'')){
        return;
    }

    const profile=ciEnvironmentProfiles[activeOA];
    if(!profile)return;

    const roll=ciEnvironmentOperationalRandom();
    const severity=ciEnvironmentSeverityFromRoll(roll);

    ciEnvironmentOperationalState=Object.freeze({
        attempt:++ciEnvironmentAttemptCounter,
        mission:campaignMission,
        oa:activeOA,
        kind:severity==='FAVORABLE'?'clear':profile.kind,
        severity:severity,
        roll:roll,
        initialSeverity:severity,
        peakSeverity:severity,
        previousSeverity:severity,
        severityChangedAt:0,
        transitionCount:0,
        reassessmentCount:0,
        lastReassessmentRoll:null,
        lastReassessmentAt:null
    });

    ciEnvironmentStartProgression();
}

function ciEnvironmentCurrentOperation(){
    const state=ciEnvironmentOperationalState;

    if(!state ||
       state.mission!==campaignMission ||
       state.oa!==activeOA)return null;

    return state;
}

/* END CI OPERATIONAL ENVIRONMENT STATE */

/* BEGIN CI LIVE WEATHER HUD // .156 */

const ciWeatherHUDColors=Object.freeze({
    FAVORABLE:'#86c99a',
    DEGRADED:'#e3ce76',
    ADVERSE:'#e5a064',
    SEVERE:'#e36c6c'
});

const ciWeatherHUDIcons=Object.freeze({
    clear:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',

    mist:'<path d="M5 8h14M3 12h18M6 16h12"/>',

    fog:'<path d="M6 10h12a3 3 0 0 0 0-6h-2a5 5 0 0 0-9 1 3 3 0 0 0-1 5ZM3 14h18M5 18h14M8 22h8"/>',

    rain:'<path d="M6 15h12a4 4 0 0 0 0-8h-1a6 6 0 0 0-11-1 4.5 4.5 0 0 0 0 9Z"/><path d="m8 18-1 3m6-3-1 3m6-3-1 3"/>',

    sand:'<path d="M3 6h12a3 3 0 1 0-3-3M2 11h17a3 3 0 1 1-3 3M4 17h8a3 3 0 1 1-3 3"/>',

    storm:'<path d="M6 14h12a4 4 0 0 0 0-8h-1a6 6 0 0 0-11-1 4.5 4.5 0 0 0 0 9Z"/><path d="m13 12-4 6h5l-3 5"/>',

    snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4M18 19l-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1"/>'
});

let ciWeatherHUDLastAttempt=-1;
let ciWeatherHUDLastUpdate=-Infinity;
let ciWeatherHUDElements=null;

function ciWeatherHUDHide(){
    if(document.body.classList.contains('ci-wx-prototype')){
        document.body.classList.remove('ci-wx-prototype');
    }

    ciWeatherHUDLastAttempt=-1;
    ciWeatherHUDLastUpdate=-Infinity;
}

function ciWeatherHUDUpdate(){
    const state=ciEnvironmentCurrentOperation();

    if(!state ||
       window.CP_MENU ||
       !/^(01|02|03|04|05|06)-0[1-5]$/.test(
           campaignMission||''
       )){
        ciWeatherHUDHide();
        return;
    }

    if(window.CP_PAUSED ||
       document.hidden ||
       ciGameplayPageHidden)return;

    const activeSeconds=ciEnvironmentActiveSeconds;
    const newAttempt=ciWeatherHUDLastAttempt!==state.attempt;

    if(!newAttempt &&
       activeSeconds-ciWeatherHUDLastUpdate<.2)return;

    if(!ciWeatherHUDElements){
        const hud=document.getElementById('ciWeatherHUD');

        if(!hud)return;

        ciWeatherHUDElements={
            hud:hud,
            severity:document.getElementById('ciWxSeverity'),
            factor:document.getElementById('ciWxFactor'),
            meter:document.getElementById('ciWxMeter'),
            trend:document.getElementById('ciWxTrend'),
            icon:hud.querySelector('.ci-wx-icon')
        };
    }

    const e=ciWeatherHUDElements;

    if(!e.severity || !e.factor || !e.meter ||
       !e.trend || !e.icon)return;

    const factor=ciEnvironmentISRRadiusFactor(isrCapability);

    const percentage=Math.round(
        Math.max(0,Math.min(1,factor))*100
    );

    const color=ciWeatherHUDColors[state.severity]||
        ciWeatherHUDColors.FAVORABLE;

    const elapsed=Math.max(
        0,activeSeconds-state.severityChangedAt
    );

    let trend='STABLE';

    if(state.transitionCount &&
       elapsed<ciEnvironmentDynamicConfig.visualTransitionSeconds){

        const previous=ciEnvironmentSeverityOrder.indexOf(
            state.previousSeverity
        );

        const current=ciEnvironmentSeverityOrder.indexOf(
            state.severity
        );

        if(current>previous)trend='DETERIORATING';
        if(current<previous)trend='IMPROVING';
    }

    // Localized alert driven by the existing active-operation clock.
    let alert='none';

    if(state.transitionCount && elapsed<3){
        if(trend==='IMPROVING'){
            alert='improving';
        }else if(trend==='DETERIORATING'){
            alert=state.severity==='SEVERE'
                ?'severe':'deteriorating';
        }
    }

    if(e.hud.getAttribute('data-wx-alert')!==alert){
        e.hud.setAttribute('data-wx-alert',alert);
    }

    // Three one-second pulses without a separate animation loop.
    const pulse=alert==='none'
        ?0
        :Math.round(
            Math.pow(Math.sin(Math.PI*elapsed),2)*100
        );

    const pulseValue=(pulse/100).toFixed(2);

    if(e.hud.style.getPropertyValue('--ci-wx-pulse')!==pulseValue){
        e.hud.style.setProperty('--ci-wx-pulse',pulseValue);
    }

    const iconKind=Object.prototype.hasOwnProperty.call(
        ciWeatherHUDIcons,state.kind
    )?state.kind:'clear';

    ciRenderText(e.severity,state.severity);
    ciRenderText(e.factor,percentage+'%');
    ciRenderText(e.trend,trend);

    if(e.meter.style.width!==percentage+'%'){
        e.meter.style.width=percentage+'%';
    }

    if(e.hud.style.getPropertyValue('--ci-wx-color')!==color){
        e.hud.style.setProperty('--ci-wx-color',color);
    }

    if(e.icon.getAttribute('data-weather-kind')!==iconKind){
        e.icon.innerHTML=ciWeatherHUDIcons[iconKind];
        e.icon.setAttribute('data-weather-kind',iconKind);
    }

    const label='Environmental conditions: '+state.severity+
        ', '+iconKind+', ISR radius '+percentage+
        ' percent, '+trend.toLowerCase();

    if(e.hud.getAttribute('aria-label')!==label){
        e.hud.setAttribute('aria-label',label);
    }

    if(!document.body.classList.contains('ci-wx-prototype')){
        document.body.classList.add('ci-wx-prototype');
    }

    ciWeatherHUDLastAttempt=state.attempt;
    ciWeatherHUDLastUpdate=activeSeconds;
}

/* END CI LIVE WEATHER HUD */


/* BEGIN CI157 ENV006 // ENVIRONMENTAL AUDIO ENGINE */

const ciEnvironmentAudioFiles=Object.freeze({
    KESTREL:'weather-kestrel-wind.ogg',
    VANTAGE:'weather-vantage-wind.ogg',
    VERDANT:'weather-verdant-rain.ogg',
    MIRAGE:'weather-mirage-sand.ogg',
    TEMPEST:'weather-tempest-storm.ogg',
    ARCTIC:'weather-polaris-blizzard.ogg'
});

const ciEnvironmentAudioLevels=Object.freeze({
    FAVORABLE:0,
    DEGRADED:.30,
    ADVERSE:.65,
    SEVERE:1
});

const ciEnvironmentAudioConfig=Object.freeze({
    path:'assets/audio/environment/',
    defaultVolume:.70,
    ambientGain:.30,
    thunderGain:0.90,
    transitionSeconds:8,
    updateSeconds:.10,
    retrySeconds:5
});

let ciEnvironmentAudioAmbient=null;
let ciEnvironmentAudioThunder=null;
let ciEnvironmentAudioAttempt=-1;
let ciEnvironmentAudioOA='';
let ciEnvironmentAudioLast=-Infinity;
let ciEnvironmentAudioNextThunder=Infinity;
let ciEnvironmentAudioThunderSeverity='';
let ciEnvironmentAudioRetryAt=0;
let ciEnvironmentAudioSeed=0x6D2B79F5;
let ciEnvironmentAudioFaultAttempt=-1;

function ciEnvironmentAudioRandom(){
    ciEnvironmentAudioSeed=(
        Math.imul(ciEnvironmentAudioSeed,1664525)+1013904223
    )>>>0;

    return ciEnvironmentAudioSeed/4294967296;
}

function ciEnvironmentAudioVolume(){
    return audioLevels.environment;
}

function ciEnvironmentAudioIntensity(state){
    if(!state)return 0;

    const target=ciEnvironmentAudioLevels[state.severity]??0;

    if(!state.transitionCount)return target;

    const previous=
        ciEnvironmentAudioLevels[state.previousSeverity]??target;

    const elapsed=Math.max(
        0,ciEnvironmentActiveSeconds-state.severityChangedAt
    );

    const progress=Math.min(
        1,elapsed/ciEnvironmentAudioConfig.transitionSeconds
    );

    const eased=progress*progress*(3-2*progress);

    return previous+(target-previous)*eased;
}

function ciEnvironmentAudioEligible(){
    return running &&
        !campaignFinished &&
        !window.CP_MENU &&
        !window.CP_PAUSED &&
        !document.hidden &&
        !ciGameplayPageHidden &&
        !ciAudioBackgrounded &&
        !masterMuted &&
        ciEnvironmentAudioVolume()>0 &&
        /^(01|02|03|04|05|06)-0[1-5]$/.test(
            campaignMission||''
        );
}

function ciEnvironmentAudioRelease(slot){
    if(!slot)return;

    slot.cancelled=true;

    try{slot.audio.pause()}catch(_){}
    try{slot.audio.removeAttribute('src')}catch(_){}
    try{slot.audio.load()}catch(_){}
}

function ciEnvironmentAudioStopAmbient(){
    const slot=ciEnvironmentAudioAmbient;
    ciEnvironmentAudioAmbient=null;
    ciEnvironmentAudioRelease(slot);
}

function ciEnvironmentAudioStopThunder(){
    const slot=ciEnvironmentAudioThunder;
    ciEnvironmentAudioThunder=null;
    ciEnvironmentAudioRelease(slot);
}

function ciEnvironmentAudioSuspend(){
    ciEnvironmentAudioStopAmbient();
    ciEnvironmentAudioStopThunder();
    ciThunderMusicReset();
    ciEnvironmentAudioLast=-Infinity;
}

function ciEnvironmentAudioDispose(){
    ciEnvironmentAudioSuspend();

    ciEnvironmentAudioAttempt=-1;
    ciEnvironmentAudioOA='';
    ciEnvironmentAudioNextThunder=Infinity;
    ciEnvironmentAudioThunderSeverity='';
    ciEnvironmentAudioRetryAt=0;
    ciEnvironmentAudioFaultAttempt=-1;
}

function ciEnvironmentAudioOwns(slot){
    return !slot.cancelled &&
        (slot===ciEnvironmentAudioAmbient ||
         slot===ciEnvironmentAudioThunder);
}

function ciEnvironmentAudioValid(slot){
    if(!ciEnvironmentAudioOwns(slot) ||
       !ciEnvironmentAudioEligible())return false;

    const state=ciEnvironmentCurrentOperation();

    return !!state &&
        state.attempt===slot.attempt &&
        state.oa===slot.oa;
}

function ciEnvironmentAudioFailed(slot){
    if(!ciEnvironmentAudioOwns(slot))return;

    if(slot===ciEnvironmentAudioAmbient){
        ciEnvironmentAudioRetryAt=
            ciEnvironmentActiveSeconds+
            ciEnvironmentAudioConfig.retrySeconds;

        ciEnvironmentAudioStopAmbient();
    }else{
        ciEnvironmentAudioStopThunder();
    }
}

function ciEnvironmentAudioCreate(file,looped,volume,state){
    const audio=new Audio();

    audio.preload='auto';
    audio.playsInline=true;
    audio.loop=looped;
    audio.volume=Math.max(0,Math.min(1,volume));

    const slot={
        audio:audio,
        attempt:state.attempt,
        oa:state.oa,
        cancelled:false,
        pending:true
    };

    if(looped){
        ciEnvironmentAudioAmbient=slot;
    }else{
        ciEnvironmentAudioThunder=slot;

        audio.addEventListener('ended',()=>{
            if(ciEnvironmentAudioThunder===slot){
                ciEnvironmentAudioStopThunder();
            }
        },{once:true});
    }

    audio.addEventListener('error',()=>{
        ciEnvironmentAudioFailed(slot);
    },{once:true});

    try{
        audio.src=ciEnvironmentAudioConfig.path+file;

        const playback=audio.play();

        Promise.resolve(playback).then(()=>{
            slot.pending=false;

            if(!ciEnvironmentAudioValid(slot)){
                if(ciEnvironmentAudioOwns(slot)){
                    if(looped){
                        ciEnvironmentAudioStopAmbient();
                    }else{
                        ciEnvironmentAudioStopThunder();
                    }
                }else{
                    ciEnvironmentAudioRelease(slot);
                }
            }
        }).catch(()=>{
            slot.pending=false;
            ciEnvironmentAudioFailed(slot);
        });
    }catch(_){
        slot.pending=false;
        ciEnvironmentAudioFailed(slot);
    }
}

function ciEnvironmentAudioScheduleThunder(state){
    let min,max;

    if(state.severity==='SEVERE'){
        min=12;
        max=25;
    }else if(state.severity==='ADVERSE'){
        min=25;
        max=45;
    }else{
        ciEnvironmentAudioNextThunder=Infinity;
        return;
    }

    ciEnvironmentAudioNextThunder=
        ciEnvironmentActiveSeconds+
        min+(max-min)*ciEnvironmentAudioRandom();
}

function ciEnvironmentAudioTick(now){
    try{
        if(!ciEnvironmentAudioEligible()){
            ciEnvironmentAudioSuspend();
            return;
        }

        const state=ciEnvironmentCurrentOperation();

        if(!state ||
           !Object.prototype.hasOwnProperty.call(
               ciEnvironmentAudioFiles,state.oa
           )){
            ciEnvironmentAudioDispose();
            return;
        }

        if(ciEnvironmentAudioAttempt!==state.attempt ||
           ciEnvironmentAudioOA!==state.oa){

            ciEnvironmentAudioDispose();

            ciEnvironmentAudioAttempt=state.attempt;
            ciEnvironmentAudioOA=state.oa;

            ciEnvironmentAudioSeed=(
                0x6D2B79F5 ^
                Math.imul(state.attempt,0x85EBCA6B)
            )>>>0;
        }

        if(ciEnvironmentAudioFaultAttempt===state.attempt)return;

        const active=ciEnvironmentActiveSeconds;

        if(active-ciEnvironmentAudioLast<
           ciEnvironmentAudioConfig.updateSeconds)return;

        ciEnvironmentAudioLast=active;

        const intensity=ciEnvironmentAudioIntensity(state);

        const gain=Math.max(0,Math.min(
            1,
            intensity*
            ciEnvironmentAudioVolume()*
            ciEnvironmentAudioConfig.ambientGain
        ));

        if(gain<=0){
            ciEnvironmentAudioStopAmbient();
        }else if(!ciEnvironmentAudioAmbient){
            if(active>=ciEnvironmentAudioRetryAt){
                ciEnvironmentAudioCreate(
                    ciEnvironmentAudioFiles[state.oa],
                    true,gain,state
                );
            }
        }else{
            ciEnvironmentAudioAmbient.audio.volume=gain;
        }

        const thunderEligible=
            state.oa==='TEMPEST' &&
            (state.severity==='ADVERSE' ||
             state.severity==='SEVERE');

        if(!thunderEligible){
            ciEnvironmentAudioStopThunder();
            ciEnvironmentAudioNextThunder=Infinity;
            ciEnvironmentAudioThunderSeverity='';
            return;
        }

        if(ciEnvironmentAudioThunderSeverity!==state.severity){
            ciEnvironmentAudioThunderSeverity=state.severity;
            ciEnvironmentAudioScheduleThunder(state);
        }

        const thunderGain=Math.max(0,Math.min(
            1,
            intensity*
            ciEnvironmentAudioVolume()*
            ciEnvironmentAudioConfig.thunderGain
        ));

        if(ciEnvironmentAudioThunder){
            ciEnvironmentAudioThunder.audio.volume=thunderGain;
        }

        if(active>=ciEnvironmentAudioNextThunder &&
           !ciEnvironmentAudioThunder &&
           thunderGain>0){

            const file=ciEnvironmentAudioRandom()<.5
                ?'weather-thunder-01.ogg'
                :'weather-thunder-02.ogg';

            ciEnvironmentAudioScheduleThunder(state);

            ciEnvironmentAudioCreate(
                file,false,thunderGain,state
            );
        }
    }catch(error){
        ciEnvironmentAudioSuspend();

        ciEnvironmentAudioFaultAttempt=
            ciEnvironmentAudioAttempt;

        try{
            rec('ENV_AUDIO',String(error));
        }catch(_){}
    }
}

/* END CI157 ENV006 ENVIRONMENTAL AUDIO ENGINE */

/* BEGIN CI ENVIRONMENTAL ENGINE // .156 */

const ciEnvironmentProfiles = Object.freeze({
    KESTREL: {kind:'mist', count:5, speed:12, opacity:.18},
    VANTAGE: {kind:'fog', count:7, speed:9, opacity:.19},
    VERDANT: {kind:'rain', count:30, speed:320, opacity:.42, fps:30},
    MIRAGE:  {kind:'sand', count:32, speed:115, opacity:.65, fps:30},
    TEMPEST: {kind:'storm', count:110, speed:480, opacity:.42},
    ARCTIC:  {kind:'snow', count:85, speed:38, opacity:.58}
});

/* CI157 ENV005 // ENVIRONMENTAL GRAPHICS QUALITY */
const ciEnvironmentReducedProfiles = Object.freeze(
    Object.fromEntries(
        Object.entries(ciEnvironmentProfiles).map(
            ([oa,profile])=>[
                oa,
                Object.freeze({
                    ...profile,
                    count:Math.max(1,Math.round(profile.count*.4)),
                    fps:15
                })
            ]
        )
    )
);

let ciEnvironmentGraphicsMode = 'FULL';
/* END CI157 ENV005 GRAPHICS PROFILES */

let ciEnvironmentLayer = null;
let ciEnvironmentCanvas = null;
let ciEnvironmentContext = null;
let ciEnvironmentOA = '';
let ciEnvironmentParticles = [];
let ciEnvironmentLast = 0;
let ciEnvironmentTime = 0;
let ciEnvironmentDisabled = false;
let ciEnvironmentMotionQuery = null;
let ciEnvironmentReducedMotion = false;
let ciEnvironmentStormNext = 8;
let ciEnvironmentStormFlashes = [];

function ciEnvironmentMotionPreference(){
    if(!ciEnvironmentMotionQuery && window.matchMedia){
        ciEnvironmentMotionQuery=window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        ciEnvironmentReducedMotion=ciEnvironmentMotionQuery.matches;

        const update=event=>{
            ciEnvironmentReducedMotion=event.matches;
            if(event.matches)ciEnvironmentSuspend();
        };

        if(ciEnvironmentMotionQuery.addEventListener){
            ciEnvironmentMotionQuery.addEventListener('change',update);
        }else if(ciEnvironmentMotionQuery.addListener){
            ciEnvironmentMotionQuery.addListener(update);
        }
    }

    return ciEnvironmentReducedMotion;
}

let ciEnvironmentSeed=(Date.now()>>>0)||1;

function ciEnvironmentRandom(){
    ciEnvironmentSeed=(
        Math.imul(1664525,ciEnvironmentSeed)+1013904223
    )>>>0;

    return ciEnvironmentSeed/4294967296;
}

function ciEnvironmentCreate(){
    if(ciEnvironmentCanvas)return true;

    const map = document.getElementById('map');
    const anchor = document.getElementById('passiveRanges');

    if(!map || !anchor || anchor.parentNode!==map)return false;

    const ns = 'http://www.w3.org/2000/svg';
    const layer = document.createElementNS(ns,'foreignObject');

    layer.setAttribute('id','ciEnvironmentLayer');
    layer.setAttribute('x','0');
    layer.setAttribute('y','0');
    layer.setAttribute('width','900');
    layer.setAttribute('height','650');
    layer.setAttribute('pointer-events','none');
    layer.setAttribute('aria-hidden','true');
    layer.style.pointerEvents='none';
    layer.style.display='none';

    const canvas = document.createElementNS(
        'http://www.w3.org/1999/xhtml','canvas'
    );

    canvas.width=450;
    canvas.height=325;
    canvas.style.width='900px';
    canvas.style.height='650px';
    canvas.style.display='block';
    canvas.style.pointerEvents='none';

    const ctx=canvas.getContext('2d',{alpha:true});

    if(!ctx)return false;

    layer.appendChild(canvas);
    map.insertBefore(layer,anchor);

    ciEnvironmentLayer=layer;
    ciEnvironmentCanvas=canvas;
    ciEnvironmentContext=ctx;

    return true;
}

function ciEnvironmentResetParticles(profile){
    ciEnvironmentStormNext=8;
    ciEnvironmentStormFlashes=[];
    ciEnvironmentParticles=Array.from(
        {length:profile.count},
        ()=>({
            x:ciEnvironmentRandom()*900,
            y:ciEnvironmentRandom()*650,
            size:1+ciEnvironmentRandom()*2.5,
            speed:.55+ciEnvironmentRandom()*.9,
            phase:ciEnvironmentRandom()*Math.PI*2
        })
    );

    ciEnvironmentTime=0;
    ciEnvironmentLast=0;
}

function ciEnvironmentSuspend(){
    ciEnvironmentLast=0;

    if(ciEnvironmentLayer && ciEnvironmentLayer.style.display!=='none'){
        ciEnvironmentLayer.style.display='none';
    }
}

function ciEnvironmentDispose(){
    ciEnvironmentSuspend();

    if(ciEnvironmentContext){
        ciEnvironmentContext.setTransform(1,0,0,1,0,0);
        ciEnvironmentContext.clearRect(0,0,450,325);
    }

    ciEnvironmentOA='';
    ciEnvironmentParticles=[];
    ciEnvironmentTime=0;
}

/* CI157 ENV005 // GRAPHICAL RESOURCE RELEASE */
function ciEnvironmentReleaseGraphics(){
    ciEnvironmentSuspend();

    if(ciEnvironmentLayer && ciEnvironmentLayer.parentNode){
        ciEnvironmentLayer.parentNode.removeChild(
            ciEnvironmentLayer
        );
    }

    ciEnvironmentLayer=null;
    ciEnvironmentCanvas=null;
    ciEnvironmentContext=null;
    ciEnvironmentOA='';
    ciEnvironmentParticles=[];
    ciEnvironmentLast=0;
    ciEnvironmentTime=0;
    ciEnvironmentStormNext=8;
    ciEnvironmentStormFlashes=[];
}
/* END CI157 ENV005 GRAPHICAL RESOURCE RELEASE */

/* CI157 ENV006 // COMPOSITE ATMOSPHERIC GRAPHICS */

const ciAtmosphericProfiles=Object.freeze({
    VERDANT:Object.freeze({
        clouds:4,fog:3,
        cloudColor:'151,171,175',
        fogColor:'195,214,205',
        cloudOpacity:.14,fogOpacity:.09,
        cloudSpeed:7,fogSpeed:12
    }),
    TEMPEST:Object.freeze({
        clouds:5,fog:4,
        cloudColor:'45,57,74',
        fogColor:'167,188,205',
        cloudOpacity:.25,fogOpacity:.12,
        cloudSpeed:17,fogSpeed:23
    }),
    ARCTIC:Object.freeze({
        clouds:4,fog:5,
        cloudColor:'173,190,211',
        fogColor:'220,235,245',
        cloudOpacity:.15,fogOpacity:.14,
        cloudSpeed:9,fogSpeed:16
    })
});

function ciAtmosphericDraw(ctx,oa,intensity,reduced,time){
    const profile=ciAtmosphericProfiles[oa];
    if(!profile||intensity<=0)return;

    const strength=Math.max(0,Math.min(1,intensity/1.35));
    const quality=reduced?.7:1;

    for(let layer=0;layer<2;layer++){
        const cloud=layer===0;
        const total=cloud?profile.clouds:profile.fog;
        const count=reduced?
            Math.max(1,Math.round(total*.4)):total;

        const color=cloud?
            profile.cloudColor:profile.fogColor;

        const opacity=(cloud?
            profile.cloudOpacity:profile.fogOpacity)*
            strength*quality;

        const speed=cloud?
            profile.cloudSpeed:profile.fogSpeed;

        for(let i=0;i<count;i++){
            const phase=i*2.399963+layer*1.73;
            const radius=cloud?
                210+(i%3)*38:145+(i%3)*28;

            const span=900+radius*2;

            const x=(
                i*span/count+
                time*speed*(.8+(i%3)*.15)+
                layer*173
            )%span-radius;

            const y=(
                i*650/count+
                layer*113+
                Math.sin(time*.12+phase)*38+
                650
            )%650;

            const gradient=ctx.createRadialGradient(
                x,y,0,x,y,radius
            );

            gradient.addColorStop(
                0,`rgba(${color},${opacity})`
            );

            gradient.addColorStop(
                .45,`rgba(${color},${opacity*.55})`
            );

            gradient.addColorStop(
                1,`rgba(${color},0)`
            );

            ctx.fillStyle=gradient;
            ctx.fillRect(
                x-radius,y-radius,radius*2,radius*2
            );
        }
    }
}

/* END CI157 ENV006 COMPOSITE ATMOSPHERIC GRAPHICS */

function ciEnvironmentTick(now){

    try{
        /* CI157 ENV005 // GRAPHICS MODE RESOLUTION */
        const graphicsMode=ciDisplayPreferences.environmentalGraphics;

        if(graphicsMode!==ciEnvironmentGraphicsMode){
            ciEnvironmentReleaseGraphics();
            ciEnvironmentGraphicsMode=graphicsMode;
        }

        if(graphicsMode==='OFF')return;
        if(ciEnvironmentDisabled)return;

        const reduced=graphicsMode==='REDUCED';
        /* END CI157 ENV005 GRAPHICS MODE RESOLUTION */

        if(!running ||
           window.CP_MENU ||
           window.CP_PAUSED ||
           document.hidden ||
           !/^(01|02|03|04|05|06)-0[1-5]$/.test(campaignMission||'')){
            ciEnvironmentSuspend();
            return;
        }

        const operation=ciEnvironmentCurrentOperation();
        const intensity=ciEnvironmentVisualIntensity(operation);

        if(!operation || intensity<=0){
            ciEnvironmentSuspend();
            return;
        }

        const profile=reduced
            ? ciEnvironmentReducedProfiles[activeOA]
            : ciEnvironmentProfiles[activeOA];

        if(!profile){
            ciEnvironmentSuspend();
            return;
        }

        if(ciEnvironmentMotionPreference()){
            ciEnvironmentSuspend();
            return;
        }

        if(ciEnvironmentLast &&
           now-ciEnvironmentLast<1000/(profile.fps||30))return;

        if(!ciEnvironmentCreate())return;

        if(ciEnvironmentOA!==activeOA){
            ciEnvironmentOA=activeOA;
            ciEnvironmentCanvas.style.backgroundColor=
                profile.kind==='sand'
                    ? (reduced
                        ? 'rgba(211,175,111,.0525)'
                        : 'rgba(211,175,111,.075)')
                    : 'transparent';

            ciEnvironmentResetParticles(profile);
        }

        const dt=ciEnvironmentLast
            ? Math.min(
                reduced ? .15 : (profile.fps ? .12 : .067),
                (now-ciEnvironmentLast)/1000
            )
            : (reduced ? 1/15 : 1/30);

        ciEnvironmentLast=now;
        ciEnvironmentTime+=dt;

        const ctx=ciEnvironmentContext;
        const kind=profile.kind;

        const opacity=Math.min(.95,profile.opacity*intensity)*
            (reduced ? .7 : 1);
        const speed=profile.speed*(.65+.35*intensity);

        if(kind==='sand'){
            const haze=`rgba(211,175,111,${(.075*intensity*(reduced?.7:1)).toFixed(4)})`;

            if(ciEnvironmentCanvas.style.backgroundColor!==haze){
                ciEnvironmentCanvas.style.backgroundColor=haze;
            }
        }

        if(ciEnvironmentLayer.style.display==='none'){
            ciEnvironmentLayer.style.display='';
        }

        ctx.setTransform(.5,0,0,.5,0,0);
        ctx.clearRect(0,0,900,650);

        /* Atmospheric layers beneath precipitation */
        ciAtmosphericDraw(
            ctx,activeOA,intensity,reduced,ciEnvironmentTime
        );

        if(kind==='mist'||kind==='fog'){
            for(const p of ciEnvironmentParticles){
                p.x+=speed*p.speed*dt;

                if(p.x>1200)p.x=-300;

                const y=p.y+Math.sin(
                    ciEnvironmentTime*.2+p.phase
                )*22;

                const radius=145+p.size*42;

                const gradient=ctx.createRadialGradient(
                    p.x,y,0,p.x,y,radius
                );

                gradient.addColorStop(
                    0,`rgba(195,214,220,${opacity})`
                );

                gradient.addColorStop(1,'rgba(195,214,220,0)');

                ctx.fillStyle=gradient;
                ctx.fillRect(
                    p.x-radius,y-radius,
                    radius*2,radius*2
                );
            }

            return;
        }

        if(kind==='rain'||kind==='storm'){
            ctx.strokeStyle=`rgba(170,204,230,${opacity})`;
            ctx.lineWidth=1.5;
            ctx.beginPath();

            for(const p of ciEnvironmentParticles){
                p.x-=speed*.28*p.speed*dt;
                p.y+=speed*p.speed*dt;

                if(p.y>680)p.y=-30;
                if(p.x< -30)p.x=930;

                const length=kind==='storm'
                    ? 16+p.size*4
                    : 9+p.size*3;

                ctx.moveTo(p.x,p.y);
                ctx.lineTo(p.x-length*.28,p.y+length);
            }

            ctx.stroke();

            if(kind==='storm' && !reduced){
                const phase=ciEnvironmentTime-ciEnvironmentStormNext;

                if(phase>=0 && !ciEnvironmentStormFlashes.length){
                    const peak=.10+ciEnvironmentRandom()*.04;

                    ciEnvironmentStormFlashes.push({
                        at:0,
                        peak:peak,
                        decay:.30+ciEnvironmentRandom()*.18
                    });

                    if(ciEnvironmentRandom()<.65){
                        ciEnvironmentStormFlashes.push({
                            at:1.2+ciEnvironmentRandom()*.65,
                            peak:peak*(.45+ciEnvironmentRandom()*.25),
                            decay:.25+ciEnvironmentRandom()*.18
                        });
                    }
                }

                if(phase>=2.6){
                    ciEnvironmentStormFlashes=[];
                    ciEnvironmentStormNext=ciEnvironmentTime+
                        8+ciEnvironmentRandom()*10;
                }else if(phase>=0){
                    let alpha=0;

                    for(const flash of ciEnvironmentStormFlashes){
                        const age=phase-flash.at;

                        if(age>=0 && age<flash.decay){
                            const envelope=Math.pow(
                                1-age/flash.decay,2
                            );

                            alpha=Math.max(
                                alpha,flash.peak*envelope
                            );
                        }
                    }

                    if(alpha>0){
                        ctx.fillStyle=`rgba(205,224,248,${Math.min(.14,alpha*intensity)})`;
                        ctx.fillRect(0,0,900,650);
                    }
                }
            }

            return;
        }

        if(kind==='sand'){

            ctx.strokeStyle=`rgba(248,222,173,${opacity})`;
            ctx.lineWidth=1.5;
            ctx.beginPath();

            for(const p of ciEnvironmentParticles){
                p.x+=speed*p.speed*dt;
                p.y+=Math.sin(
                    ciEnvironmentTime+p.phase
                )*8*dt;

                if(p.x>920)p.x=-20;
                if(p.y>660)p.y=0;
                if(p.y< -10)p.y=650;

                ctx.moveTo(p.x,p.y);
                ctx.lineTo(p.x+p.size*7,p.y+1.5);
            }

            ctx.stroke();
            return;
        }

        if(kind==='snow'){
            ctx.fillStyle=`rgba(235,245,255,${opacity})`;
            ctx.beginPath();

            for(const p of ciEnvironmentParticles){
                p.x+=Math.sin(
                    ciEnvironmentTime*.65+p.phase
                )*16*dt;

                p.y+=speed*p.speed*dt;

                if(p.y>660)p.y=-10;
                if(p.x>910)p.x=-10;
                if(p.x< -10)p.x=910;

                const radius=p.size*.85;

                ctx.moveTo(p.x+radius,p.y);
                ctx.arc(p.x,p.y,radius,0,Math.PI*2);
            }

            ctx.fill();
        }
    }catch(error){
        ciEnvironmentDisabled=true;
        ciEnvironmentSuspend();
        console.warn('CI environmental rendering disabled:',error);
    }
}

/* END CI ENVIRONMENTAL ENGINE */

function ciGameplayEligible(){
    return ciGameplayArmed &&
        !window.CP_MENU &&
        !window.CP_PAUSED &&
        !document.hidden &&
        !ciGameplayPageHidden;
}

function ciGameplaySuspend(){ciEnvironmentAudioSuspend();ciEnvironmentSuspendOperationClock();ciEnvironmentSuspend();ciDeploymentSuspend();ciEwoSuspend();
    ciFpsClear();
    ciContextHintClear();
    ciControllerPauseStop();
    ciControllerFlightArmed = false;
    window.CIController?.reset();
    ciControllerCursorHide();
    ciControllerClearIntelFocus();
    ciGameplayFrameEpoch++;
    if(ciGameplayFrame!==null){
        cancelAnimationFrame(ciGameplayFrame);
        ciGameplayFrame=null;
    }
}

function ciGameplayDisarm(){ciEnvironmentAudioDispose();ciEnvironmentDispose();ciDeploymentDispose();ciEwoDispose();
    ciGameplayArmed=false;
    ciGameplayHasRun=false;
    ciGameplaySuspend();
}

function ciGameplaySchedule(){
    if(window.CP_MENU){
        ciGameplayDisarm();
        return;
    }
    if(!ciGameplayEligible())return;
    if(ciGameplayHasRun&&!running){
        ciGameplayDisarm();
        return;
    }
    if(ciGameplayFrame!==null)return;

    const epoch=ciGameplayFrameEpoch;

    ciGameplayFrame=requestAnimationFrame(now=>{
        if(epoch!==ciGameplayFrameEpoch)return;
        ciGameplayFrame=null;

        if(window.CP_MENU){
            ciGameplayDisarm();
            return;
        }
        if(!ciGameplayEligible())return;

        if(ciGameplayHasRun&&!running){
            ciGameplayDisarm();
            return;
        }

        ciDeploymentTick(now);if(running)ciGameplayHasRun=true;ciEwoTick(now);ciEnvironmentAdvanceOperation(now);ciEnvironmentAudioTick(now);ciThunderMusicTick(now);ciEnvironmentTick(now);
        loop(now);
    });
}

function ciGameplayWake(){
    if (window.CP_PAUSED) {
        ciControllerPauseSchedule();
        return;
    }
    if(!ciGameplayEligible())return;
    if(ciGameplayFrame!==null)return;

    const now=performance.now();
    last=now;
    C.lastRaf=now;
    C.fpsAt=now;
    C.fpsFrames=0;

    ciCommendationResetArcadeClock();
    ciGameplaySchedule();
}

function ciGameplayDeploy(){
    ciGameplayDisarm();
    ciGameplayArmed=true;
    ciGameplayWake();
}

function ciGameplayInstallLifecycle(){
    document.addEventListener('visibilitychange',()=>{
        if(document.hidden){
            ciGameplaySuspend();
        }else{
            ciGameplayWake();
        }
    });

    window.addEventListener('pagehide',()=>{
        ciGameplayPageHidden=true;
        ciGameplaySuspend();
    });

    window.addEventListener('pageshow',()=>{
        ciGameplayPageHidden=false;
        ciGameplayWake();
    });
}
/* END CI GAMEPLAY SCHEDULER */
/* CI157 ARC001 // STANDARD ARCADE CONTACT LIFECYCLE */
function ci157ArcadeContactLifecycle(dt){
    const polaris=cpPolarisId();
    if((campaignMission!=='ARCADE'&&!polaris) ||
       !running ||
       campaignFinished ||
       window.CP_PAUSED ||
       window.CP_MENU ||
       document.hidden ||
       !Number.isFinite(dt) ||
       dt<=0)return;

    const activeMs=Math.min(dt,.05)*1000;
    const lifetimeMs=120000;
    let polarisPopulation=polaris
        ? T.filter(t=>t&&!t.done&&!t.dead).length
        : 0;

    for(const t of T){
        if(!t || t.done || t.dead)continue;

        // Age advances only through active gameplay.
        t.ci157ActiveAgeMs=Math.min(
            lifetimeMs,
            (t.ci157ActiveAgeMs||0)+activeMs
        );

        if(t.ci157ActiveAgeMs<lifetimeMs)continue;

        // Preserve hostile and cyber-related contacts.
        if(t.truth!=='FRIENDLY' &&
           t.truth!=='NEUTRAL')continue;

        if(t.cyberTrap ||
           t.type==='CYBER' ||
           t.hostileCollect)continue;

        // Never interrupt manual or automatic collection.
        if(t===sel ||
           t===col ||
           t.collecting ||
           t.naiSince ||
           t.priorityNAISince)continue;

        if(polaris){
            // Preserve contacts that may contribute
            // to campaign evidence or relay objectives.
            if(polarisPopulation<parms().cap ||
               t.type!=='UNKNOWN' ||
               t.intel?.observations>0 ||
               polarisEvidence.has(t.id) ||
               polarisRepeatTracks.has(t.id)){
                continue;
            }
            polarisPopulation--;
        }

        // Natural departure is not a player disposition.
        t.done=true;
        t.ci157Departed=true;
        if(polaris){
            rec('POLARIS_CONTACT_DEPARTURE',
                t.id+' // UNASSESSED ROUTINE TRAFFIC');
        }

        // Follow the existing resolved-contact rendering
        // lifecycle without granting disposition credit.
        if(t.el)t.el.setAttribute('visibility','hidden');
        if(t.lkp?.g)t.lkp.g.setAttribute('visibility','hidden');
        ensureRing(t);
    }
}
/* END CI157 ARC001 */

function loop(now){ciCommendationArcadeTick(now);if(window.CP_PAUSED||window.CP_MENU){ciGameplayPromptClear();ciControllerCursorHide();ciControllerFlightArmed=false;window.CIController?.reset();last=now;return;}C.raf++;let gap=now-C.lastRaf;C.lastRaf=now;if(gap>C.maxGap)C.maxGap=gap;C.fpsFrames++;if(now-C.fpsAt>=1000){C.fps=Math.round(C.fpsFrames*1000/(now-C.fpsAt));C.fpsFrames=0;C.fpsAt=now}ciFpsGameplayTick(now);let dt=Math.min(.05,(now-last)/1000);last=now;if(running){cpPolarisWindowTick(now);let elapsed=(now-start)/1000,left=Math.max(0,180-elapsed),np=elapsed<60?1:elapsed<120?2:3;if(campaignMission==='RETRO'){let s=Math.floor(elapsed);ciRenderText($('#clock'),String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'));ciRenderText($('#phase'),headerMissionTitle());if(compromise()>=99.9){running=false;stopCollect();A.dest=null;A.mode='IDLE';$('#endTitle').textContent='OE LOST // SURVIVED '+$('#clock').textContent;$('#fs').textContent=Math.max(0,Math.round(score));$('#fr').textContent=resolved;$('#fi').textContent=ints;$('#fc').textContent=Math.round(compromise())+'%';$('#end').classList.add('show');

/* .155 Retro AAR Adapter */
if(campaignMission==='RETRO'){
    let retroHost=null;
    const popup=$('#end');
    const title=$('#endTitle');
    const originalTitle=title.textContent;

    try{
        const legacy=popup.querySelector('.summary');

        if(!legacy){
            throw new Error('Legacy summary missing');
        }

        retroHost=popup.querySelector('#ciRetroAAR');

        if(!retroHost){
            retroHost=document.createElement('div');
            retroHost.id='ciRetroAAR';
            retroHost.setAttribute('data-ci-menu-scroll','');
            legacy.parentNode.insertBefore(retroHost,legacy);
        }

        const rendered=ciAARRender(retroHost,{
            state:'failure',
            status:'SESSION COMPLETE',
            mission:'RETRO ARCADE',
            metrics:[
                ciAARMetric(
                    'FINAL SCORE',
                    Math.max(0,Math.round(score)).toLocaleString('en-US'),
                    'gold'
                ),
                ciAARMetric(
                    'SURVIVAL TIME',
                    $('#clock').textContent,
                    'neutral'
                ),
                ciAARMetric(
                    'OE COMPROMISE',
                    $('#fc').textContent,
                    'failure'
                )
            ],
            details:[
                {label:'Contacts resolved',value:resolved},
                {label:'Threats intercepted',value:ints}
            ]
        });

        if(!rendered){
            throw new Error('Retro AAR renderer returned false');
        }

        title.textContent='OE LOST';
        popup.classList.add('ci-retro-aar-active');
        retroHost.scrollTop=0;

    }catch(error){
        popup.classList.remove('ci-retro-aar-active');
        title.textContent=originalTitle;
        if(retroHost)retroHost.remove();
        console.warn('Retro AAR fallback:',error);
    }
}
/* END .155 Retro AAR Adapter */
}}else if(campaignMission==='ARCADE'){arcadeThreatLevel=1+Math.floor(elapsed/75);if(arcadeThreatLevel!==phase){phase=arcadeThreatLevel;let nm='THREAT LEVEL '+arcadeThreatLevel;ciRenderText($('#phase'),headerMissionTitle());ciThreatEscalationNotice(nm);sound('level');log(nm)}let s=Math.floor(elapsed);ciRenderText($('#clock'),String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'))}else if(/^05-0[1-5]$/.test(campaignMission||'')||cpPolarisId()){let seconds=Math.floor(elapsed);ciRenderText($('#clock'),String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0'));ciRenderText($('#phase'),headerMissionTitle())}else if(/^04-0[1-5]$/.test(campaignMission||'')){ciRenderText($('#phase'),headerMissionTitle());let missionSeconds=Math.floor(elapsed);ciRenderText($('#clock'),String(Math.floor(missionSeconds/60)).padStart(2,'0')+':'+String(missionSeconds%60).padStart(2,'0'))}else if(/^03-0[1-5]$/.test(campaignMission||'')){ciRenderText($('#phase'),headerMissionTitle())}else{if(np!==phase){phase=np;let nm=phase===2?'PHASE II // CONTEST':'PHASE III // DOMINATE';ciRenderText($('#phase'),headerMissionTitle());log(nm)}let s=Math.ceil(left);ciRenderText($('#clock'),String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'))}if(campaignMission!=='ARCADE'&&
    campaignMission!=='RETRO'&&
    campaignMission!=='TUTORIAL'&&
    !/^05-0[1-5]$/.test(campaignMission||'')&&
    !/^0[34]-/.test(campaignMission||'')&&
    !cpPolarisId()&&left<=0)finish();else{ci157ArcadeContactLifecycle(dt);let p=parms();if(campaignMission!=='TUTORIAL'&&!/^05-0[1-5]$/.test(campaignMission||'')&&!/^0[34]-/.test(campaignMission||'')&&(now-lastSpawn)/1000>=p.gap&&T.filter(t=>!t.done).length<p.cap){spawn();lastSpawn=now}T.forEach(t=>{if(t.done||t.stationary||t.maritime)return;t.x+=t.vx*dt;t.y+=t.vy*dt;if(t.x<35||t.x>865)t.vx*=-1;if(t.y<35||t.y>615)t.vy*=-1});naiTick(now);enemy(dt);cpContestedTick(dt);cpIntelDropTick();cpCyberTick();reconstitutionTick(now);cpTrackStallGuard();ciControllerFlightTick(now,dt);ciGameplayPromptRefresh(now);ciContextHintRefresh(now);if(!running||window.CP_MENU||window.CP_PAUSED)return;const postureTarget=(A.mode==='LOITER'||A.mode==='LOITER_ENTRY'||A.mode==='LOITER_APPROACH')?.75:1;A.sensorPosture+=(postureTarget-A.sensorPosture)*Math.min(1,dt/.65);if(A.mode==='LOITER_EXIT'&&valid(A.dest)){const desired=H(A.dest.x-A.x,A.dest.y-A.y),delta=cpHeadingDelta(A.heading,desired),maxTurn=(A.exitTurnCommitted?95:110)*dt;let remaining=Math.abs(delta);if(A.exitTurnCommitted){const dir=A.exitTurnDir||1;remaining=dir>0?(desired-A.heading+360)%360:(A.heading-desired+360)%360;const turn=Math.min(maxTurn,remaining);A.heading=(A.heading+dir*turn+360)%360}else A.heading=(A.heading+Math.max(-maxTurn,Math.min(maxTurn,delta))+360)%360;const rad=A.heading*Math.PI/180,step=cpEffectiveISRSpeed()*dt;A.x+=Math.sin(rad)*step;A.y-=Math.cos(rad)*step;A.lastMove=now;stallLogged=false;const exitAge=now-(A.exitStarted||now),aligned=A.exitTurnCommitted?remaining<7:Math.abs(delta)<7;if(exitAge>=220&&aligned){const committed=A.exitTurnCommitted;A.loiterCenter=null;A.exitTurnCommitted=false;A.exitTurnDir=0;A.mode='ENROUTE';ciRadioEvent('isrOrbitExit');rec('LOITER_EXIT_COMPLETE',`heading=${A.heading.toFixed(1)} delta=${delta.toFixed(1)} age=${Math.round(exitAge)}${committed?' committed-turn':''}`)}else if(now>=A.exitUntil&&exitAge%1000<60){rec('LOITER_EXIT_HOLD',`heading=${A.heading.toFixed(1)} target=${desired.toFixed(1)} remaining=${remaining.toFixed(1)}`)}}else if(A.mode==='ENROUTE'&&valid(A.dest)){const rx=57,ry=32,approach=108;let dx=A.dest.x-A.x,dy=A.dest.y-A.y,d=Math.hypot(dx,dy);if(d<=approach){A.loiterCenter={x:A.dest.x,y:A.dest.y};let th=Math.atan2((A.y-A.dest.y)/ry,(A.x-A.dest.x)/rx);if(!Number.isFinite(th))th=0;const tangentHeading=dir=>H(-rx*Math.sin(th)*dir,ry*Math.cos(th)*dir),cw=tangentHeading(1),ccw=tangentHeading(-1);A.loiterDir=Math.abs(cpHeadingDelta(A.heading,cw))<=Math.abs(cpHeadingDelta(A.heading,ccw))?1:-1;A.approachAngle=th;A.mode='LOITER_APPROACH';ciRadioEvent('isrOrbitEntry');A.lastMove=now;stallLogged=false;rec('LOITER_APPROACH',`distance=${d.toFixed(2)} dir=${A.loiterDir>0?'CW':'CCW'} heading=${A.heading.toFixed(1)}`)}else{A.heading=H(dx,dy);let q=Math.min(cpEffectiveISRSpeed()*dt,Math.max(.08,d-approach)),ox=A.x,oy=A.y;A.x+=dx/d*q;A.y+=dy/d*q;if(Math.hypot(A.x-ox,A.y-oy)>.0001){A.lastMove=now;stallLogged=false}}}else if(A.mode==='LOITER_APPROACH'&&valid(A.loiterCenter)){const rx=57,ry=32,base=cpEffectiveISRSpeed(),loiterSpeed=base*.70,tx=A.loiterCenter.x+Math.cos(A.approachAngle)*rx,ty=A.loiterCenter.y+Math.sin(A.approachAngle)*ry,dx=tx-A.x,dy=ty-A.y,d=Math.hypot(dx,dy),desired=d>2?H(dx,dy):H(-rx*Math.sin(A.approachAngle)*A.loiterDir,ry*Math.cos(A.approachAngle)*A.loiterDir),delta=cpHeadingDelta(A.heading,desired),maxTurn=105*dt;A.heading+=Math.max(-maxTurn,Math.min(maxTurn,delta));const centerD=Math.hypot(A.x-A.loiterCenter.x,A.y-A.loiterCenter.y),blend=Math.max(0,Math.min(1,(centerD-59)/(108-59))),speed=loiterSpeed+(base-loiterSpeed)*blend,rad=A.heading*Math.PI/180,step=Math.min(speed*dt,Math.max(.35,d));A.x+=Math.sin(rad)*step;A.y-=Math.cos(rad)*step;A.lastMove=now;stallLogged=false;if(d<=3.5&&Math.abs(cpHeadingDelta(A.heading,H(-rx*Math.sin(A.approachAngle)*A.loiterDir,ry*Math.cos(A.approachAngle)*A.loiterDir)))<24){A.loiterAngle=A.approachAngle;A.dest=null;A.mode='LOITER';ciRadioEvent('arrival');rec('LOITER_CAPTURE',`dir=${A.loiterDir>0?'CW':'CCW'} merge=${d.toFixed(2)}`)}}else if(A.mode==='LOITER_ENTRY'&&valid(A.loiterCenter)){const rx=57,ry=32;A.loiterAngle=Math.atan2((A.y-A.loiterCenter.y)/ry,(A.x-A.loiterCenter.x)/rx);if(!Number.isFinite(A.loiterAngle))A.loiterAngle=0;A.dest=null;A.mode='LOITER';A.lastMove=now;stallLogged=false}else if(A.mode==='LOITER'&&valid(A.loiterCenter)){const rx=57,ry=32,loiterSpeed=cpEffectiveISRSpeed()*.70,omega=loiterSpeed/Math.max(1,(rx+ry)*.5);A.loiterAngle=(A.loiterAngle+(A.loiterDir||1)*omega*dt)%(Math.PI*2);const nx=A.loiterCenter.x+Math.cos(A.loiterAngle)*rx,ny=A.loiterCenter.y+Math.sin(A.loiterAngle)*ry,dx=nx-A.x,dy=ny-A.y;if(Math.hypot(dx,dy)>.01)A.heading=H(dx,dy);A.x=nx;A.y=ny;A.lastMove=now;stallLogged=false}}}if(running){mirageTick(dt);verdantSmartTick(dt);verdantTrafficTick(dt);cpTempestVesselTick(dt);cpTempestMissionTick(dt,now);cpPriorityNAITick(now);vantageAffinityTick(now);updateTrackMemory(now);networkTick(now);}if(/^02-/.test(campaignMission||''))cpCheckCampaign02();geometry();ui();diagnostic(now);ciGameplaySchedule()}function supplyTargetFromPoint(p){if(!supplyRepairMode||supplyPackages<1||!valid(p))return false;const candidates=B.filter(b=>b.degraded&&!b.reconstituting).map(b=>({b,d:Math.hypot(b.x-p.x,b.y-p.y)})).sort((a,b)=>a.d-b.d);if(!candidates.length)return false;const hit=candidates[0];if(hit.d>62){cpNotice('SUPPLY TARGETING','SELECT A HIGHLIGHTED DEGRADED SITE','intel');return false;}reconstituteSite(hit.b);return true}
$('#map').addEventListener('pointerdown',e=>{if(!running||!supplyRepairMode)return;const p=point(e);if(supplyTargetFromPoint(p)){e.preventDefault();e.stopImmediatePropagation();}},true);
function cpTrackUnderISRPointer(e){if(!running)return null;const p=point(e);return T.filter(t=>!t.done&&t.el?.getAttribute('visibility')!=='hidden').map(t=>({t,d:Math.hypot(t.x-p.x,t.y-p.y)})).filter(o=>o.d<=34).sort((a,b)=>a.d-b.d)[0]?.t||null}
$('#asset').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!running)return;const t=cpTrackUnderISRPointer(e);if(t){C.track++;rec('TRACK_THROUGH_ISR',`${t.id} mode=${A.mode}`);sel=t;ui(true);return}acquire()});$('#map').addEventListener('pointerdown',e=>{e.preventDefault();if(verdantTrafficSel){verdantTrafficSel=null;updateSpotReport(null,false)}if(mirageSiteSel||mirageTrafficSel){mirageSiteSel=null;mirageTrafficSel=null;updateSpotReport(null,false)}C.map++;rec('MAP_POINTER',`mode=${A.mode}`);if(!running)return;if(passiveDeployMode){passivePlace(point(e));return}if(ewoTargetMode){ewoFire(point(e));return}if(!A.controlSelected)return;order(point(e));ui(true)});function actionPointer(el,fn){el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn();requestAnimationFrame(()=>el.blur())});el.addEventListener('click',e=>e.preventDefault())}actionPointer($('#collect'),collect);actionPointer($('#isrTask'),()=>{if(A.controlSelected){A.controlSelected=false;ui(true)}else acquire()});actionPointer($('#clear'),()=>decide('CLEAR'));actionPointer($('#intercept'),()=>decide('INTERCEPT'));actionPointer($('#tempestPriority'),cpTempestPrioritize);actionPointer($('#assessRoutine'),()=>mirageSelectJudgment('ROUTINE'));actionPointer($('#assessElevated'),()=>mirageSelectJudgment('ELEVATED'));actionPointer($('#assessWarning'),()=>mirageSelectJudgment('WARNING'));actionPointer($('#mirageSubmitJudgment'),mirageConfirmAssessment);actionPointer($('#mirageReturnToMap'),mirageCloseAssessment);actionPointer($('#mirageReopenAssessment'),mirageShowAssessment);actionPointer($('#passiveDeploy'),passiveToggleDeploy);actionPointer($('#ewoSweep'),ewoSweep);actionPointer($('#supplyUse'),supplyActivate);/* CI158 NARRATIVE LIFECYCLE BRIDGE
 * Inactive until explicit runtime initialization.
 */
var ciNarrativeCampaignAdapter=null;
var ciNarrativeRuntimeAdapter=null;
var ciNarrativeDeploymentPending=false;
/* CI158 NARRATIVE RUNTIME INITIALIZATION */

function ciNarrativeAuthority(mission,event){
    const developer=Boolean(devAccessActive());
    const simulated=Boolean(devProgressionSimulationActive());
    const bypass=Boolean(devProgressionBypassActive());
    let authorized=false;
    if(!developer && !simulated && !bypass){
        if(event==="reconciliation"){
            authorized=true;
        }else if(mission==="07-01"){
            const context=ciEclipseMissionContext;
            authorized=Boolean(
                context &&
                context.mode==="CAMPAIGN" &&
                context.missionId==="07-01" &&
                context.persistenceAllowed===true
            );
        }else if(ciNarrativeTerrestrialMission(mission)){
            authorized=Boolean(
                campaignMission===mission &&
                campaignMissionUnlocked(mission)
            );
        }
    }
    return {mode:"campaign",authorized,simulated,developer,bypass};
}

/* CI158 MAIN MENU ARCHIVE NOTIFICATION */
function ciNarrativeRefreshArchiveNotice(progress){
    const button=document.getElementById("ciNarrativeArchiveBtn");
    if(!button || !progress)return false;

    const unread=progress.unreadSnapshot();
    const pending=unread.reports.length>0 || unread.comics.length>0;

    let badge=document.getElementById("ciNarrativeArchiveNew");

    if(!badge){
        badge=document.createElement("span");
        badge.id="ciNarrativeArchiveNew";
        badge.className="ci-archive-new-badge ci-archive-menu-new";
        badge.textContent="NEW";
        badge.setAttribute("aria-hidden","true");
        button.appendChild(badge);
    }

    badge.hidden=!pending;
    button.classList.toggle("ci-archive-has-new",pending);

    if(pending){
        button.setAttribute("aria-label","INTELLIGENCE ARCHIVE // NEW");
    }else{
        button.removeAttribute("aria-label");
    }

    return pending;
}
/* END CI158 MAIN MENU ARCHIVE NOTIFICATION */

/* CI158 DEVELOPER ARCHIVE NOTIFICATION RESET */
function ciNarrativeInstallNotificationReset(){
    const panel=document.getElementById("devProgressionSimulator");

    if(!panel)return false;

    if(document.getElementById("ciDevResetArchiveNotifications")){
        return true;
    }

    const group=document.createElement("div");
    group.className="dev-access-copy";

    const title=document.createElement("b");
    title.textContent="ARCHIVE NOTIFICATIONS";

    const description=document.createElement("span");
    description.textContent=
        "Restore NEW indicators for earned intelligence and story content. Campaign progress is preserved.";

    const button=document.createElement("button");
    button.id="ciDevResetArchiveNotifications";
    button.type="button";
    button.className="menu-primary";
    button.textContent="RESET ARCHIVE NOTIFICATIONS";

    const status=document.createElement("span");
    status.id="ciDevResetArchiveNotificationsStatus";
    status.setAttribute("role","status");
    status.setAttribute("aria-live","polite");

    button.addEventListener("click",()=>{
        if(!devAccessActive()){
            status.textContent="DEVELOPER MODE REQUIRED";
            return;
        }

        if(!ciNarrativeRuntimeAdapter){
            status.textContent="ARCHIVE UNAVAILABLE";
            return;
        }

        const accepted=
            ciNarrativeRuntimeAdapter.resetNotifications();

        if(!accepted){
            status.textContent="NOTIFICATION RESET FAILED";
            return;
        }

        const state=
            ciNarrativeRuntimeAdapter.snapshot().progress;

        status.textContent=
            "RESET COMPLETE // "+
            state.unreadReports.length+" INTELLIGENCE // "+
            state.unreadComics.length+" STORY";
    });

    group.appendChild(title);
    group.appendChild(description);
    group.appendChild(button);
    group.appendChild(status);
    panel.appendChild(group);

    return true;
}
/* END CI158 DEVELOPER ARCHIVE NOTIFICATION RESET */

function ciNarrativeInitialize(){
    if(ciNarrativeRuntimeAdapter && ciNarrativeCampaignAdapter){
        return true;
    }
    try{
        const data=window.CI_NARRATIVE_DATA;
        const progress=window.CI_NARRATIVE_PROGRESS.createProgress({
            data,storage:localStorage
        });
        const reader=window.CI_NARRATIVE_READER.createReader({
            data,document
        });
        const reports=window.CI_NARRATIVE_REPORTS.createReports({
            data,progress
        });
        const comms=window.CI_NARRATIVE_COMMS.createComms({
            data,progress,document,
            schedule:(fn,ms)=>setTimeout(fn,ms),
            cancel:id=>clearTimeout(id)
        });
        const archive=window.CI_NARRATIVE_ARCHIVE.createArchive({
            data,progress,reports,document,
            replayComic:(id,onClose,navigation)=>reader.open(id,{
                replay:true,onClose,
                sequence:navigation?.sequence,
                canVisit:navigation?.canVisit,
                onVisit:navigation?.onVisit
            })
        });
        const runtime=window.CI_NARRATIVE_RUNTIME.createRuntime({
            data,progress,reader,reports,comms,archive
        });
        const campaign=window.CI_NARRATIVE_CAMPAIGN.createCampaign({
            runtime,storage:localStorage,
            authority:ciNarrativeAuthority
        });
        ciNarrativeRuntimeAdapter=runtime;
        ciNarrativeCampaignAdapter=campaign;

        progress.subscribeUnread(()=>{
            ciNarrativeRefreshArchiveNotice(progress);
        });

        ciNarrativeInstallNotificationReset();
        ciNarrativeReconcile();
        ciNarrativeRefreshArchiveNotice(progress);
        return true;
    }catch(error){
        ciNarrativeRuntimeAdapter=null;
        ciNarrativeCampaignAdapter=null;
        console.error("Narrative runtime initialization",error);
        return false;
    }
}

function ciNarrativeReconcile(){
    if(!ciNarrativeCampaignAdapter)return null;
    try{
        const authority=ciNarrativeAuthority("01-01","reconciliation");
        if(!authority.authorized)return null;
        const result=ciNarrativeCampaignAdapter.reconcile();
        if(!result || result.accepted!==true){
            console.error("Narrative reconciliation",result?.reason || "unexpected-result");
        }
        return result;
    }catch(error){
        console.error("Narrative reconciliation",error);
        return null;
    }
}

/* END CI158 NARRATIVE RUNTIME INITIALIZATION */


function ciNarrativeTerrestrialMission(id){
    return /^0[1-6]-0[1-5]$/.test(String(id||''));
}

function ciNarrativeEndOperation(){
    ciNarrativeDeploymentPending=false;

    if(ciNarrativeCampaignAdapter){
        try{
            ciNarrativeCampaignAdapter.end();
        }catch(error){
            console.error('Narrative operation cleanup',error);
        }
    }
}

function ciNarrativeObserveWrite(key,value){
    if(!ciNarrativeCampaignAdapter)return;

    try{
        ciNarrativeCampaignAdapter.observeWrite(key,value);
    }catch(error){
        console.error('Narrative persistence observation',error);
    }
}

function ciNarrativeGameplayStarted(mission){
    if(!ciNarrativeCampaignAdapter)return;

    try{
        ciNarrativeCampaignAdapter.started(mission);
    }catch(error){
        console.error('Narrative gameplay commencement',error);
    }
}

function ciNarrativeTerrestrialOutcome(victory){
    if(!ciNarrativeCampaignAdapter ||
       !ciNarrativeTerrestrialMission(campaignMission))return;

    try{
        if(victory===true){
            ciNarrativeCampaignAdapter.complete(
                campaignMission,'VICTORY',()=>{}
            );
        }else{
            ciNarrativeEndOperation();
        }
    }catch(error){
        console.error('Narrative campaign outcome',error);
    }
}

function deploy(){
    if(!ciNarrativeCampaignAdapter ||
       !ciNarrativeTerrestrialMission(campaignMission)){
        ciNarrativeEndOperation();
        return ciNarrativeOriginalDeploy();
    }

    if(ciNarrativeDeploymentPending ||
       ciNarrativeRuntimeAdapter?.busy())return;

    const mission=campaignMission;
    const generation=ciRuntimeGeneration;

    ciNarrativeDeploymentPending=true;

    let continued=false;

    const proceed=()=>{
        if(continued)return;
        continued=true;
        ciNarrativeDeploymentPending=false;

        if(campaignMission!==mission ||
           ciRuntimeGeneration!==generation)return;

        ciNarrativeOriginalDeploy();
    };

    try{
        ciNarrativeCampaignAdapter.deploy(mission,proceed);
    }catch(error){
        console.error('Narrative deployment',error);
        ciNarrativeEndOperation();
        proceed();
    }
}
/* END CI158 NARRATIVE LIFECYCLE BRIDGE */
function ciNarrativeOriginalDeploy(){ciMissionAssistReset();$('#operationalReferenceMenu')?.classList.add('hidden');ciControllerManualEnabled=true;ciControllerClearIntelFocus();ciControllerPauseStop();ciControllerCursorHide();ciControllerFlightArmed=false;window.CIController?.reset();window.CP_MENU=false;window.CP_PAUSED=false;ciGameplayDeploy();ciRuntimeInvalidate();ciEnvironmentBeginOperation();ciRadioResetOperation();ciRadioThreatReset();ciCommendationBeginOperation();cpRenderStrategicPriorityNAI();stopCollect();passiveReset();cpCyberReset();Object.assign(C,{raf:0,isr:0,map:0,track:0,orders:0,errors:0,lastRaf:performance.now(),maxGap:0,fps:0,fpsFrames:0,fpsAt:performance.now()});dbg=[];rec('DEPLOY','diagnostic session started');T.forEach(t=>{t.el?.remove();t.ring?.remove();t.lkp?.g?.remove()});T=[];sel=null;next=1;score=0;integrity=100;decisionCorrect=0;decisionTotal=0;resolved=0;ints=0;phase=1;campaignStationarySpawned=0;stallLogged=false;Object.assign(A,{x:145,y:510,dest:null,mode:'IDLE',heading:0,lastMove:performance.now(),loiterCenter:null,loiterAngle:0,loiterDir:1,approachAngle:0,exitUntil:0,exitStarted:0,exitTurnDir:0,exitTurnCommitted:false,sensorPosture:1,controlSelected:false});if(/^04-0[1-5]$/.test(campaignMission||'')){verdantSmartActive=false;Object.assign(A,{x:450,y:610,dest:null,mode:'IDLE',heading:0,lastMove:performance.now()});mirageReset();updateSpotReport(null,false);}else if(/^03-0[1-5]$/.test(campaignMission||'')){const vc=VERDANT_DEPLOY[campaignMission];verdantSmartActive=true;verdantTrafficSel=null;Object.assign(A,{x:vc.isr.x,y:vc.isr.y,dest:null,mode:'IDLE',heading:0,lastMove:performance.now()});verdantMissionReset();verdantResetSmartRoutes();verdantTrafficReset();updateSpotReport(null,false);}else if(campaignMission==='TUTORIAL'){Object.assign(A,{x:450,y:560,dest:null,mode:'IDLE',heading:0,lastMove:performance.now()});verdantSmartActive=false;}else{verdantSmartActive=false;}cpTempestVesselInit();$('#phase').textContent=headerMissionTitle();if(/^03-0[1-5]$/.test(campaignMission||''))verdantMissionProgress();$('#log').textContent='';$('#enemyRings').textContent='';let lk=$('#lastKnownPositions');if(lk)lk.textContent='';let df=$('#decisionFeedback');if(df)df.textContent='';$('#end').classList.remove('show');initBlue();running=false;$('#clock').textContent=(campaignMission==='ARCADE'||campaignMission==='RETRO')?'00:00':campaignMission==='TUTORIAL'?'TRAIN':/^03-0[1-5]$/.test(campaignMission||'')?'':'03:00';if(/^03-0[1-5]$/.test(campaignMission||''))verdantUpdateHud();let n=campaignMission==='TUTORIAL'?1:5;ciRadioMissionStandby();banner(campaignMission==='TUTORIAL'?'TRAINING ENVIRONMENT':String(n),700);const deploymentGeneration=ciRuntimeGeneration,deploymentMission=campaignMission;function countdownStep(){if(!ciRuntimeCurrent(deploymentGeneration,deploymentMission))return;n--;if(n>0){banner(String(n),700);ciDeploymentSchedule(countdownStep,850)}else{banner(campaignMission==='TUTORIAL'?'TRAINING // SYSTEMS ONLINE':campaignMission==='RETRO'?'SURVIVE':'PREPARE THE OPERATIONAL ENVIRONMENT',1600);if(campaignMission==='TUTORIAL'){ciRadioEvent('training')}else if(campaignMission!=='RETRO'){ciRadioEvent('prepare')}ciDeploymentSchedule(()=>{if(!ciRuntimeCurrent(deploymentGeneration,deploymentMission))return;running=true;ciNarrativeGameplayStarted(campaignMission);A.mode='ON_STATION';ciRadioHangarDeployment();start=performance.now();lastSpawn=start;A.lastMove=start;if(campaignMission!=='TUTORIAL'){ciRadioEvent('commence')}if(campaignMission!=='RETRO')ciRadioEvent('isrOperational');if(campaignMission==='01-02'){spawn(false);spawn(true);spawn(true)}else if(/^06-0[1-5]$/.test(campaignMission||'')){spawn();spawn();spawn()}
else if(campaignMission==='01-03'||campaignMission==='01-04'||campaignMission==='01-05'||campaignMission==='ARCADE'||/^02-/.test(campaignMission||'')||/^06-0[1-5]$/.test(campaignMission||'')){spawn();spawn();spawn()}
else if(/^05-0[1-5]$/.test(campaignMission||'')){cpTempestMissionStart()}
else if(campaignMission==='TUTORIAL'){/* Guided contacts are created by the tutorial steps. */}
else if(!/^04-0[1-5]$/.test(campaignMission||'')&&!/^03-0[1-5]$/.test(campaignMission||'')){spawn(false);spawn(false);spawn(true)}
log(campaignMission==='RETRO'?'MISSION START // CONTACT IMMINENT // RETRO':'MISSION START // CONTACT IMMINENT 0.11.6.164 // OA RUNTIME');if(/^04-0[1-5]$/.test(campaignMission||'')){const mm=mirageMissionConfig();cpNotice(campaignMission+' // '+mm.title,campaignMission==='04-03'?'ESTABLISH BASELINE // IDENTIFY DEVIATION':'ESTABLISH THE OPERATING PICTURE','intel')}else if(/^03-0[1-5]$/.test(campaignMission||'')){const vm=VERDANT_MISSIONS[campaignMission];cpNotice(campaignMission+' // '+vm.title,vm.notice,'intel')}},900)}}ciDeploymentSchedule(countdownStep,850);ui(true)}$('#copyDiag').addEventListener('click',copyDiag);$('#saveDiag').addEventListener('click',saveDiag);$('#again').addEventListener('click',deploy);document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});window.visualViewport?.addEventListener('resize',()=>rec('VIEWPORT',`${Math.round(innerWidth)}x${Math.round(innerHeight)} scale=${visualViewport.scale}`));initBlue();running=false;$('#clock').textContent=(campaignMission==='ARCADE'||campaignMission==='RETRO')?'00:00':campaignMission==='TUTORIAL'?'TRAIN':'03:00';$('#phase').textContent='MISSION STANDBY';ui(true);
$('#startMission').addEventListener('click',()=>{$('#startScreen').style.display='none';deploy()});
window.CP_PAUSED=false;window.CP_MENU=true;window.CP_PAUSE_AT=0;
function strategicPriorityNAIIdentifier(){const mission=String(campaignMission||''),match=mission.match(/^(\d{2}-\d{2})$/);if(match)return 'NAI-'+match[1];const series=({KESTREL:'01',VANTAGE:'02',VERDANT:'03',MIRAGE:'04',TEMPEST:'05',ARCTIC:'06'})[activeOA]||'00';return 'NAI-'+series+'-69'}
// Pick a point well inside the tactical polygon so the full NAI label is centered
// on the region, including uneven and concave 3-4 vertex shapes.
function strategicNAILabelInteriorCenter(pts){
 if(!Array.isArray(pts)||pts.length<3)return null;
 const p=pts.map(v=>({x:Number(v.x)*900,y:Number(v.y)*650}));
 if(p.some(v=>!Number.isFinite(v.x)||!Number.isFinite(v.y)))return null;
 const minX=Math.min(...p.map(v=>v.x)),maxX=Math.max(...p.map(v=>v.x));
 const minY=Math.min(...p.map(v=>v.y)),maxY=Math.max(...p.map(v=>v.y));
 let twiceArea=0,cx=0,cy=0;
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],cross=a.x*b.y-b.x*a.y;twiceArea+=cross;cx+=(a.x+b.x)*cross;cy+=(a.y+b.y)*cross}
 const target={x:(minX+maxX)/2,y:(minY+maxY)/2};
 const edgeDistance=(x,y)=>{let d=Infinity;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy,t=len?Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/len)):0;d=Math.min(d,Math.hypot(x-a.x-t*dx,y-a.y-t*dy))}return d};
 const inside=(x,y)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)hit=!hit}return hit||edgeDistance(x,y)<.15};
 const halfW=63,halfH=12;
 let minCX=minX+halfW,maxCX=maxX-halfW,minCY=minY+halfH,maxCY=maxY-halfH;
 if(minCX>maxCX)minCX=maxCX=(minX+maxX)/2;
 if(minCY>maxCY)minCY=maxCY=(minY+maxY)/2;
 const boxSamples=(x,y)=>{const l=x-halfW,r=x+halfW,t=y-halfH,b=y+halfH,out=[{x,y}];for(let i=0;i<=8;i++){const q=i/8;out.push({x:l+(r-l)*q,y:t},{x:l+(r-l)*q,y:b},{x:l,y:t+(b-t)*q},{x:r,y:t+(b-t)*q})}return out};
 let bestFit=null,bestFitDist=Infinity,bestPartial=null,bestCoverage=-1,bestPartialDist=Infinity;
 const consider=(x,y)=>{if(x<minCX-1e-6||x>maxCX+1e-6||y<minCY-1e-6||y>maxCY+1e-6)return;const samples=boxSamples(x,y),covered=samples.reduce((n,q)=>n+(inside(q.x,q.y)?1:0),0),dist=(x-target.x)**2+(y-target.y)**2;if(!inside(x,y))return;if(covered===samples.length&&dist<bestFitDist){bestFit={x,y};bestFitDist=dist}if(covered>bestCoverage||(covered===bestCoverage&&dist<bestPartialDist)){bestPartial={x,y};bestCoverage=covered;bestPartialDist=dist}};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 consider(clamp(target.x,minCX,maxCX),clamp(target.y,minCY,maxCY));
 const nx=32,ny=32;for(let iy=0;iy<=ny;iy++)for(let ix=0;ix<=nx;ix++)consider(minCX+(maxCX-minCX)*ix/nx,minCY+(maxCY-minCY)*iy/ny);
 let anchor=bestFit||bestPartial,stepX=(maxCX-minCX)/32,stepY=(maxCY-minCY)/32;
 for(let pass=0;pass<5&&anchor;pass++){const base={...anchor};for(let iy=-4;iy<=4;iy++)for(let ix=-4;ix<=4;ix++)consider(clamp(base.x+ix*stepX,minCX,maxCX),clamp(base.y+iy*stepY,minCY,maxCY));anchor=bestFit||bestPartial;stepX/=4;stepY/=4}
 const result=bestFit||bestPartial;return result?{x:result.x/900,y:result.y/650}:null;
}function cpRenderStrategicPriorityNAI(){
 const poly=$('#strategicPriorityNAIPolygon'),label=$('#strategicPriorityNAILabel');if(!poly||!label)return;
 const saved=readGlobalNAIs()[activeOA],pts=saved?.committed&&Array.isArray(saved.points)?saved.points:[];
 if(pts.length<3){poly.setAttribute('points','');poly.classList.add('hidden');label.classList.add('hidden');return;}
 const tactical=pts.map(p=>({x:Math.max(0,Math.min(900,p.x*900)),y:Math.max(0,Math.min(650,p.y*650))}));
 poly.setAttribute('points',tactical.map(p=>p.x+','+p.y).join(' '));poly.classList.remove('hidden');
 const c=strategicNAILabelInteriorCenter(pts);if(!c){label.classList.add('hidden');return;}const lx=c.x*900-63,ly=c.y*650-12;
 label.setAttribute('transform','translate('+lx+' '+ly+')');const caption=label.querySelector('text');if(caption)caption.textContent=strategicPriorityNAIIdentifier();label.classList.remove('hidden');
}
const VERDANT_MISSIONS={
 '03-01':{title:'CORRIDORS',notice:'ESTABLISH THE TRANSPORTATION PICTURE',goals:[6,3,1]},
 '03-02':{title:'PATTERN',notice:'ESTABLISH BASELINE // IDENTIFY ANOMALY',goals:[3,2,4]},
 '03-03':{title:'TRANSFER',notice:'DEVELOP TRANSFER ASSOCIATIONS',goals:[4,3,5]},
 '03-04':{title:'SIGNATURE',notice:'CORROBORATE THE ILLICIT SIGNATURE',goals:[3,2,6]},
 '03-05':{title:'INTERDICTION',notice:'IDENTIFY ACTIONABLE ACTIVITY // PRESERVE LEGITIMATE TRAFFIC',goals:[2,3,7]}
};
var verdantSmartActive=false,verdantSmartLastState='';
const VERDANT_CELL={suspected:0.825,probable:2.2,confirmed:4.4};
// VERDANT 03-01 Pattern-of-Life runtime. Movers use the existing ~25px collection
// cells as a lightweight graph, so no dense route geometry is searched per frame.
var verdantTraffic=[],verdantTrafficObserved=new Set(),verdantTrafficSel=null;
var verdantMission={complete:false,routeMilestone:false,trafficMilestone:false,ending:false};
const VERDANT_CORRIDORS_GOAL={routes:6,classified:3,recurring:1};
const VERDANT_TRAFFIC_COLLECT_MS=7000;
function verdantClassifiedCount(){return verdantTraffic.filter(m=>m.type&&m.type!=='UNKNOWN').length}
function verdantTrafficTruth(n){return ['NEUTRAL','FRIENDLY','NEUTRAL','IRREGULAR','FRIENDLY','HOSTILE','IRREGULAR','HOSTILE'][n%8]}
function verdantTrafficColor(type){return type==='HOSTILE'?'#ff5b55':type==='IRREGULAR'?'#d8a83e':type==='FRIENDLY'?'#4da3ff':type==='NEUTRAL'?'#55d66b':'#dce5e8'}
function verdantFinish0301(){verdantFinishMission()}
function verdantFinishMission(){
 if(verdantMission.ending)return;verdantMission.ending=true;campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;A.dest=null;A.mode='IDLE';
 $('#end').classList.remove('show');
 const m=VERDANT_MISSIONS[campaignMission]||VERDANT_MISSIONS['03-01'],v=verdantMissionValues();
 campaignProgressionWrite('ci-c03-'+campaignMission.slice(3)+'-complete','1');cpRefreshVerdant();
 $('#resultTitle').textContent=m.title+' // MISSION COMPLETE';
 $('#resultBody').innerHTML='OA VERDANT // '+campaignMission+' '+m.title+'<br>MISSION COMPLETE // '+m.title+' OBJECTIVES SATISFIED<br><br>OBJECTIVE 1 // '+v[0]+' / '+m.goals[0]+'<br>OBJECTIVE 2 // '+v[1]+' / '+m.goals[1]+'<br>OBJECTIVE 3 // '+v[2]+' / '+m.goals[2]+'<br>SCORE // '+Math.max(0,Math.round(score));
 $('#resultContinue').classList.remove('hidden');$('#resultRetry').classList.add('hidden');$('#campaignResult').classList.remove('hidden');outcomeFeedback(true);ui(true);
}
function verdantMissionStats(){
 const classified=verdantClassifiedCount(),recurring=verdantTraffic.filter(m=>(m.observations||0)>=3).length;
 const anomalous=verdantTraffic.filter(m=>m.observations>=2&&(m.profile==='irregular'||m.profile==='recurring')).length;
 const transfers=verdantTraffic.filter(m=>m.observations>=3&&m.profile!=='routine').length;
 const signatures=verdantTraffic.filter(m=>m.observations>=3&&(m.type==='IRREGULAR'||m.type==='HOSTILE')).length;
 const actionable=verdantTraffic.filter(m=>m.observations>=3&&(m.type==='IRREGULAR'||m.type==='HOSTILE')).length;
 const legitimate=verdantTraffic.filter(m=>m.observations>=2&&(m.type==='FRIENDLY'||m.type==='NEUTRAL')).length;
 return{classified,recurring,anomalous,transfers,signatures,actionable,legitimate};
}
function verdantMissionValues(id=campaignMission){
 const s=verdantMissionStats(),cfg=window.CP_VERDANT_MAP?.routeFoundation,confirmed=cfg?cfg.routes.filter(r=>verdantStateFor(r)==='confirmed').length:0;
 if(id==='03-01')return[confirmed,s.classified,s.recurring];
 if(id==='03-02')return[s.recurring,s.anomalous,s.classified];
 if(id==='03-03')return[s.recurring,s.transfers,s.classified];
 if(id==='03-04')return[s.anomalous,s.signatures,s.classified];
 return[s.actionable,s.legitimate,s.classified];
}
function verdantMissionComplete(id=campaignMission){const m=VERDANT_MISSIONS[id],v=verdantMissionValues(id);return !!m&&v.every((x,i)=>x>=m.goals[i]);}
function verdantMissionReset(){verdantMission={complete:false,routeMilestone:false,trafficMilestone:false,ending:false};}

function verdantMissionProgress(){
 if(!verdantSmartActive||activeOA!=='VERDANT'||!/^03-0[1-5]$/.test(campaignMission||''))return;
 const m=VERDANT_MISSIONS[campaignMission];if(!m)return;if(campaignMission==='03-05')ciRadioCampaignActionable(verdantMissionStats().actionable);
 if(!verdantMission.complete&&verdantMissionComplete()){
   verdantMission.complete=true;log('VERDANT // '+campaignMission+' // '+m.title+' COMPLETE');ciRuntimeTimeout(verdantFinishMission,350);ui(true);return;
 }
 ui();
}
const VERDANT_TRAFFIC_COUNT=8,VERDANT_TRAFFIC_LINK=46;
function verdantTrafficBuildGraph(r){
 verdantEnsureCells(r);if(r.trafficGraph)return r.trafficGraph;
 const cells=r.cells||[],adj=cells.map(()=>[]),bucket=new Map(),bs=VERDANT_TRAFFIC_LINK;
 cells.forEach((c,i)=>{const k=Math.floor(c.x/bs)+','+Math.floor(c.y/bs);if(!bucket.has(k))bucket.set(k,[]);bucket.get(k).push(i)});
 cells.forEach((c,i)=>{const gx=Math.floor(c.x/bs),gy=Math.floor(c.y/bs);for(let ox=-1;ox<=1;ox++)for(let oy=-1;oy<=1;oy++){for(const j of bucket.get((gx+ox)+','+(gy+oy))||[]){if(j===i)continue;const d=Math.hypot(cells[j].x-c.x,cells[j].y-c.y);if(d<=VERDANT_TRAFFIC_LINK)adj[i].push({j,d})}}adj[i].sort((a,b)=>a.d-b.d)});
 return r.trafficGraph={cells,adj};
}
function verdantTrafficReset(){const g=$('#verdantTraffic');if(g)g.textContent='';verdantTraffic=[];verdantTrafficObserved.clear();verdantTrafficSel=null;const cfg=window.CP_VERDANT_MAP?.routeFoundation;if(!cfg)return;const candidates=cfg.routes.filter(r=>{const gr=verdantTrafficBuildGraph(r);return gr.cells.length>2&&gr.adj.some(a=>a.length)});const picks=['P-004','B-010','P-006','P-003','B-005','P-007','B-008','P-005'],labels=document.createElementNS(NS,'g');labels.setAttribute('class','verdant-traffic-label-layer');for(let n=0;n<VERDANT_TRAFFIC_COUNT;n++){const r=candidates.find(x=>x.id===picks[n])||candidates[n%candidates.length];if(!r)continue;const gr=verdantTrafficBuildGraph(r),usable=gr.adj.map((a,i)=>a.length?i:-1).filter(i=>i>=0),idx=usable[(n*7)%usable.length],next=gr.adj[idx][n%gr.adj[idx].length]?.j??idx;const el=document.createElementNS(NS,'g');el.setAttribute('class','verdant-traffic-mover');el.innerHTML='<circle class="verdant-traffic-hit" r="15"></circle><g class="verdant-traffic-symbol"><circle r="8"></circle><line x1="0" y1="0" x2="14" y2="0"></line></g>';const label=document.createElementNS(NS,'text');label.setAttribute('class','verdant-traffic-label');label.textContent='MOV-'+String(n+1).padStart(2,'0');labels.appendChild(label);g?.appendChild(el);const profile=n<4?'routine':n<7?'recurring':'irregular',baseSpeed=profile==='routine'?10+(n%3)*2:profile==='recurring'?8.5+(n%2)*1.5:15.5;const m={id:'MOV-'+String(n+1).padStart(2,'0'),route:r,idx,next,t:0,speed:baseSpeed,profile,dir:n%2?1:-1,el,label,labelColor:'',labelSlot:n%8,observed:false,observations:0,inCoverage:false,type:'UNKNOWN',truth:verdantTrafficTruth(n),collectMs:0,collecting:false};el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();verdantTrafficSel=m;sel=null;verdantTrafficSpot();ui(true)});verdantTraffic.push(m)}g?.appendChild(labels);verdantTrafficRender();verdantTrafficHud();}
function verdantTrafficChooseNext(m){const gr=m.route.trafficGraph,opts=(gr.adj[m.idx]||[]).filter(o=>o.j!==m.prev);if(!opts.length)return gr.adj[m.idx]?.[0]?.j??m.idx;return opts[(m.idx+m.id.charCodeAt(4))%Math.min(opts.length,3)].j}
function verdantTrafficTick(dt){if(!verdantSmartActive||activeOA!=='VERDANT'||!verdantTraffic.length)return;const weatherRadius=ciEnvironmentVerdantTrafficRadius();for(const m of verdantTraffic){const gr=m.route.trafficGraph,a=gr.cells[m.idx],b=gr.cells[m.next];if(!a||!b)continue;const d=Math.max(1,Math.hypot(b.x-a.x,b.y-a.y));m.t+=m.speed*dt/d;if(m.t>=1){m.prev=m.idx;m.idx=m.next;m.next=verdantTrafficChooseNext(m);m.t=0}const c=gr.cells[m.idx],q=gr.cells[m.next]||c;m.x=c.x+(q.x-c.x)*m.t;m.y=c.y+(q.y-c.y)*m.t;m.heading=H(q.x-c.x,q.y-c.y);const covered=Math.hypot(A.x-m.x,A.y-m.y)<=weatherRadius;if(covered&&!m.inCoverage){m.observed=true;m.observations++;verdantTrafficObserved.add(m.id)}m.inCoverage=covered}verdantTrafficRender();verdantTrafficHud();if(verdantTrafficSel)verdantTrafficSpot();}
function verdantTrafficLayoutLabels(){const now=performance.now();if(now-verdantTrafficLayoutLabels.last<250)return;verdantTrafficLayoutLabels.last=now;const occupied=[],offsets=[[14,-8],[-44,-8],[14,18],[-44,18],[-18,-18],[-18,28],[14,4],[-44,4]],ordered=[...verdantTraffic].sort((a,b)=>(a===verdantTrafficSel?-1:0)-(b===verdantTrafficSel?-1:0)),positions=new Map(verdantTraffic.map(m=>[m,{x:m.x??m.route.trafficGraph.cells[m.idx].x,y:m.y??m.route.trafficGraph.cells[m.idx].y}])),markers=[...positions.entries()];for(const m of ordered){const label=m.label,p=positions.get(m);if(!label||!p)continue;const w=34,h=10,start=m.labelSlot??(Number(m.id.slice(-2))%offsets.length);let chosen=null;for(let step=0;step<offsets.length;step++){const slot=(start+step)%offsets.length,[dx,dy]=offsets[slot],box={x:p.x+dx,y:p.y+dy-8,w,h};box.x=Math.max(3,Math.min(897-w,box.x));box.y=Math.max(11,Math.min(639-h,box.y));const overlapsLabel=occupied.some(o=>!(box.x+w+3<=o.x||o.x+o.w+3<=box.x||box.y+h+2<=o.y||o.y+o.h+2<=box.y)),overlapsMover=markers.some(([other,q])=>other!==m&&box.x+w+2>q.x-12&&q.x+12+2>box.x&&box.y+h+2>q.y-12&&q.y+12+2>box.y);if(!overlapsLabel&&!overlapsMover){chosen={slot,box};break}}if(!chosen){const slot=start,[dx,dy]=offsets[slot];chosen={slot,box:{x:p.x+dx,y:p.y+dy-8,w,h}}}m.labelSlot=chosen.slot;label.setAttribute('x','0');label.setAttribute('y','0');label.setAttribute('transform',`translate(${chosen.box.x} ${chosen.box.y+8})`);label.classList.toggle('selected',m===verdantTrafficSel);occupied.push(chosen.box)}}
verdantTrafficLayoutLabels.last=-Infinity;

function verdantTrafficRender(){const k=cpVerdantSymbolAspect();verdantTrafficLayoutLabels();for(const m of verdantTraffic){if(!m.el)continue;const x=m.x??m.route.trafficGraph.cells[m.idx].x,y=m.y??m.route.trafficGraph.cells[m.idx].y;ciRenderAttribute(m.el,'transform',`translate(${x} ${y})`);const symbol=m.el.querySelector('.verdant-traffic-symbol');if(symbol)ciRenderAttribute(symbol,'transform',`scale(${k} 1) rotate(${m.heading||0}) scale(1.5)`);m.el.classList.toggle('observed',m.observed);const classifiedType=m.type&&m.type!=='UNKNOWN'?m.type.toLowerCase():'';for(const t of ['friendly','neutral','irregular','hostile']){const cls='classified-'+t,wanted=classifiedType===t;if(m.el.classList.contains(cls)!==wanted)m.el.classList.toggle(cls,wanted)}if(classifiedType&&!['friendly','neutral','irregular','hostile'].includes(classifiedType)&&!m.el.classList.contains('classified-'+classifiedType))m.el.classList.add('classified-'+classifiedType);m.el.classList.toggle('selected',m===verdantTrafficSel);const c=verdantTrafficColor(m.type);if(m.el.style.color!==c){if(m.renderedColor!==c||m.el.style.color!==m.renderedInlineColor){m.el.style.color=c;m.renderedColor=c;m.renderedInlineColor=m.el.style.color}}if(m.label&&m.labelColor!==c){m.label.style.color=c;m.labelColor=c}}}
function verdantTrafficHud(){const el=$('#verdantTrafficStatus');if(!el)return;const seen=verdantTrafficObserved.size,total=verdantTraffic.length;ciRenderText(el,`TRAFFIC // ${String(seen).padStart(2,'0')} / ${String(total).padStart(2,'0')} MOVERS OBSERVED // ROUTE USE ${seen>=5?'PATTERN EMERGING':seen>=2?'PARTIAL':'BASELINE'}`)}
function verdantTrafficSpot(){const m=verdantTrafficSel,box=$('#spotReport');if(!box||!verdantSmartActive||activeOA!=='VERDANT'||!m)return;if(box.hidden)box.hidden=false;const spotColor=verdantTrafficColor(m.type);if(box.style.getPropertyValue('--spot-color')!==spotColor)box.style.setProperty('--spot-color',spotColor);ciRenderText($('#spotTitle'),'SPOT // '+m.id);ciRenderText($('#spotClass'),m.type==='UNKNOWN'?'UNKNOWN':m.type);const obs=Math.max(0,m.observations||0),pattern=obs>=3?'RECURRING':obs>=1?'OBSERVED':'UNOBSERVED';let intel=pattern;if(campaignMission==='03-02'&&obs>=2)intel=(m.profile==='routine'?'BASELINE':'ANOMALOUS');if(campaignMission==='03-03'&&obs>=3&&m.profile!=='routine')intel='TRANSFER // ASSOCIATED';if(campaignMission==='03-04'&&obs>=3&&(m.type==='IRREGULAR'||m.type==='HOSTILE'))intel='SIGNATURE // CORROBORATED';if(campaignMission==='03-05'&&obs>=3&&(m.type==='IRREGULAR'||m.type==='HOSTILE'))intel='ACTIONABLE';else if(campaignMission==='03-05'&&obs>=2&&(m.type==='FRIENDLY'||m.type==='NEUTRAL'))intel='LEGITIMATE // PRESERVE';ciRenderText($('#spotContext'),m.collecting?('COLLECT // '+(m.collectMs/1000).toFixed(1)+' / 7.0 SEC'):(m.route.id+' // OBS '+String(obs).padStart(2,'0')+' // '+intel));}

const VERDANT_DISCOVERY_W=450;
const VERDANT_DISCOVERY_H=325;
const VERDANT_DISCOVERY_SCALE=2;
const VERDANT_DISCOVERY_GRID=16;

let verdantDiscoveryCanvas=null;
let verdantDiscoveryContext=null;
let verdantDiscoveryVisited=null;
let verdantDiscoveryDirty=false;

function verdantDiscoveryReset(){
 verdantDiscoveryCanvas=document.createElement('canvas');
 verdantDiscoveryCanvas.width=VERDANT_DISCOVERY_W;
 verdantDiscoveryCanvas.height=VERDANT_DISCOVERY_H;

 verdantDiscoveryContext=verdantDiscoveryCanvas.getContext('2d',{alpha:true});
 verdantDiscoveryContext.clearRect(0,0,VERDANT_DISCOVERY_W,VERDANT_DISCOVERY_H);

 verdantDiscoveryVisited=new Set();
 verdantDiscoveryDirty=true;
 verdantDiscoveryLastFlush=0;

 const image=$('#verdantDiscoveryReveal');
 if(image)image.removeAttribute('href');
}




function verdantDiscoveryReveal(x,y,radius){
 if(!verdantDiscoveryContext||!verdantDiscoveryVisited)return false;

 const grid=VERDANT_DISCOVERY_GRID;
 const minX=Math.max(0,Math.floor((x-radius)/grid));
 const maxX=Math.min(Math.ceil(900/grid)-1,Math.floor((x+radius)/grid));
 const minY=Math.max(0,Math.floor((y-radius)/grid));
 const maxY=Math.min(Math.ceil(650/grid)-1,Math.floor((y+radius)/grid));

 let changed=false;
 const ctx=verdantDiscoveryContext;

 ctx.fillStyle='#ffffff';

 for(let gy=minY;gy<=maxY;gy++){
  for(let gx=minX;gx<=maxX;gx++){
   const cx=(gx+.5)*grid;
   const cy=(gy+.5)*grid;
   const dx=cx-x;
   const dy=cy-y;

   if(dx*dx+dy*dy>radius*radius)continue;

   const key=gx+','+gy;

   if(verdantDiscoveryVisited.has(key))continue;

   verdantDiscoveryVisited.add(key);

   ctx.fillRect(
    gx*grid/VERDANT_DISCOVERY_SCALE,
    gy*grid/VERDANT_DISCOVERY_SCALE,
    grid/VERDANT_DISCOVERY_SCALE,
    grid/VERDANT_DISCOVERY_SCALE
   );

   changed=true;
  }
 }

 if(changed)verdantDiscoveryDirty=true;
 return changed;
}
let verdantDiscoveryLastFlush=0;
const VERDANT_DISCOVERY_FLUSH_INTERVAL=200;


function verdantDiscoveryFlush(force=false){
 if(!verdantDiscoveryDirty||!verdantDiscoveryCanvas)return;

 const now=performance.now();

 if(!force && verdantDiscoveryLastFlush!==0 &&
    now-verdantDiscoveryLastFlush<VERDANT_DISCOVERY_FLUSH_INTERVAL){
  return;
 }

 const image=$('#verdantDiscoveryReveal');
 if(!image)return;

 image.setAttribute('href',verdantDiscoveryCanvas.toDataURL('image/png'));

 verdantDiscoveryLastFlush=now;
 verdantDiscoveryDirty=false;
}
function verdantEnsureCells(r){
 if(r.cells?.length)return;
 const seen=new Set();r.cells=[];
 // Collapse the dense route point cloud into ~20px spatial cells. These are collection cells,
 // not route segments: the route remains one object end-to-end.
 for(const p of (r.points||[])){const gx=Math.round(p[0]/25),gy=Math.round(p[1]/25),k=gx+','+gy;if(seen.has(k))continue;seen.add(k);r.cells.push({x:p[0],y:p[1],progress:0,state:'unassessed'})}
}
function verdantCellState(c){return c.progress>=VERDANT_CELL.confirmed?'confirmed':c.progress>=VERDANT_CELL.probable?'probable':c.progress>=VERDANT_CELL.suspected?'suspected':'unassessed'}
function verdantRouteMetrics(r){
 verdantEnsureCells(r);

 const n=Math.max(1,r.cells.length);
 const discovered=r.discoveryCount||0;
 const coverage=discovered/n;

 return{
  n,
  observed:discovered,
  discovered,
  coverage,
  suspected:coverage>=.15?discovered:0,
  probable:coverage>=.45?discovered:0,
  confirmed:coverage>=.72?discovered:0,
  probableCoverage:coverage,
  confirmedCoverage:coverage
 };
}

function verdantStateFor(r){
 if(r.discoveryState)return r.discoveryState;

 const coverage=verdantRouteMetrics(r).coverage;

 r.discoveryState=coverage>=.72?'confirmed':
                  coverage>=.45?'probable':
                  coverage>=.15?'suspected':
                  'unassessed';

 return r.discoveryState;
}

const verdantTacticalQueue=[];
let verdantTacticalTimer=null;
let verdantTacticalElement=null;

function verdantTacticalClear(){
 verdantTacticalQueue.length=0;
 if(verdantTacticalTimer!==null){
  clearTimeout(verdantTacticalTimer);
  verdantTacticalTimer=null;
 }
 if(verdantTacticalElement){
  verdantTacticalElement.remove();
  verdantTacticalElement=null;
 }
}

function verdantTacticalShowNext(){
 if(activeOA!=='VERDANT'||!verdantSmartActive||!running){
  verdantTacticalClear();
  return;
 }
 if(verdantTacticalTimer!==null)return;

 const message=verdantTacticalQueue.shift();
 if(!message)return;

 if(!verdantTacticalElement){
  const el=document.createElement('div');
  el.id='verdantTacticalAlert';
  el.style.cssText=
   'position:absolute;left:12px;bottom:12px;z-index:35;'+
   'pointer-events:none;padding:7px 11px;'+
   'border:1px solid rgba(80,220,170,.65);'+
   'background:rgba(5,22,22,.91);color:#9ef5d3;'+
   'font:600 11px/1.4 monospace;letter-spacing:.6px;'+
   'max-width:260px;box-shadow:0 0 10px rgba(30,160,130,.15)';
    const map=$('#map');
  const container=map?.parentElement;

  if(!container)return;

  if(getComputedStyle(container).position==='static'){
   container.style.position='relative';
  }

  container.appendChild(el);
  verdantTacticalElement=el;
 }

 verdantTacticalElement.textContent=message;
 verdantTacticalElement.style.display='block';

 verdantTacticalTimer=setTimeout(()=>{
  verdantTacticalTimer=null;
  if(verdantTacticalElement){
   verdantTacticalElement.style.display='none';
  }
  verdantTacticalShowNext();
 },1800);
}

function verdantTacticalEnqueue(message){
 if(activeOA!=='VERDANT'||!verdantSmartActive||!running)return;
 if(verdantTacticalQueue.length>=8)verdantTacticalQueue.shift();
 verdantTacticalQueue.push(message);
 verdantTacticalShowNext();
}

function verdantTacticalMilestones(r){
 const coverage=(r.discoveryCount||0)/Math.max(1,r.cells.length);
 const previous=r.tacticalMilestone||0;
 const milestones=[
  {threshold:.15,level:1,message:'ROUTE DETECTED // '+r.id},
  {threshold:.50,level:2,message:'ROUTE MAPPED // '+r.id+' // 50%'},
  {threshold:.72,level:3,message:'ROUTE CONFIRMED // '+r.id}
 ];

 for(const milestone of milestones){
  if(coverage>=milestone.threshold && previous<milestone.level){
   verdantTacticalEnqueue(milestone.message);
   r.tacticalMilestone=milestone.level;if(milestone.level===3)ciRadioCampaignRoute(r.id);
  }
 }
}

function verdantDiscoveryUpdateRoutes(x,y,radius){
 const cfg=window.CP_VERDANT_MAP?.routeFoundation;
 if(!cfg)return false;

 const radiusSquared=radius*radius;
 let changed=false;

 for(const r of cfg.routes){
  verdantEnsureCells(r);

  if(r.discoveryCount===r.cells.length)continue;

  for(const c of r.cells){
   if(c.discovered)continue;

   const dx=c.x-x;
   const dy=c.y-y;

   if(dx*dx+dy*dy<=radiusSquared){
    c.discovered=true;
    r.discoveryCount=(r.discoveryCount||0)+1;
    r.discoveryState=null;
    changed=true;
   }
  }
  verdantTacticalMilestones(r);
 }

 return changed;
}
function cpRenderVerdantRoutes(){
 const g=$('#verdantRouteNetwork');
 if(!g)return;

 if(activeOA!=='VERDANT'){
  g.textContent='';
  g.removeAttribute('mask');
  delete g.dataset.discoveryReady;
  return;
 }

 const cfg=window.CP_VERDANT_MAP?.routeFoundation;
 if(!cfg)return;

 const ns='http://www.w3.org/2000/svg';

 if(
  g.dataset.discoveryReady==='1' &&
  g.querySelectorAll('image.verdant-smart-route').length===1
 ){
  return;
 }

 g.textContent='';
 g.setAttribute('mask','url(#verdantDiscoveryMask)');

 const im=document.createElementNS(ns,'image');

 im.setAttribute('href','assets/routes/verdant/verdant-road-network.png');
 im.setAttribute('x','0');
 im.setAttribute('y','0');
 im.setAttribute('width','900');
 im.setAttribute('height','650');
 im.setAttribute('preserveAspectRatio','none');
 im.setAttribute('class','verdant-smart-route state-confirmed');

 g.appendChild(im);

 g.dataset.discoveryReady='1';
}
function verdantResetSmartRoutes(){
 const cfg=window.CP_VERDANT_MAP?.routeFoundation;
 if(!cfg)return;

 cfg.routes.forEach(r=>{
  verdantEnsureCells(r);
  r.discoveryCount=0;
  r.discoveryState=null;
  r.tacticalMilestone=0;
  r.cells.forEach(c=>{
   c.progress=0;
   c.state='unassessed';
   c.discovered=false;
  });
  r.state='unassessed';
 });

 verdantTacticalClear();
 verdantSmartLastState='';

 verdantDiscoveryReset();

 const g=$('#verdantRouteNetwork');
 if(g){
  g.dataset.discoveryReady='0';
 }

 cpRenderVerdantRoutes();
 verdantDiscoveryFlush();
 verdantUpdateHud();
}
function verdantUpdateHud(){if(!verdantSmartActive)return;const cfg=window.CP_VERDANT_MAP?.routeFoundation;if(!cfg)return;const counts={unassessed:0,suspected:0,probable:0,confirmed:0};cfg.routes.forEach(r=>counts[verdantStateFor(r)]++);const el=$('#verdantRouteStatus');if(el)el.textContent=`UNASSESSED ${counts.unassessed} // SUSPECTED ${counts.suspected} // PROBABLE ${counts.probable} // CONFIRMED ${counts.confirmed}`;const label=$('#verdantRoadCounterLabel');if(label)label.textContent='ROADS IDENTIFIED';const clock=$('#clock');if(clock)clock.textContent=String(counts.confirmed).padStart(2,'0')+' / '+String(cfg.routes.length).padStart(2,'0');}
function verdantSmartTick(dt){
 if(!verdantSmartActive||activeOA!=='VERDANT')return;
 if($('#startScreen')?.style.display!=='none')return;

 if(!verdantDiscoveryCanvas)verdantDiscoveryReset();

 const radius=cpEffectiveISRRadius();
 const changed=verdantDiscoveryReveal(A.x,A.y,radius);

 if(changed){
  const routesChanged=verdantDiscoveryUpdateRoutes(A.x,A.y,radius);

  if(routesChanged){
   verdantUpdateHud();
  }
 }

 verdantDiscoveryFlush();

 const rl=$('#rangeLine');

 if(rl && rl.textContent!=='SENSOR // ROADWAY DISCOVERY ACTIVE'){
  rl.textContent='SENSOR // ROADWAY DISCOVERY ACTIVE';
 }

 verdantMissionProgress();
}
function cpVerdantRaster(){const im=$('#verdantRaster');if(!im)return;if(activeOA!=='VERDANT'){im.setAttribute('visibility','hidden');im.removeAttribute('href');return}im.setAttribute('href','assets/maps/oa-verdant-overscan.webp');im.setAttribute('x','-37.5');im.setAttribute('y','0');im.setAttribute('width','975');im.setAttribute('height','650');im.setAttribute('preserveAspectRatio','none');im.setAttribute('visibility','visible')}
let cpVerdantAspectCache=null;
function cpVerdantSymbolAspect(){
 const map=$('#map');
 if(activeOA!=='VERDANT'||!map)return 1;
 if(cpVerdantAspectCache!==null)return cpVerdantAspectCache;
 const m=map.getScreenCTM?.();
 if(!m)return 1;
 const sx=Math.hypot(m.a,m.b),sy=Math.hypot(m.c,m.d);
 cpVerdantAspectCache=sx>0&&sy>0?sy/sx:1;
 return cpVerdantAspectCache;
}
function cpMapRadialDistance(a,b){const k=activeOA==='VERDANT'?cpVerdantSymbolAspect():1;return Math.hypot((a.x-b.x)*k,a.y-b.y)}
function cpInvalidateVerdantAspect(){
 cpVerdantAspectCache=null;
}
function cpVerdantHexAspect(){
 const map=$('#map'),grid=$('#geometricGrid');if(!map||!grid)return;
 if(activeOA!=='VERDANT'){grid.removeAttribute('transform');return}
 const r=map.getBoundingClientRect();if(!(r.width>0&&r.height>0))return;
 // VERDANT deliberately stretches the unified 900x650 tactical world so raster,
 // routes, ISR and collection stay registered. Counter-scale ONLY the cosmetic
 // hex lattice in X so its screen-space hexagons remain regular.
 const sx=r.width/900,sy=r.height/650,k=sy/sx;
 grid.setAttribute('transform','translate(450 325) scale('+k+' 1) translate(-450 -325)');
 const sk=cpVerdantSymbolAspect();
 for(const b of B){if(b?.el)b.el.setAttribute('transform',`translate(${b.x} ${b.y}) scale(${sk} 1)`)}
}
window.ciVerdantHexAspect=cpVerdantHexAspect;
window.addEventListener('resize',()=>{cpInvalidateVerdantAspect();requestAnimationFrame(cpVerdantHexAspect)},{passive:true});
window.visualViewport?.addEventListener('resize',()=>{cpInvalidateVerdantAspect();requestAnimationFrame(cpVerdantHexAspect)},{passive:true});
const TEMPEST_MARITIME_ROUTES=[
  {name:'SOUTHERN APPROACH',color:'#52e5d3',points:[[230,640],[250,550],[270,480],[245,405]]},
  {name:'EASTERN TRANSIT',color:'#f5c46b',points:[[890,350],[850,325],[800,285],[735,245],[675,215]]},
  {name:'CENTRAL PASSAGE',color:'#82aaff',points:[[525,385],[555,340],[575,280],[600,225]]},
  {name:'SOUTHERN TRANSIT',color:'#d99aff',points:[[350,645],[430,635],[525,635],[610,625]]}
 ];
const TEMPEST_CAMPAIGN_OBJECTIVES={
 '05-01':{title:'SEA LANES',resolve:10,evidence:8,integrity:80},
 '05-02':{title:'DARK TRANSIT',resolve:8,evidence:6,corroborated:2,integrity:80},
 '05-03':{title:'SHADOW NETWORK',resolve:8,evidence:8,associations:2,integrity:80},
 '05-04':{title:'INTERDICTION WINDOW',resolve:8,evidence:6,prioritized:3,legitimate:3,integrity:80},
 '05-05':{title:'MARITIME FUSION',resolve:10,evidence:8,associations:2,prioritized:3,sustainedMs:45000,integrity:80}
};
function cpTempestObjectivesSatisfied(id,m={}){
 const g=TEMPEST_CAMPAIGN_OBJECTIVES[id];if(!g)return false;
 return (m.resolved||0)>=g.resolve&&(m.evidence||0)>=g.evidence&&(m.integrity??100)>=g.integrity&&
  (m.corroborated||0)>=(g.corroborated||0)&&(m.associations||0)>=(g.associations||0)&&
  (m.prioritized||0)>=(g.prioritized||0)&&(m.legitimate||0)>=(g.legitimate||0)&&
  (m.sustainedMs||0)>=(g.sustainedMs||0);
}
function cpTempestPrioritySupported(t){
 return !!(t?.maritime&&t.collectionEvidence&&(t.tempestObservationCount||0)>=2&&
  (t.routeDeviation||t.identityDiscrepancy));
}
function cpTempestWouldCreateCycle(a,b,edges){
 if(!a||!b||a===b)return true;
 const graph=new Map();
 for(const edge of edges||[]){const [x,y]=edge.split('|');if(!x||!y)continue;(graph.get(x)||graph.set(x,new Set()).get(x)).add(y);(graph.get(y)||graph.set(y,new Set()).get(y)).add(x)}
 const seen=new Set([a]),stack=[a];while(stack.length){const at=stack.pop();if(at===b)return true;for(const next of graph.get(at)||[])if(!seen.has(next)){seen.add(next);stack.push(next)}}return false;
}
let tempestVessels=[],tempestMissionContacts=[],tempestSpawned=0,tempestEvidence=0,tempestMissionStart=0,tempestLastFallback=0;
let tempestAssociationEdges=new Set(),tempestPrioritized=new Set(),tempestExpired=new Set(),tempestSustainedMs=0,tempestIntegrityPenalty=0,tempestFailureReason='',tempestBriefingMission='05-02';
const TEMPEST_BRIEFS={
 '05-01':{title:'SEA LANES',brief:'Establish the maritime operating picture. Four known shipping vessels continue along the original routes while additional contacts appear over time. Unknown tracks require ISR discovery and collection before disposition.',goals:['Resolve 10 maritime contacts','Collect 8 evidence reports','Maintain at least 80% intelligence integrity'],guide:'Move your aircraft near unknown vessels and use COLLECT. CLEAR legitimate shipping and INTERCEPT confirmed hostile contacts.'},
 '05-02':{title:'DARK TRANSIT',brief:'Commercial AIS is intermittent and some identities or routes do not match observed movement. AIS loss by itself is not evidence of hostile intent. Corroborate behavior with collection and repeated ISR observations; benign anomalies remain in the traffic.',goals:['Resolve 8 maritime contacts','Collect 6 evidence reports','Corroborate 2 tracks with movement history and ISR','Maintain at least 80% intelligence integrity'],guide:'Keep vessels inside sensor coverage to build movement history and use COLLECT. Look for route or identity discrepancies. Missing AIS information alone does not mean a vessel is hostile.'},
 '05-03':{title:'SHADOW NETWORK',brief:'Develop maritime associations from observed rendezvous, coordinated movement, and shared ports. Collect both tracks in a relationship and use independent observations. Duplicate links and circular evidence do not count.',goals:['Resolve 8 maritime contacts','Collect 8 evidence reports','Establish 2 unique, evidence-supported associations','Maintain at least 80% intelligence integrity'],guide:'Keep vessels within sensor coverage and COLLECT both vessels in a suspected relationship. Allow movement history to develop before clearing or intercepting them.'},
 '05-04':{title:'INTERDICTION WINDOW',brief:'Legitimate shipping shares the operating area with a small number of higher-interest vessels. Collect and corroborate before prioritizing; unsupported guesses reduce intelligence integrity. Each vessel has a limited identification window.',goals:['Resolve 8 maritime contacts','Collect 6 evidence reports','Prioritize 3 supported high-interest vessels in time','Resolve 3 benign vessels correctly','Maintain at least 80% intelligence integrity'],guide:'Keep vessels within sensor coverage and COLLECT them. Check for route or identity discrepancies. Use PRIORITY SET on supported high-interest vessels before their window closes. CLEAR legitimate shipping.'},
 '05-05':{title:'MARITIME FUSION',brief:'Integrate the maritime picture. Corroborate associations, identify high-interest vessels with supporting intelligence, and sustain priority coverage while preserving the legitimate shipping picture.',goals:['Resolve 10 maritime contacts','Collect 8 evidence reports','Establish 2 unique associations','Prioritize 3 supported high-interest vessels','Sustain priority coverage for 45 seconds','Maintain at least 80% intelligence integrity'],guide:'COLLECT vessels and develop relationships through observation. Use PRIORITY SET on three supported high-interest vessels. Maintain ISR coverage of at least one unresolved prioritized vessel for 45 cumulative seconds. Coverage loss pauses the hold; reacquisition resumes it. Complete the hold before resolving all priority vessels.'}
};
let tempestMissionStats={corroborated:new Set(),benign:new Set()},tempestPrioritySince=0,tempestUiReady=false;

function cpTempestId(id=campaignMission){return /^05-0[1-5]$/.test(id||'')}
function cpTempestTrackSeed(t,index){
 const profiles=[
  {ais:false,identity:false,deviation:false,group:'PORT-A',interest:false},
  {ais:true,identity:false,deviation:true,group:'PORT-A',interest:false},
  {ais:false,identity:true,deviation:true,group:'PORT-B',interest:true},
  {ais:true,identity:false,deviation:false,group:'PORT-B',interest:true},
  {ais:false,identity:false,deviation:true,group:'PORT-C',interest:false},
  {ais:true,identity:false,deviation:false,group:'PORT-C',interest:false},
  {ais:false,identity:true,deviation:true,group:'PORT-B',interest:true},
  {ais:true,identity:true,deviation:true,group:'PORT-D',interest:true}
 ];
 const p=profiles[index%profiles.length];Object.assign(t,{tempestIndex:index,tempestSpawnAt:performance.now(),tempestObservationCount:0,tempestLastSample:0,tempestHistory:[],aisAvailable:p.ais,identityDiscrepancy:p.identity,routeDeviation:p.deviation,networkGroup:p.group,highInterest:p.interest,priorityWindowOpen:true,priorityWindowMs:180000,tempestArrivalIndex:index});
}
function cpTempestAllContacts(){return tempestMissionContacts.filter(t=>t&&!t.done)}
function cpTempestMetrics(){const active=cpTempestId()?tempestMissionContacts:[];return {resolved, evidence:tempestEvidence,integrity,corroborated:tempestMissionStats.corroborated.size,associations:tempestAssociationEdges.size,prioritized:tempestPrioritized.size,legitimate:tempestMissionStats.benign.size,sustainedMs:tempestSustainedMs,active:active.length,spawned:tempestSpawned}}
function cpTempestObjectiveExtra(){
 const host=$('#objectiveTracker');if(!host)return;host.classList.toggle('has-inline-extra',['05-04','05-05','06-04'].includes(campaignMission));let chip=$('#tempestObjectiveExtra');if(!chip){chip=document.createElement('span');chip.id='tempestObjectiveExtra';chip.className='objective-chip campaign-inline-objective';chip.innerHTML='<em></em><b></b>';host.appendChild(chip)}
 const show=['05-04','05-05'].includes(campaignMission);chip.hidden=!show;if(!show)return;const m=cpTempestMetrics(),label=chip.querySelector('em'),value=chip.querySelector('b');if(campaignMission==='05-04'){label.textContent='BENIGN';value.textContent=Math.min(m.legitimate,3)+' / 3';chip.title='Benign maritime resolutions'}else{label.textContent='PRIO / HOLD';value.textContent=Math.min(m.prioritized,3)+' / 3  '+Math.min(45,Math.floor(m.sustainedMs/1000))+' / 45s';chip.title='Supported priorities / cumulative ISR coverage of an unresolved prioritized vessel'}
}function cpTempestCheck(){
 if(!cpTempestId()||campaignMission==='05-01'||campaignFinished)return;
 const m=cpTempestMetrics();if(ciIntelligenceIntegrityFailed(m.integrity)){tempestFailureReason='INTELLIGENCE FAILURE // BELOW 65%';cpTempestFinish(false);return}
 if(cpTempestObjectivesSatisfied(campaignMission,m))cpTempestFinish(true);
}
function cpTempestFinish(pass){
 if(campaignFinished)return;campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;A.dest=null;A.mode='IDLE';
 if(pass)campaignProgressionWrite('ci-c'+campaignMission.slice(0,2)+'-'+campaignMission.slice(3)+'-complete','1');
 const m=cpTempestMetrics(),cfg=TEMPEST_CAMPAIGN_OBJECTIVES[campaignMission],brief=TEMPEST_BRIEFS[campaignMission];
 const rk=$('#resultKicker');if(rk)rk.textContent='CAMPAIGN 05 // OA TEMPEST';
 $('#resultTitle').textContent=pass?brief.title+' // MISSION COMPLETE':brief.title+' // OBJECTIVES INCOMPLETE';
 $('#resultBody').innerHTML='OA TEMPEST // '+campaignMission+' '+brief.title+'<br><br>CONTACTS RESOLVED&nbsp;&nbsp;'+resolved+' / '+cfg.resolve+'<br>COLLECTION EVIDENCE&nbsp;&nbsp;'+tempestEvidence+' / '+cfg.evidence+(cfg.corroborated?'<br>CORROBORATED&nbsp;&nbsp;'+m.corroborated+' / '+cfg.corroborated:'')+(cfg.associations?'<br>ASSOCIATIONS&nbsp;&nbsp;'+m.associations+' / '+cfg.associations:'')+(cfg.prioritized?'<br>SUPPORTED PRIORITIES&nbsp;&nbsp;'+m.prioritized+' / '+cfg.prioritized:'')+(cfg.legitimate?'<br>BENIGN RESOLUTIONS&nbsp;&nbsp;'+m.legitimate+' / '+cfg.legitimate:'')+(cfg.sustainedMs?'<br>SUSTAINED PRIORITY&nbsp;&nbsp;'+Math.floor(m.sustainedMs/1000)+' / '+Math.floor(cfg.sustainedMs/1000)+' SEC':'')+'<br>INTELLIGENCE INTEGRITY&nbsp;&nbsp;'+Math.round(integrity)+'%'+(tempestFailureReason?'<br>'+tempestFailureReason:'');
 $('#resultContinue').classList.toggle('hidden',!pass);$('#resultRetry').classList.toggle('hidden',pass);$('#campaignResult').classList.remove('hidden');outcomeFeedback(pass);cpTempestRefresh();ui(true);
}
function cpTempestObserve(t,now){
 if(!t||t.done)return;const inside=cpMapRadialDistance(A,t)<=cpEffectiveISRRadius();
 if(inside&&now-(t.tempestLastSample||0)>=2000){t.tempestLastSample=now;t.tempestObservationCount=(t.tempestObservationCount||0)+1;t.tempestHistory.push({at:now,x:t.x,y:t.y,ais:t.aisAvailable});if(t.tempestHistory.length>12)t.tempestHistory.shift();
  if(t.collectionEvidence&&(t.routeDeviation||t.identityDiscrepancy)&&t.tempestObservationCount>=2)tempestMissionStats.corroborated.add(t.id);
 }
 const age=now-(t.tempestSpawnAt||now);t.aisAvailable=(Math.floor(age/9000)%3)!==1&&!t.aisGapForced;
 if(age>t.priorityWindowMs){t.priorityWindowOpen=false;tempestExpired.add(t.id)}
}
function cpTempestTryAssociation(a,b){
 if(!a||!b||a===b||!a.collectionEvidence||!b.collectionEvidence||a.tempestObservationCount<2||b.tempestObservationCount<2||a.networkGroup!==b.networkGroup)return false;
 const x=a.id<b.id?a.id:b.id,y=a.id<b.id?b.id:a.id,key=x+'|'+y;
 if(tempestAssociationEdges.has(key)||cpTempestWouldCreateCycle(x,y,tempestAssociationEdges))return false;
 tempestAssociationEdges.add(key);rec('TEMPEST_ASSOCIATION',key+' // shared port / coordinated movement');return true;
}
function cpTempestPrioritize(){
 const t=sel;if(!running||!cpTempestId()||!['05-04','05-05'].includes(campaignMission)||!t?.maritime)return;
 if(!cpTempestPrioritySupported(t)||!t.priorityWindowOpen){cpTempestPenalty('Priority request lacks current corroborating intelligence or missed the identification window.');return}
 if(tempestPrioritized.has(t.id)){cpNotice('ALREADY PRIORITIZED',t.id+' // EXISTING SUPPORTED PRIORITY','intel');return}
 if(!t.highInterest){cpTempestPenalty('Benign or routine traffic cannot be elevated without supporting intelligence.');return}
 tempestPrioritized.add(t.id);tempestPrioritySince=performance.now();score+=15;rec('TEMPEST_PRIORITY',t.id+' // supported high-interest vessel');cpNotice('VESSEL PRIORITIZED',t.id+' // ISR + MOVEMENT HISTORY','intel');cpTempestCheck();ui(true);
}
function cpTempestPenalty(message){integrity=Math.max(0,integrity-12);tempestIntegrityPenalty+=12;score-=20;log('UNSUPPORTED MARITIME CLASSIFICATION // INTEGRITY -12');cpNotice('UNSUPPORTED CLASSIFICATION',message,'intel');if(ciEnforceTerrestrialIntegrity()){ui(true);return;}cpTempestCheck();ui(true)}
function cpTempestCampaignReset(){tempestAssociationEdges=new Set();tempestPrioritized=new Set();tempestExpired=new Set();tempestSustainedMs=0;tempestIntegrityPenalty=0;tempestFailureReason='';tempestMissionStats={corroborated:new Set(),benign:new Set()};tempestPrioritySince=0;}

function cpTempestVesselReset(){
 tempestVessels=[];tempestMissionContacts=[];tempestSpawned=0;tempestEvidence=0;
 const layer=document.getElementById('tempestTraffic');
 if(layer)layer.replaceChildren();
}

function cpTempestVesselInit(){
 cpTempestVesselReset();
 if(!cpTempestId()||activeOA!=='TEMPEST')return;

 const layer=document.getElementById('tempestTraffic');
 if(!layer)return;

 const profiles=[
  {kind:'COMMERCIAL',speed:13,truth:'FRIENDLY'},
  {kind:'FISHING',speed:8,truth:'NEUTRAL'},
  {kind:'UNIDENTIFIED',speed:11,truth:'IRREGULAR'},
  {kind:'COMMERCIAL',speed:15,truth:'FRIENDLY'}
 ];
 const ns='http://www.w3.org/2000/svg';

 TEMPEST_MARITIME_ROUTES.forEach((route,i)=>{
  if(route.points.length<2)return;
  const profile=profiles[i%profiles.length];
  const start=route.points[0];

  const el=document.createElementNS(ns,'g');
  el.setAttribute('class','tempest-vessel');
  el.innerHTML='<path class="hull" d="M 10 0 L 3 -4 L -9 -4 L -12 0 L -9 4 L 3 4 Z"></path><line class="heading" x1="10" y1="0" x2="16" y2="0"></line>';
  layer.appendChild(el);

  const vessel={
   id:'VES-'+String(i+1).padStart(2,'0'),
   kind:profile.kind,
   type:'UNKNOWN',
   route,
   x:start[0],
   y:start[1],
   next:1,
   direction:1,
   speed:profile.speed,
   heading:0,
   el
  };
  el.setAttribute('transform',`translate(${vessel.x} ${vessel.y})`);
  tempestVessels.push(vessel);
 });
}
function cpTempestTrackAt(x,y,truthValue,path,speed,idPrefix='UNK'){
  const previousLength=T.length;
  spawn(false);
  if(T.length<=previousLength)return null;
  const t=T[T.length-1];
  if(!t)return null;
  t.id=idPrefix+'-'+String(t.id.match(/\d+$/)?.[0]||tempestMissionContacts.length+1).padStart(3,'0');
  t.x=x;t.y=y;t.vx=0;t.vy=0;t.stationary=false;t.truth=truthValue;t.type='UNKNOWN';
  t.maritime=true;t.discoveryRequired=true;t.discovered=false;t.collectionEvidence=null;
  t.maritimePath=path;t.maritimeNext=1;t.maritimeSpeed=speed;
  cpTempestTrackSeed(t,tempestMissionContacts.length);
  tempestMissionContacts.push(t);
  return t;
}
function cpTempestMissionStart(){
  if(!cpTempestId()||activeOA!=='TEMPEST')return;
  tempestMissionContacts=[];tempestSpawned=0;tempestEvidence=0;cpTempestCampaignReset();
  tempestMissionStart=start;tempestLastFallback=0;
  for(let i=0;i<tempestVessels.length;i++){
    const vessel=tempestVessels[i],profile=[
      {truth:'FRIENDLY',speed:13},{truth:'NEUTRAL',speed:8},
      {truth:'IRREGULAR',speed:11},{truth:'FRIENDLY',speed:15}
    ][i];
    vessel.track=cpTempestTrackAt(vessel.x,vessel.y,profile.truth,vessel.route.points,profile.speed,'SHIP');
    if(vessel.track){vessel.track.vesselRef=vessel;vessel.track.networkGroup=['PORT-A','PORT-A','PORT-B','PORT-B'][i];vessel.track.highInterest=i===2;vessel.track.routeDeviation=i===2;vessel.track.identityDiscrepancy=i===2;vessel.track.aisAvailable=i%2===0;}
  }
}
function cpTempestCyberQuota(id){
  return ({
   '05-01':0,
   '05-02':2,
   '05-03':4,
   '05-04':6,
   '05-05':8
  })[id]||0;
 }
 function cpTempestScheduledContacts(id){
  return 8+cpTempestCyberQuota(id);
 }
 function cpTempestCyberEncounter(id,index,truthValue){
  if(truthValue!=='HOSTILE' ||
     !Number.isInteger(index) ||
     index<0)return false;

  const quota=cpTempestCyberQuota(id);
  if(quota===0)return false;

  const scheduled=cpTempestScheduledContacts(id);

  if(index<scheduled){
   return index<quota*2 && index%2===0;
  }

  const reinforcement=index-scheduled;
  const interval=({
   '05-02':8,
   '05-03':6,
   '05-04':4,
   '05-05':3
  })[id];

  return reinforcement%interval===0;
 }
 function cpTempestContactProfile(id,index){
  const profiles=[
   ['FRIENDLY',9],['NEUTRAL',8],
   ['IRREGULAR',12],['HOSTILE',10],
   ['FRIENDLY',11],['NEUTRAL',9],
   ['IRREGULAR',13],['HOSTILE',10]
  ];
  const quota=cpTempestCyberQuota(id);
  if(cpTempestCyberEncounter(id,index,'HOSTILE')){
   return ['HOSTILE',10];
  }
  const conventionalIndex=
   index-Math.min(quota,Math.ceil(index/2));
  return profiles[conventionalIndex%8];
 }
 function cpTempestArrivalSeconds(id,index){
  return (index+1)*(cpTempestCyberQuota(id)>0?5:10);
 }
function cpTempestSpawnAdditional(index){
  const [truthValue,speed]=
   cpTempestContactProfile(campaignMission,index);
  const route=TEMPEST_MARITIME_ROUTES[(index+1)%TEMPEST_MARITIME_ROUTES.length];
  const points=route.points.map(([x,y],i)=>[x+(i%2?0:((index%3)-1)*18),y+(i%2?((index%3)-1)*14:0)]);
  const path=index%2?points.slice().reverse():points;
  const first=path[0],track=cpTempestTrackAt(first[0],first[1],truthValue,path,speed,'UNK');
  if(track){track.cyberTrap=cpTempestCyberEncounter(campaignMission,index,truthValue);tempestSpawned++;rec('TEMPEST_ARRIVAL',`${track.id} // ${truthValue==='IRREGULAR'||truthValue==='HOSTILE'?'ANOMALOUS':'ROUTINE'} behavior`);}
}
function cpTempestAdvanceTrack(t,dt){
  const points=t.maritimePath;if(!points||points.length<2)return;
  let remaining=t.maritimeSpeed*dt;
  while(remaining>0){
    const target=points[t.maritimeNext],dx=target[0]-t.x,dy=target[1]-t.y,d=Math.hypot(dx,dy);
    if(d<.001){t.maritimeNext=(t.maritimeNext+1)%points.length;continue;}
    const step=Math.min(remaining,d);t.x+=dx/d*step;t.y+=dy/d*step;t.vx=dx/d*t.maritimeSpeed;t.vy=dy/d*t.maritimeSpeed;remaining-=step;
    if(step>=d-.001)t.maritimeNext=(t.maritimeNext+1)%points.length;
  }
}
function cpTempestRecordEvidence(t,source='ISR COLLECTION'){
 if(!t?.maritime||t.collectionEvidence)return;
 t.collectionEvidence={source,observations:t.tempestObservationCount||t.intel?.observations||0,at:performance.now()};tempestEvidence++;rec('TEMPEST_EVIDENCE',`${t.id} // ${source} // observations=${t.collectionEvidence.observations}`);
 if(campaignMission==='05-02'&&(t.routeDeviation||t.identityDiscrepancy)&&(t.tempestObservationCount||0)>=2)tempestMissionStats.corroborated.add(t.id);
 for(const other of tempestMissionContacts)if(other!==t)cpTempestTryAssociation(t,other);
 cpTempestCheck();ui(true);
}
function cpTempestMissionTick(dt,now){
  if(!cpTempestId()||activeOA!=='TEMPEST'||!running)return;
  const elapsed=(now-tempestMissionStart)/1000;
  const scheduled=cpTempestScheduledContacts(campaignMission);
  while(tempestSpawned<scheduled &&
        elapsed>=cpTempestArrivalSeconds(
         campaignMission,tempestSpawned
        )){
   const before=tempestSpawned;
   cpTempestSpawnAdditional(tempestSpawned);
   if(tempestSpawned===before)break;
   if(tempestSpawned===scheduled){
    tempestLastFallback=now;
   }
  }
  for(const t of tempestMissionContacts){
    if(t.done)continue;
    if(t.vesselRef){t.x=t.vesselRef.x;t.y=t.vesselRef.y;t.vx=Math.cos(t.vesselRef.heading*Math.PI/180)*t.vesselRef.speed;t.vy=Math.sin(t.vesselRef.heading*Math.PI/180)*t.vesselRef.speed;}
    else cpTempestAdvanceTrack(t,dt);
    if(!t.discovered&&cpMapRadialDistance(A,t)<=cpEffectiveISRRadius()){t.discovered=true;rec('TEMPEST_DISCOVERY',`${t.id} // ISR contact established`);}
    cpTempestObserve(t,now);
    if(t.collectionEvidence)for(const other of tempestMissionContacts)if(other!==t)cpTempestTryAssociation(t,other);
  }
  if(campaignMission==='05-05'&&tempestPrioritized.size>=3&&tempestPrioritySince){
    const requiredMs=TEMPEST_CAMPAIGN_OBJECTIVES['05-05'].sustainedMs;
    if(tempestSustainedMs<requiredMs&&Number.isFinite(dt)&&dt>0){
      const radius=cpEffectiveISRRadius();
      const covered=tempestMissionContacts.some(t=>
        t&&!t.done&&t.maritime&&tempestPrioritized.has(t.id)&&
        cpMapRadialDistance(A,t)<=radius
      );
      if(covered)tempestSustainedMs=Math.min(requiredMs,tempestSustainedMs+dt*1000);
    }
  }
  if(tempestSpawned>=scheduled &&
     now-tempestLastFallback>=10000 &&
     T.filter(t=>!t.done).length<parms().cap){
    const before=tempestSpawned;
    cpTempestSpawnAdditional(tempestSpawned);
    if(tempestSpawned>before)tempestLastFallback=now;
  }
  cpTempestCheck();
}
function cpTempestVesselTick(dt){
  if(!cpTempestId()||activeOA!=='TEMPEST')return;
  if(!Number.isFinite(dt)||dt<=0)return;

 for(const vessel of tempestVessels){
  const points=vessel.route.points;
  if(points.length<2)continue;

  let remaining=vessel.speed*dt;
  while(remaining>0){
   const target=points[vessel.next];
   const dx=target[0]-vessel.x;
   const dy=target[1]-vessel.y;
   const distance=Math.hypot(dx,dy);

   if(distance<=0.001){
    vessel.next+=vessel.direction;
   }else if(remaining<distance){
    vessel.x+=dx/distance*remaining;
    vessel.y+=dy/distance*remaining;
    vessel.heading=Math.atan2(dy,dx)*180/Math.PI;
    remaining=0;
   }else{
    vessel.x=target[0];
    vessel.y=target[1];
    vessel.heading=Math.atan2(dy,dx)*180/Math.PI;
    remaining-=distance;
    vessel.next+=vessel.direction;
   }

   if(vessel.next>=points.length||vessel.next<0){
    vessel.x=points[0][0];
    vessel.y=points[0][1];
    vessel.next=1;
    vessel.direction=1;
    vessel.heading=Math.atan2(
     points[1][1]-points[0][1],
     points[1][0]-points[0][0]
    )*180/Math.PI;
    remaining=0;
   }
  }

  if(vessel.track){vessel.track.vesselRef=vessel;}
  if(vessel.el){
   vessel.el.setAttribute('transform',
    `translate(${vessel.x} ${vessel.y}) rotate(${vessel.heading||0})`);
  }
 }
}
function cpTempestRoutePreview(){
 const layer=document.getElementById('tempestRouteOverlay');
 if(!layer)return;
 const visible=activeOA==='TEMPEST'&&devAccessActive();
 layer.setAttribute('visibility',visible?'visible':'hidden');
 if(!visible||layer.childElementCount)return;
 const routes=TEMPEST_MARITIME_ROUTES;
 const ns='http://www.w3.org/2000/svg';
 for(const route of routes){
  const path=document.createElementNS(ns,'polyline');
  path.setAttribute('points',route.points.map(p=>p.join(',')).join(' '));
  path.setAttribute('fill','none');
  path.setAttribute('stroke',route.color);
  path.setAttribute('stroke-width','3');
  path.setAttribute('stroke-dasharray','9 6');
  path.setAttribute('opacity','.9');
  layer.appendChild(path);
  route.points.forEach((p,i)=>{
   const marker=document.createElementNS(ns,'circle');
   marker.setAttribute('cx',p[0]);marker.setAttribute('cy',p[1]);
   marker.setAttribute('r','5');marker.setAttribute('fill',route.color);
   marker.setAttribute('stroke','#081219');marker.setAttribute('stroke-width','1.5');
   layer.appendChild(marker);
   const label=document.createElementNS(ns,'text');
   label.setAttribute('x',p[0]+8);label.setAttribute('y',p[1]-8);
   label.setAttribute('fill',route.color);label.setAttribute('font-size','11');
   label.setAttribute('font-weight','bold');
   label.textContent=route.name.split(' ').map(w=>w[0]).join('')+'-'+(i+1);
   layer.appendChild(label);
  });
 }
}
function cpTempestRaster(){const im=document.getElementById('tempestRaster');if(!im)return;if(activeOA!=='TEMPEST'){im.setAttribute('visibility','hidden');im.removeAttribute('href');return}im.removeAttribute('href');im.setAttribute('visibility','hidden')}
function cpSetOAVisual(oa){cpInvalidateVerdantAspect();const w=$('#mapWrap'),brand=document.querySelector('.brand-block small'),map=$('#map');if(!w)return;const retroDisplay=oa==='RETRO';activeOA=['VANTAGE','VERDANT','MIRAGE','TEMPEST','ARCTIC'].includes(oa)?oa:'KESTREL';['vantage','verdant','mirage','tempest','arctic'].forEach(k=>w.classList.toggle('oa-'+k,activeOA===k.toUpperCase()));if(map)map.setAttribute('preserveAspectRatio',activeOA==='VERDANT'?'none':'xMidYMid meet');if(brand)brand.textContent=retroDisplay?'v0.11.6.164 // OA RETRO // BLANK CANVAS // RETRO CONTACT IMMINENT':'v0.11.6.164 // OA '+(activeOA==='ARCTIC'?'POLARIS':activeOA)+' // GEOMETRIC GRID';initBlue();if(activeOA!=='MIRAGE'){if($('#mirageSites'))$('#mirageSites').textContent='';if($('#mirageTraffic'))$('#mirageTraffic').textContent='';if($('#miragePopulation'))$('#miragePopulation').textContent='';}cpVerdantRaster();cpTempestRaster();cpTempestRoutePreview();cpRenderStrategicPriorityNAI();cpRenderVerdantRoutes();requestAnimationFrame(()=>{window.ciPhysicalPhoneMapFit?.();cpVerdantHexAspect();requestAnimationFrame(()=>{window.ciPhysicalPhoneMapFit?.();cpVerdantHexAspect()})});}


function cpRefreshVerdant(){for(let n=1;n<=5;n++){const id='03-0'+n,b=$('#mission03'+String(n).padStart(2,'0')),st=$('#mission03'+String(n).padStart(2,'0')+'Status'),available=campaignMissionUnlocked(id),done=progressionComplete('ci-c03-0'+n+'-complete');if(b){b.disabled=!available;b.classList.toggle('available',available)}if(st)st.textContent=progressionStatusLabel('ci-c03-0'+n+'-complete',available,done)}}
function cpBrief0301(){if(!campaignMissionUnlocked('03-01'))return;$('#campaignMenu').classList.add('hidden');$('#briefing0301').classList.remove('hidden')}
function cpBrief0302(){if(!campaignMissionUnlocked('03-02'))return;$('#campaignMenu').classList.add('hidden');$('#briefing0302').classList.remove('hidden')}
function cpBrief0303(){if(!campaignMissionUnlocked('03-03'))return;$('#campaignMenu').classList.add('hidden');$('#briefing0303').classList.remove('hidden')}
function cpBrief0304(){if(!campaignMissionUnlocked('03-04'))return;$('#campaignMenu').classList.add('hidden');$('#briefing0304').classList.remove('hidden')}
function cpBrief0305(){if(!campaignMissionUnlocked('03-05'))return;$('#campaignMenu').classList.add('hidden');$('#briefing0305').classList.remove('hidden')}
const VERDANT_DEPLOY={
 '03-01':{oa:'VERDANT',isr:{x:450,y:610}},
 '03-02':{oa:'VERDANT',isr:{x:450,y:610}},
 '03-03':{oa:'VERDANT',isr:{x:450,y:610}},
 '03-04':{oa:'VERDANT',isr:{x:450,y:610}},
 '03-05':{oa:'VERDANT',isr:{x:450,y:610}}
};
function cpBegin0301(){if(!campaignMissionUnlocked('03-01'))return;missionTransition('03-01 // CORRIDORS','OA VERDANT // LOADING OPERATION',cpBegin0301Now)}
function cpBegin0302(){if(!campaignMissionUnlocked('03-02'))return;missionTransition('03-02 // PATTERN','OA VERDANT // LOADING OPERATION',cpBegin0302Now)}
function cpBegin0303(){if(!campaignMissionUnlocked('03-03'))return;missionTransition('03-03 // TRANSFER','OA VERDANT // LOADING OPERATION',cpBegin0303Now)}
function cpBegin0304(){if(!campaignMissionUnlocked('03-04'))return;missionTransition('03-04 // SIGNATURE','OA VERDANT // LOADING OPERATION',cpBegin0304Now)}
function cpBegin0305(){if(!campaignMissionUnlocked('03-05'))return;missionTransition('03-05 // INTERDICTION','OA VERDANT // LOADING OPERATION',cpBegin0305Now)}
function cpBeginVerdantNow(id){
  if(!campaignMissionUnlocked(id))return;
  const cfg=VERDANT_DEPLOY[id];if(!cfg)return;
 ciSelectMusicContext('campaign');musicSetMode('mission');campaignMenuOA=cfg.oa;campaignMission=id;campaignFinished=false;campaignCompromise=0;cpSetOAVisual(cfg.oa);
 cpHideCampaignOverlays();window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';
 deploy();last=performance.now();
}
function cpBegin0301Now(){cpBeginVerdantNow('03-01')}
function cpBegin0302Now(){cpBeginVerdantNow('03-02')}
function cpBegin0303Now(){cpBeginVerdantNow('03-03')}
function cpBegin0304Now(){cpBeginVerdantNow('03-04')}
function cpBegin0305Now(){cpBeginVerdantNow('03-05')}

const MIRAGE_MISSIONS={
 '04-01':{title:'INVENTORY',goals:[4,4,3],siteStart:'unassessed',trackStart:'unknown',anomalies:[]},
 '04-02':{title:'CAPACITY',goals:[3,5,2],siteStart:'characterized',trackStart:'unknown',anomalies:[]},
 '04-03':{title:'POSTURE',goals:[3,2,5],siteStart:'capability',trackStart:'resolved',anomalies:['UNK-006','UNK-008','UNK-009'],associations:{'UNK-006':'FAC-06','UNK-008':'FAC-07','UNK-009':'FAC-02'}},
 '04-04':{title:'INDICATIONS',goals:[3,2,6],siteStart:'capability',trackStart:'resolved',anomalies:['UNK-006','UNK-008','UNK-009'],associations:{'UNK-006':'FAC-06','UNK-008':'FAC-07','UNK-009':'FAC-02'},indicators:{'UNK-006':'LOGISTICS SURGE','UNK-008':'FORCE CONCENTRATION','UNK-009':'SUPPORT CONVERGENCE'}},
 '04-05':{title:'WARNING',goals:[3,2,6],siteStart:'capability',trackStart:'resolved',anomalies:['UNK-006','UNK-008','UNK-009'],associations:{'UNK-006':'FAC-06','UNK-008':'FAC-07','UNK-009':'FAC-02'},indicators:{'UNK-006':'LOGISTICS SURGE','UNK-008':'FORCE CONCENTRATION','UNK-009':'SUPPORT CONVERGENCE'}}
};
function mirageMissionConfig(){return MIRAGE_MISSIONS[campaignMission]||MIRAGE_MISSIONS['04-01']}
function mirageCorroborateObservedTrack(t){if(!t||!t.isAnomaly)return false;const m=mirageMissionConfig(),siteId=(m.associations||{})[t.id];if(!siteId)return false;const site=mirageSites.find(s=>s.id===siteId);if(!site||!site.capabilityAssessed)return false;if(campaignMission==='04-03'){t.corroborated=true;ciRadioCampaignMirage('corroborated',t.id);cpNotice('ANOMALY CORROBORATED',t.id+' ↔ '+siteId,'intel')}else if(/^04-0[45]$/.test(campaignMission||'')&&t.indicatorDeveloped){t.indicatorCorroborated=true;ciRadioCampaignMirage('corroborated',t.id);cpNotice('INDICATOR CORROBORATED',t.indicator+' // '+t.id+' ↔ '+siteId,'intel')}return true}
const MIRAGE_COLLECT_MS=4200;
var mirageSites=[],mirageTraffic=[],mirageSiteSel=null,mirageTrafficSel=null,mirageLinks=new Set(),mirageEnding=false,mirageAssessment=null,mirageSelectedJudgment=null;
const MIRAGE_TRACK_TRUTH=['FRIENDLY','NEUTRAL','NEUTRAL','NEUTRAL','NEUTRAL','IRREGULAR','IRREGULAR','HOSTILE','HOSTILE','UNKNOWN'];
const MIRAGE_TRACK_ROUTES=[['N03','N02','N03','N04'],['N07','N06','N05','N04','N10','N09','N08'],['N07','N06','N07'],['N10','N04','N10'],['N02','N03','N04','N03','N02'],['N04','N10','N04'],['N11','N04','N11'],['N05','N04','N05'],['N05','N10','N05'],['N05','N06','N05']];
function mirageColor(t){return verdantTrafficColor(t)}
function mirageNetworkCount(){let n=0;for(const t of mirageTraffic){const sites=new Set();for(const k of mirageLinks){const [tid,sid]=k.split('@');if(tid===t.id&&mirageSites.find(s=>s.id===sid&&s.capabilityAssessed))sites.add(sid)}if(sites.size>=2)n++}return n}
function mirageMissionValues(){if(/^04-0[45]$/.test(campaignMission||''))return[mirageTraffic.filter(t=>t.indicatorDeveloped).length,mirageTraffic.filter(t=>t.indicatorCorroborated).length,mirageTraffic.filter(t=>t.postureObserved).length];if(campaignMission==='04-03')return[mirageTraffic.filter(t=>t.postureObserved&&t.isAnomaly).length,mirageTraffic.filter(t=>t.corroborated).length,mirageTraffic.filter(t=>t.postureObserved).length];if(campaignMission==='04-02')return[mirageSites.filter(s=>s.capabilityAssessed).length,mirageLinks.size,mirageNetworkCount()];return[mirageSites.filter(s=>s.characterized).length,mirageTraffic.filter(t=>t.type!=='UNKNOWN').length,mirageLinks.size]}
function mirageReset(){mirageSiteSel=null;mirageTrafficSel=null;mirageLinks.clear();mirageEnding=false;mirageAssessment=null;mirageSelectedJudgment=null;const mo=$("#mirageAssessmentOverlay");if(mo)mo.classList.add("hidden");const reopen=$("#mirageReopenAssessment");if(reopen)reopen.hidden=true;const submit=$("#mirageSubmitJudgment");if(submit)submit.disabled=true;const label=$("#mirageSelectedJudgment");if(label)label.textContent="ASSESSMENT // NOT SELECTED";["assessRoutine","assessElevated","assessWarning"].forEach(id=>{const el=$("#"+id);if(el)el.setAttribute("aria-pressed","false")});const ma=$('#mirageAssessment');if(ma)ma.hidden=true;const mes=$('#mirageEvidenceSummary');if(mes)mes.hidden=true;const sg=$('#mirageSites'),tg=$('#mirageTraffic'),pg=$('#miragePopulation');if(sg)sg.textContent='';if(tg)tg.textContent='';if(pg)pg.textContent='';mirageSites=[];mirageTraffic=[];const cfg=window.CP_MIRAGE_MAP;if(!cfg)return;
 for(const z of cfg.population||[]){const g=document.createElementNS(NS,'g');g.classList.add('mirage-pop-zone');g.innerHTML=`<rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8"></rect><text x="${z.x+5}" y="${z.y+13}">${z.id} // ${z.density}</text>`;pg?.appendChild(g)}
 for(const d of cfg.sites||[]){const mc=mirageMissionConfig(),site={...d,characterized:mc.siteStart!=='unassessed',capabilityAssessed:mc.siteStart==='capability',collectMs:0,collecting:false};const g=document.createElementNS(NS,'g');g.classList.add('mirage-site');g.setAttribute('transform',`translate(${site.x} ${site.y})`);g.innerHTML=`<circle class="mirage-site-hit" r="22"></circle><rect x="-9" y="-9" width="18" height="18"></rect><text x="15" y="4">${site.id}</text>`;sg?.appendChild(g);site.el=g;g.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();mirageSiteSel=site;mirageTrafficSel=null;sel=null;mirageSpot();ui(true)});mirageSites.push(site)}
 for(let i=0;i<10;i++){const route=MIRAGE_TRACK_ROUTES[i],a=cfg.nodes[route[0]],b=cfg.nodes[route[1]];const g=document.createElementNS(NS,'g');g.classList.add('mirage-mover');g.innerHTML='<circle class="mirage-mover-hit" r="16"></circle><g class="mirage-track-symbol"><circle r="8"></circle><line x1="0" y1="0" x2="14" y2="0"></line></g><text></text>';tg?.appendChild(g);const id='UNK-'+String(i+1).padStart(3,'0'),mc=mirageMissionConfig(),isAnomaly=mc.anomalies.includes(id),t={id,route,leg:0,t:((i*17)%70)/100,speed:(10+(i%4)*1.7)*(/^04-0[3-5]$/.test(campaignMission||'')&&isAnomaly?1.65:1),x:a[0],y:a[1],type:/^04-0[3-5]$/.test(campaignMission||'')?(MIRAGE_TRACK_TRUTH[i]==='UNKNOWN'?'NEUTRAL':MIRAGE_TRACK_TRUTH[i]):'UNKNOWN',truth:MIRAGE_TRACK_TRUTH[i],collectMs:0,collecting:false,el:g,lastSite:null,postureObserved:false,isAnomaly,corroborated:false,indicatorDeveloped:false,indicatorCorroborated:false,indicator:(mc.indicators||{})[id]||null,labelSlot:i%8};g.querySelector('text').textContent=t.id;g.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const p=point(e);let chosen=mirageTraffic.reduce((best,candidate)=>Math.hypot(candidate.x-p.x,candidate.y-p.y)<Math.hypot(best.x-p.x,best.y-p.y)?candidate:best,t),site=mirageSites.reduce((best,candidate)=>!best||Math.hypot(candidate.x-p.x,candidate.y-p.y)<Math.hypot(best.x-p.x,best.y-p.y)?candidate:best,null);if(site&&Math.hypot(site.x-p.x,site.y-p.y)<Math.hypot(chosen.x-p.x,chosen.y-p.y)){mirageSiteSel=site;mirageTrafficSel=null}else{mirageTrafficSel=chosen;mirageSiteSel=null}sel=null;mirageSpot();ui(true)});mirageTraffic.push(t)}mirageRender();mirageProgress();}
function mirageLayoutTrackLabels(){
 const occupied=[];const add=(x,y,w,h)=>occupied.push({x,y,w,h});
 for(const s of mirageSites)add(s.x+13,s.y-7,34,10);
 for(const z of window.CP_MIRAGE_MAP?.population||[])add(z.x+5,z.y+4,Math.max(40,(z.id+' // '+z.density).length*4.6),10);
 const offsets=[[14,-8],[-44,-8],[14,18],[-44,18],[-18,-18],[-18,28],[14,4],[-44,4]];
 const ordered=[...mirageTraffic].sort((a,b)=>(a===mirageTrafficSel?-1:0)-(b===mirageTrafficSel?-1:0));
 for(const t of ordered){
  const label=t.el?.querySelector('text');if(!label)continue;
  const w=Math.max(31,t.id.length*4.8),h=10,start=t.labelSlot??(Number(t.id.slice(-3))%offsets.length);let chosen=null;
  for(let step=0;step<offsets.length;step++){
   const slot=(start+step)%offsets.length,[dx,dy]=offsets[slot],box={x:t.x+dx,y:t.y+dy-8,w,h};
   box.x=Math.max(3,Math.min(897-w,box.x));box.y=Math.max(11,Math.min(639-h,box.y));
   if(occupied.every(o=>box.x+w+3<=o.x||o.x+o.w+3<=box.x||box.y+h+2<=o.y||o.y+o.h+2<=box.y)){chosen={slot,box,dx:box.x-t.x,dy:box.y-t.y+8};break}
  }
  if(!chosen){const slot=start,[dx,dy]=offsets[slot];chosen={slot,dx,dy,box:{x:t.x+dx,y:t.y+dy-8,w,h}}}
  t.labelSlot=chosen.slot;ciRenderAttribute(label,'x',chosen.dx);ciRenderAttribute(label,'y',chosen.dy);label.classList.toggle('selected',t===mirageTrafficSel);occupied.push(chosen.box);
 }
}
function mirageRender(){mirageLayoutTrackLabels();let touchRadius;for(const t of mirageTraffic){const hit=t.el?.querySelector('.mirage-mover-hit');if(hit){if(touchRadius===undefined)touchRadius=cpTouchRadius();ciRenderAttribute(hit,'r',String(touchRadius));}const c=mirageColor(t.type);if(t.el)ciRenderAttribute(t.el,'transform',`translate(${t.x} ${t.y})`);const symbol=t.el?.querySelector('.mirage-track-symbol');if(symbol)ciRenderAttribute(symbol,'transform',`rotate(${t.heading||0}) scale(1.5)`);if(t.el){t.el.style.color=c;t.el.classList.toggle('resolved',t.type!=='UNKNOWN');t.el.classList.toggle('observed',!!t.postureObserved&&t.type==='UNKNOWN');for(const type of ['friendly','neutral','irregular','hostile'])t.el.classList.toggle('classified-'+type,t.type===type.toUpperCase());t.el.classList.toggle('selected',t===mirageTrafficSel)}}for(const s of mirageSites){s.el?.classList.toggle('characterized',s.characterized);s.el?.classList.toggle('capability-assessed',s.capabilityAssessed)}}
function mirageTick(dt){if(!running||!/^04-0[1-5]$/.test(campaignMission||'')||activeOA!=='MIRAGE')return;const cfg=window.CP_MIRAGE_MAP;if(!cfg)return;for(const t of mirageTraffic){const a=cfg.nodes[t.route[t.leg]],b=cfg.nodes[t.route[(t.leg+1)%t.route.length]],d=Math.max(1,Math.hypot(b[0]-a[0],b[1]-a[1]));t.t+=t.speed*dt/d;if(t.t>=1){t.t=0;t.leg=(t.leg+1)%t.route.length}const p=cfg.nodes[t.route[t.leg]],q=cfg.nodes[t.route[(t.leg+1)%t.route.length]];t.x=p[0]+(q[0]-p[0])*t.t;t.y=p[1]+(q[1]-p[1])*t.t;t.heading=H(q[0]-p[0],q[1]-p[1]);let near=null,nd=1e9;for(const s of mirageSites){const dd=Math.hypot(t.x-s.x,t.y-s.y);if(dd<nd){nd=dd;near=s}}if(near&&nd<=42&&t.lastSite!==near.id){t.lastSite=near.id;if(near.characterized&&t.type!=='UNKNOWN'){const key=t.id+'@'+near.id;if(!mirageLinks.has(key)){mirageLinks.add(key);if(campaignMission==='04-03'&&t.postureObserved&&t.isAnomaly){t.corroborated=true;ciRadioCampaignMirage('corroborated',t.id);}if(/^04-0[45]$/.test(campaignMission||'')&&t.indicatorDeveloped&&t.isAnomaly){t.indicatorCorroborated=true;ciRadioCampaignMirage('corroborated',t.id);}cpNotice('LINK ESTABLISHED',t.id+' ↔ '+near.id,'intel');score+=20;mirageProgress()}}}else if(nd>65)t.lastSite=null}mirageRender();if(mirageSiteSel||mirageTrafficSel)mirageSpot()}
function mirageCollect(){const o=mirageSiteSel||mirageTrafficSel;if(!running||!o||o.collecting)return;const inside=Math.hypot(A.x-o.x,A.y-o.y)<=cpEffectiveISRRadius();if(!inside)return;const siteDone=mirageSiteSel&&(/^04-0[3-5]$/.test(campaignMission||'')?true:campaignMission==='04-02'?o.capabilityAssessed:o.characterized);const trackDone=mirageTrafficSel&&(/^04-0[3-5]$/.test(campaignMission||'')?o.postureObserved:o.type!=='UNKNOWN');if(siteDone||trackDone)return;stopCollect();col=o;o.collecting=true;ciRadioMissionCollection();ciRadioEvent('isrCollectionStart');const base=o.collectMs||0,st=performance.now();ci=setInterval(()=>{const covered=Math.hypot(A.x-o.x,A.y-o.y)<=cpEffectiveISRRadius();if(!covered){o.collectMs=Math.min(MIRAGE_COLLECT_MS,base+performance.now()-st);o.collecting=false;clearInterval(ci);ci=null;col=null;mirageSpot();ui(true);return}o.collectMs=Math.min(MIRAGE_COLLECT_MS,base+performance.now()-st);pct=Math.floor(o.collectMs/MIRAGE_COLLECT_MS*100);mirageSpot();ui();if(o.collectMs>=MIRAGE_COLLECT_MS){clearInterval(ci);ci=null;col=null;o.collecting=false;o.collectMs=0;if(mirageSiteSel){if(campaignMission==='04-02'){o.capabilityAssessed=true;cpNotice('CAPABILITY ASSESSED',o.id+' // '+(o.capability||'SUPPORT CAPACITY'),'intel')}else{o.characterized=true;cpNotice('SITE CHARACTERIZED',o.id+' // '+o.label,'intel')}}else{if(/^04-0[3-5]$/.test(campaignMission||'')){o.postureObserved=true;if(/^04-0[45]$/.test(campaignMission||'')&&o.indicator){o.indicatorDeveloped=true;ciRadioCampaignMirage('indicator',o.id);cpNotice('INDICATOR DEVELOPED',o.indicator+' // '+o.id,'intel');mirageCorroborateObservedTrack(o)}else{cpNotice(o.isAnomaly?'BASELINE DEVIATION':'BASELINE CONSISTENT',o.id+' // OBSERVATION COMPLETE','intel');mirageCorroborateObservedTrack(o)}}else{o.type=o.truth==='UNKNOWN'?'NEUTRAL':o.truth;cpNotice('TRACK RESOLVED',o.id+' // '+o.type,'intel')}}score+=25;sound('classify');ciRadioEvent('isrCollectionComplete');mirageRender();mirageProgress();mirageSpot();ui(true)}},80)}
function mirageSpot(){const o=mirageSiteSel||mirageTrafficSel,box=$('#spotReport');if(!box||!/^04-0[1-5]$/.test(campaignMission||'')||!o){if(box)box.hidden=true;return}if(box.hidden)box.hidden=false;const site=!!mirageSiteSel,done=site?(/^04-0[3-5]$/.test(campaignMission||'')?true:campaignMission==='04-02'?o.capabilityAssessed:o.characterized):(/^04-0[3-5]$/.test(campaignMission||'')?o.postureObserved:o.type!=='UNKNOWN'),inside=Math.hypot(A.x-o.x,A.y-o.y)<=cpEffectiveISRRadius();const spotColor=site?'#d6b47c':mirageColor(o.type);if(box.style.getPropertyValue('--spot-color')!==spotColor)box.style.setProperty('--spot-color',spotColor);ciRenderText($('#spotTitle'),'SPOT // '+o.id);if(!site&&/^04-0[3-5]$/.test(campaignMission||'')){ciRenderText($('#spotClass'),'CLASS // '+o.type);const label=campaignMission==='04-03'?'POSTURE':campaignMission==='04-04'?'INDICATION':'WARNING';ciRenderText($('#spotContext'),o.collecting?(label+' COLLECTION // '+Math.floor(o.collectMs/MIRAGE_COLLECT_MS*100)+'%'):o.postureObserved?(o.indicatorDeveloped?('INDICATOR // '+o.indicator+(o.indicatorCorroborated?' // CORROBORATED':'')):(campaignMission==='04-03'?('POSTURE // '+(o.isAnomaly?(o.corroborated?'BASELINE DEVIATION // CORROBORATED':'BASELINE DEVIATION'):'BASELINE CONSISTENT')):(label+' // NO CORROBORATED INDICATOR'))):(inside?label+' // NOT OBSERVED // RE-OBSERVE AVAILABLE':label+' // NOT OBSERVED // NO COVERAGE'))}else if(site&&campaignMission==='04-02'){ciRenderText($('#spotClass'),o.label);ciRenderText($('#spotContext'),o.collecting?('CAPABILITY COLLECTION // '+Math.floor(o.collectMs/MIRAGE_COLLECT_MS*100)+'%'):done?('CAPABILITY // '+(o.capability||'ASSESSED')):(inside?'ASSESS CAPABILITY // AVAILABLE':'ASSESS CAPABILITY // NO COVERAGE'))}else{ciRenderText($('#spotClass'),site?(done?o.label:'SITE // UNCHARACTERIZED'):(done?o.type:'UNKNOWN'));ciRenderText($('#spotContext'),o.collecting?('COLLECT // '+Math.floor(o.collectMs/MIRAGE_COLLECT_MS*100)+'%'):done?(site?'SITE // CHARACTERIZED':'TRACK // RESOLVED'):(inside?'COLLECT // AVAILABLE':'COLLECT // NO COVERAGE'))}}
function mirageDetail(){const o=mirageSiteSel||mirageTrafficSel;if(!o){updateSpotReport(null,false);$('#none').hidden=false;$('#detail').hidden=true;return}$('#none').hidden=true;$('#detail').hidden=false;const site=!!mirageSiteSel,done=site?(/^04-0[3-5]$/.test(campaignMission||'')?true:campaignMission==='04-02'?o.capabilityAssessed:o.characterized):(/^04-0[3-5]$/.test(campaignMission||'')?o.postureObserved:o.type!=='UNKNOWN'),inside=Math.hypot(A.x-o.x,A.y-o.y)<=cpEffectiveISRRadius();$('#tid').textContent=o.id;$('#type').textContent=site?(/^04-0[3-5]$/.test(campaignMission||'')?(o.capability||o.label):campaignMission==='04-02'?(done?(o.capability||'CAPABILITY ASSESSED'):o.label):(done?o.label:'UNCHARACTERIZED')):(/^04-0[3-5]$/.test(campaignMission||'')?o.type:(done?o.type:'UNKNOWN'));$('#motion').textContent=site?'FIXED':'MOBILE';$('#collect').hidden=false;$('#collect').textContent=/^04-0[3-5]$/.test(campaignMission||'')&&!site?(o.postureObserved?(campaignMission==='04-03'?'POSTURE OBSERVED':o.indicatorDeveloped?'INDICATOR DEVELOPED':'OBSERVATION COMPLETE'):inside?(o.collectMs?'RESUME RE-OBSERVE':'RE-OBSERVE '+(campaignMission==='04-03'?'POSTURE':campaignMission==='04-04'?'INDICATION':'WARNING')):'RE-OBSERVE // NO COVERAGE'):(done?'COLLECTION COMPLETE':inside?(o.collectMs?'RESUME COLLECT':(site&&campaignMission==='04-02'?'ASSESS CAPABILITY':'COLLECT')):'COLLECT // NO COVERAGE');$('#collect').disabled=!running||done||!inside||o.collecting;$('#prog').hidden=!o.collecting;$('#pct').textContent=Math.floor((o.collectMs||0)/MIRAGE_COLLECT_MS*100)+'%';$('#bar').style.width=Math.floor((o.collectMs||0)/MIRAGE_COLLECT_MS*100)+'%';$('#dec').hidden=true;mirageSpot()}
function mirageProgress(){if(!/^04-0[1-5]$/.test(campaignMission||''))return;const v=mirageMissionValues(),m=mirageMissionConfig();if(!mirageEnding&&v.every((x,i)=>x>=m.goals[i])){mirageEnding=true;ciRuntimeTimeout(()=>campaignMission==='04-01'?mirageFinish0401():campaignMission==='04-02'?mirageFinish0402():campaignMission==='04-03'?mirageFinish0403():campaignMission==='04-04'?mirageFinish0404():mirageWarningReady(),350)}ui(true)}
function mirageFinish0401(){const rk=$('#resultKicker');if(rk)rk.textContent='CAMPAIGN 04 // OA MIRAGE';campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;A.dest=null;A.mode='IDLE';campaignProgressionWrite('ci-c04-01-complete','1');cpRefreshMirage();const v=mirageMissionValues();$('#resultTitle').textContent='INVENTORY // MISSION COMPLETE';$('#resultBody').innerHTML='OA MIRAGE // 04-01 INVENTORY<br>OPERATING PICTURE ESTABLISHED<br><br>SITES // '+v[0]+' / 4<br>TRACKS // '+v[1]+' / 4<br>LINKS // '+v[2]+' / 3<br>SCORE // '+Math.max(0,Math.round(score));$('#resultContinue').classList.remove('hidden');$('#resultRetry').classList.add('hidden');$('#campaignResult').classList.remove('hidden');outcomeFeedback(true);ui(true)}
function mirageFinish0402(){const rk=$('#resultKicker');if(rk)rk.textContent='CAMPAIGN 04 // OA MIRAGE';campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;A.dest=null;A.mode='IDLE';campaignProgressionWrite('ci-c04-02-complete','1');cpRefreshMirage();const v=mirageMissionValues();$('#resultTitle').textContent='CAPACITY // MISSION COMPLETE';$('#resultBody').innerHTML='OA MIRAGE // 04-02 CAPACITY<br>NETWORK-ENABLED CAPABILITY ESTABLISHED<br><br>CAPABILITIES // '+v[0]+' / 3<br>LINKS // '+v[1]+' / 5<br>NETWORKS // '+v[2]+' / 2<br>SCORE // '+Math.max(0,Math.round(score));$('#resultContinue').classList.remove('hidden');$('#resultRetry').classList.add('hidden');$('#campaignResult').classList.remove('hidden');outcomeFeedback(true);ui(true)}
function mirageFinish0403(){const rk=$('#resultKicker');if(rk)rk.textContent='CAMPAIGN 04 // OA MIRAGE';campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;A.dest=null;A.mode='IDLE';campaignProgressionWrite('ci-c04-03-complete','1');cpRefreshMirage();const v=mirageMissionValues();$('#resultTitle').textContent='POSTURE // MISSION COMPLETE';$('#resultBody').innerHTML='OA MIRAGE // 04-03 POSTURE<br>BASELINE DEVIATIONS ESTABLISHED<br><br>ANOMALIES // '+v[0]+' / 3<br>CORROBORATED // '+v[1]+' / 2<br>TRACKS // '+v[2]+' / 5<br>SCORE // '+Math.max(0,Math.round(score));$('#resultContinue').classList.remove('hidden');$('#resultRetry').classList.add('hidden');$('#campaignResult').classList.remove('hidden');outcomeFeedback(true);ui(true)}
function mirageFinish0404(){const rk=$('#resultKicker');if(rk)rk.textContent='CAMPAIGN 04 // OA MIRAGE';campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;A.dest=null;A.mode='IDLE';campaignProgressionWrite('ci-c04-04-complete','1');cpRefreshMirage();const v=mirageMissionValues();$('#resultTitle').textContent='INDICATIONS // MISSION COMPLETE';$('#resultBody').innerHTML='OA MIRAGE // 04-04 INDICATIONS<br>CORRELATED INDICATORS DEVELOPED<br><br>INDICATORS // '+v[0]+' / 3<br>CORROBORATED // '+v[1]+' / 2<br>TRACKS // '+v[2]+' / 6<br>SCORE // '+Math.max(0,Math.round(score));$('#resultContinue').classList.remove('hidden');$('#resultRetry').classList.add('hidden');$('#campaignResult').classList.remove('hidden');outcomeFeedback(true);ui(true)}
function mirageAssessmentReady(){if(campaignMission!=='04-05'||campaignFinished||mirageAssessment)return false;const v=mirageMissionValues(),m=mirageMissionConfig();return v.every((x,i)=>x>=m.goals[i])}
function mirageShowAssessment(){if(!mirageAssessmentReady())return;const a=$('#mirageAssessment');if(a)a.hidden=false;const summary=$('#mirageEvidenceSummary');if(summary)summary.hidden=false;const v=mirageMissionValues();const metrics=$('#mirageReportMetrics');if(metrics)metrics.textContent='INDICATORS // '+v[0]+' / 3\nCORROBORATED // '+v[1]+' / 2\nTRACKS OBSERVED // '+v[2]+' / 6';const evidence=mirageTraffic.filter(t=>t.indicatorDeveloped&&t.indicator).slice(0,3);['mirageEvidence1','mirageEvidence2','mirageEvidence3'].forEach((id,i)=>{const el=$('#'+id),t=evidence[i];if(el)el.textContent=t?(t.id+' // '+t.indicator+' // '+(t.indicatorCorroborated?'CORROBORATED':'OBSERVED')+(t.indicatorCorroborated?' // '+((mirageMissionConfig().associations||{})[t.id]||'ASSOCIATED SITE'):'')):'INDICATOR // PENDING'});const overlay=$('#mirageAssessmentOverlay');if(overlay)overlay.classList.remove('hidden');ui(true)}
function mirageWarningReady(){if(!mirageAssessmentReady())return;ciRadioMissionPrimary();mirageEnding=true;const reopen=$('#mirageReopenAssessment');if(reopen)reopen.hidden=false;cpNotice('ASSESSMENT REQUIRED','MULTIPLE INDICATORS EXCEED BASELINE // ISSUE ANALYTIC JUDGMENT','intel');mirageShowAssessment()}
function mirageSelectJudgment(level){if(!mirageAssessmentReady()||!['ROUTINE','ELEVATED','WARNING'].includes(level))return;mirageSelectedJudgment=level;['ROUTINE','ELEVATED','WARNING'].forEach(x=>{const b=$('#assess'+x[0]+x.slice(1).toLowerCase());if(b)b.setAttribute('aria-pressed',String(x===level))});const label=$('#mirageSelectedJudgment');if(label)label.textContent='ASSESSMENT // '+level;const submit=$('#mirageSubmitJudgment');if(submit)submit.disabled=false}
function mirageCloseAssessment(){const overlay=$('#mirageAssessmentOverlay');if(overlay)overlay.classList.add('hidden')}
function mirageConfirmAssessment(){if(!mirageAssessmentReady()||!mirageSelectedJudgment)return;mirageSubmitAssessment(mirageSelectedJudgment)}
function mirageSubmitAssessment(level){if(!mirageAssessmentReady()||level!==mirageSelectedJudgment)return;mirageCloseAssessment();const reopen=$('#mirageReopenAssessment');if(reopen)reopen.hidden=true;mirageAssessment=level;ciRadioCampaignAssessment();const correct=level==='WARNING';score+=correct?100:-40;campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;A.dest=null;A.mode='IDLE';if(correct){campaignProgressionWrite('ci-c04-05-complete','1');progressionCollectUnlocks();}cpRefreshMirage();const v=mirageMissionValues();$('#mirageAssessment').hidden=true;const es=$('#mirageEvidenceSummary');if(es)es.hidden=true;const rk=$('#resultKicker');if(rk)rk.textContent='CAMPAIGN 04 // OA MIRAGE';$('#resultTitle').textContent=correct?'WARNING // CAMPAIGN COMPLETE':'WARNING // REASSESS';const reasoning=correct?'MULTIPLE INDEPENDENT INDICATORS, CORROBORATED INFRASTRUCTURE ASSOCIATIONS, AND DEPARTURE FROM ESTABLISHED BASELINE SUPPORT WARNING OF HOSTILE PREPARATION.':'ASSESSMENT NOT SUPPORTED. THREE INDEPENDENT INDICATORS EXCEED THE ESTABLISHED BASELINE AND TWO ARE CORROBORATED THROUGH ASSESSED INFRASTRUCTURE RELATIONSHIPS. THIS CONVERGENCE SUPPORTS WARNING RATHER THAN '+level+'.';$('#resultBody').innerHTML='OA MIRAGE // 04-05 WARNING<br>ASSESSMENT // '+level+'<br>CONFIDENCE // '+(correct?'HIGH':'LOW')+'<br><br>INDICATORS // '+v[0]+' / 3<br>CORROBORATED // '+v[1]+' / 2<br>TRACKS // '+v[2]+' / 6<br><br>'+reasoning+'<br>SCORE // '+Math.max(0,Math.round(score));$('#resultContinue').classList.toggle('hidden',!correct);$('#resultRetry').classList.toggle('hidden',correct);$('#campaignResult').classList.remove('hidden');outcomeFeedback(correct);ui(true)}
function cpRefreshMirage(){for(let n=1;n<=5;n++){const id='04-0'+n,done=progressionComplete('ci-c04-0'+n+'-complete'),available=campaignMissionUnlocked(id),st=$('#mission04'+String(n).padStart(2,'0')+'Status'),b=$('#mission04'+String(n).padStart(2,'0'));if(st)st.textContent=progressionStatusLabel('ci-c04-0'+n+'-complete',available,done);if(b){b.disabled=!available;b.classList.toggle('available',available)}}}
function cpBrief0401(){if(!campaignMissionUnlocked('04-01'))return;$('#campaignMenu').classList.add('hidden');$('#briefing0401').classList.remove('hidden')}
function cpBrief0402(){if(!campaignMissionUnlocked('04-02'))return;$('#campaignMenu').classList.add('hidden');$('#briefing0402').classList.remove('hidden')}
function cpBrief0403(){if(!campaignMissionUnlocked('04-03'))return;$('#campaignMenu').classList.add('hidden');$('#briefing0403').classList.remove('hidden')}
function cpBrief0404(){if(!campaignMissionUnlocked('04-04'))return;$('#campaignMenu').classList.add('hidden');$('#briefing0404').classList.remove('hidden')}
function cpBrief0405(){if(!campaignMissionUnlocked('04-05'))return;$('#campaignMenu').classList.add('hidden');$('#briefing0405').classList.remove('hidden')}
function cpBegin0401(){if(!campaignMissionUnlocked('04-01'))return;missionTransition('04-01 // INVENTORY','OA MIRAGE // LOADING OPERATION',cpBegin0401Now)}
function cpBegin0402(){if(!campaignMissionUnlocked('04-02'))return;missionTransition('04-02 // CAPACITY','OA MIRAGE // LOADING OPERATION',cpBegin0402Now)}
function cpBegin0403(){if(!campaignMissionUnlocked('04-03'))return;missionTransition('04-03 // POSTURE','OA MIRAGE // LOADING OPERATION',cpBegin0403Now)}
function cpBegin0404(){if(!campaignMissionUnlocked('04-04'))return;missionTransition('04-04 // INDICATIONS','OA MIRAGE // LOADING OPERATION',cpBegin0404Now)}
function cpBegin0405(){if(!campaignMissionUnlocked('04-05'))return;missionTransition('04-05 // WARNING','OA MIRAGE // LOADING OPERATION',cpBegin0405Now)}
function cpBeginMirageNow(id){if(!campaignMissionUnlocked(id))return;ciSelectMusicContext('campaign');musicSetMode('mission');campaignMenuOA='MIRAGE';campaignMission=id;campaignFinished=false;campaignCompromise=0;cpSetOAVisual('MIRAGE');cpHideCampaignOverlays();window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();last=performance.now()}
function cpBegin0401Now(){cpBeginMirageNow('04-01')}
function cpBegin0402Now(){cpBeginMirageNow('04-02')}
function cpBegin0403Now(){cpBeginMirageNow('04-03')}
function cpBegin0404Now(){cpBeginMirageNow('04-04')}
function cpBegin0405Now(){cpBeginMirageNow('04-05')}





function cpTempestUnlocked(id){return campaignMissionUnlocked(id)}
function cpTempestRefresh(){
 const pane=$('#campaignPaneTempest');if(!pane)return;
 const first=$('#mission0501Dev');if(first){const done=progressionComplete('ci-c05-01-complete'),available=cpTempestUnlocked('05-01');first.hidden=false;first.disabled=!available;first.classList.toggle('available',available);const s=first.querySelector('span');if(s)s.textContent=progressionStatusLabel('ci-c05-01-complete',available,done)}
 let list=pane.querySelector('.tempest-mission-list');if(!list){list=document.createElement('div');list.className='campaign-list c05-list tempest-mission-list';pane.appendChild(list)}
 if(first&&first.parentElement!==list)list.insertBefore(first,list.firstChild);
 ['05-02','05-03','05-04','05-05'].forEach((id,i)=>{let b=document.getElementById('mission'+id.replace('-',''));if(!b){b=document.createElement('button');b.type='button';b.id='mission'+id.replace('-','');b.className='mission-row';b.innerHTML='<b>'+id+' // '+TEMPEST_BRIEFS[id].title+'</b><span></span>';b.addEventListener('click',()=>cpTempestBrief(id));list.appendChild(b)}const available=cpTempestUnlocked(id),done=progressionComplete('ci-c05-'+id.slice(-2)+'-complete'),sp=b.querySelector('span');b.disabled=!available;b.classList.toggle('available',available);if(sp)sp.textContent=progressionStatusLabel('ci-c05-'+id.slice(-2)+'-complete',available,done)});
}
function cpTempestBrief(id){if(!cpTempestUnlocked(id))return;tempestBriefingMission=id;let o=$('#briefingTempest');if(!o){o=document.createElement('div');o.id='briefingTempest';o.className='gameoverlay ci-popup-overlay';o.innerHTML='<div class="menupanel briefingpanel briefingpanel-tempest ci-popup-panel ci-popup-structured ci-operational-popup"><div class="ci-popup-header ci-operational-header"><div class="menu-kicker">CAMPAIGN 05 // OA TEMPEST</div><div class="menu-title small" id="tempestBriefTitle"></div></div><div class="briefing-scroll ci-popup-body ci-operational-body" data-ci-menu-scroll><p class="brief-copy" id="tempestBriefCopy"></p><div class="objectives"><div>MISSION OBJECTIVES</div><div id="tempestBriefGoals"></div><div>EXECUTION GUIDANCE</div><p id="tempestBriefGuidance"></p></div></div><div class="briefing-actions ci-popup-footer ci-operational-footer"><button id="tempestBriefBegin" class="menu-primary">BEGIN OPERATION</button><button id="tempestBriefBack" class="menu-secondary active">BACK TO CAMPAIGN</button></div></div>';document.body.appendChild(o);$('#tempestBriefBegin').addEventListener('click',()=>cpBeginTempest(tempestBriefingMission));$('#tempestBriefBack').addEventListener('click',()=>{o.classList.add('hidden');$('#campaignMenu').classList.remove('hidden')})}
 const b=TEMPEST_BRIEFS[id];$('#tempestBriefTitle').textContent=id+' // '+b.title;$('#tempestBriefBegin').textContent=id==='05-05'?'BEGIN FINAL OPERATION':'BEGIN OPERATION';$('#tempestBriefCopy').textContent=b.brief;$('#tempestBriefGoals').innerHTML=b.goals.map(x=>'<p>'+x+'</p>').join('');$('#tempestBriefGuidance').textContent=b.guide;$('#campaignMenu').classList.add('hidden');o.classList.remove('hidden')
}function cpBeginTempest(id){if(!cpTempestUnlocked(id))return;missionTransition(id+' // '+TEMPEST_BRIEFS[id].title,'OA TEMPEST // LOADING OPERATION',()=>cpBeginTempestNow(id))}
function cpBeginTempestNow(id){if(!cpTempestUnlocked(id))return;ciSelectMusicContext('campaign');musicSetMode('mission');campaignMenuOA='TEMPEST';campaignMission=id;campaignIds=0;campaignCorrect=0;campaignThreatResolved=0;campaignNonThreatResolved=0;campaignCollectionInterrupted=0;campaignFinished=false;campaignCompromise=0;tempestFailureReason='';cpSetOAVisual('TEMPEST');cpHideCampaignOverlays();$('#briefingTempest')?.classList.add('hidden');window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();last=performance.now()}
/* CAMPAIGN 06 // POLARIS // FIVE-MISSION FIELDING */
const POLARIS_BRIEFS={
 '06-01':{title:'ICE WATCH',brief:'Initial reporting indicates unfamiliar movement across the POLARIS archipelago. Routine research, rescue, and supply activity remains active. Establish a clean baseline before elevating any contact.',goals:['Resolve 8 contacts correctly','Collect supporting ISR on 4 contacts','Maintain at least 80% intelligence integrity'],guide:'Move your aircraft near unknown contacts and use COLLECT. CLEAR legitimate research, rescue and supply traffic. INTERCEPT confirmed threats.'},
 '06-02':{title:'DRIFT SIGNATURE',brief:'The baseline shows recurrent movement around the island corridors. Determine which contacts follow established patterns and which depart from them.',goals:['Resolve 9 contacts correctly','Re-observe 4 contacts after they leave ISR coverage','Maintain at least 80% intelligence integrity'],guide:'Observe a contact, allow it to leave sensor coverage, then return to observe it again before clearing or intercepting.'},
 '06-03':{title:'RELAY SILENCE',brief:'Several remote relay sites report intermittent traffic and unexplained signal loss. Correlate independently observed contacts with the sites before drawing conclusions.',goals:['Resolve 9 contacts correctly','Establish 3 evidence-supported relay associations','Maintain at least 80% intelligence integrity'],guide:'Find contacts near blue relay sites. Observe the same contact near the same site at least twice, then COLLECT and correctly resolve it.'},
 '06-04':{title:'POLAR WINDOW',brief:'Polar communications alternate between a clear satellite look window and a predictable signal shadow. Evidence gathered during a clear window is required to establish the northern route picture.',goals:['Resolve 10 contacts correctly','Collect evidence from 5 contacts during clear windows','Maintain at least 80% intelligence integrity'],guide:'Watch the window countdown above the map. Complete COLLECT on different contacts during the 40-second CLEAR WINDOW. Use the 20-second SIGNAL SHADOW to reposition your aircraft.'},
 '06-05':{title:'NORTH PASSAGE',brief:'Integrate the POLARIS picture across research, rescue, supply, and unidentified movement. Establish which contacts support the remote relay network while preserving legitimate activity.',goals:['Resolve 12 contacts correctly','Collect evidence from 8 distinct contacts','Establish 2 evidence-supported relay associations','Maintain at least 80% intelligence integrity'],guide:'COLLECT different contacts. Observe contacts near the same blue relay site at least twice before correctly clearing or intercepting them. Watch the relay and evidence counters.'}
};
const POLARIS_OBJECTIVES={
 '06-01':{resolve:8,metric:'evidence',metricLabel:'EVIDENCE',metricTarget:4,third:'integrity',thirdLabel:'INTEGRITY'},
 '06-02':{resolve:9,metric:'reobserved',metricLabel:'REOBSERVE',metricTarget:4,third:'integrity',thirdLabel:'INTEGRITY'},
 '06-03':{resolve:9,metric:'relay',metricLabel:'RELAY LINK',metricTarget:3,third:'integrity',thirdLabel:'INTEGRITY',thirdTarget:80},
 '06-04':{resolve:10,metric:'clearEvidence',metricLabel:'CLEAR EVIDENCE',metricTarget:5,third:'integrity',thirdLabel:'INTEGRITY'},
 '06-05':{resolve:12,metric:'evidence',metricLabel:'EVIDENCE',metricTarget:8,third:'relay',thirdLabel:'RELAY LINK',thirdTarget:2}
};
let polarisEvidence=new Set(),polarisClearEvidence=new Set(),polarisRepeatTracks=new Set(),polarisRelayLinks=new Set(),polarisLastWindowState=null,polarisBriefingMission='';
function cpPolarisId(id=campaignMission){return /^06-0[1-5]$/.test(id||'')}
function cpPolarisCyberEncounter(id,truthValue,roll){
 if(!cpPolarisId(id))return false;
 if(truthValue!=='HOSTILE'&&truthValue!=='IRREGULAR')return false;
 const rates={'06-01':.30,'06-02':.40,'06-03':.50,'06-04':.60,'06-05':.70};
 const value=roll===undefined?Math.random():roll;
 return Number.isFinite(value)&&value>=0&&value<rates[id];
}
function cpPolarisUnlocked(id){return campaignMissionUnlocked(id)}
function cpPolarisReset(){polarisEvidence=new Set();polarisClearEvidence=new Set();polarisRepeatTracks=new Set();polarisRelayLinks=new Set();polarisLastWindowState=null}
function cpPolarisWindowOpen(now=performance.now()){const elapsed=Math.max(0,(now-start)/1000);return elapsed%60<40}
function cpPolarisMetricValue(id=campaignMission){if(id==='06-01')return polarisEvidence.size;if(id==='06-02')return polarisRepeatTracks.size;if(id==='06-03')return polarisRelayLinks.size;if(id==='06-04')return polarisClearEvidence.size;if(id==='06-05')return polarisEvidence.size;return 0}
function cpPolarisThirdValue(id=campaignMission){return id==='06-05'?polarisRelayLinks.size:integrity}
function cpPolarisCounts(){return {resolved:campaignCorrect,evidence:polarisEvidence.size,clearEvidence:polarisClearEvidence.size,reobserved:polarisRepeatTracks.size,relay:polarisRelayLinks.size,integrity}}
function cpPolarisObjectiveExtra(){const host=$('#objectiveTracker');if(!host)return;host.classList.toggle('has-inline-extra',['05-04','05-05','06-04'].includes(campaignMission));let chip=$('#polarisObjectiveExtra');if(!chip){chip=document.createElement('span');chip.id='polarisObjectiveExtra';chip.className='objective-chip campaign-inline-objective';chip.innerHTML='<em></em><b></b>';host.appendChild(chip)}const show=campaignMission==='06-04';chip.hidden=!show;if(!show)return;const elapsed=Math.max(0,(performance.now()-start)/1000),within=elapsed%60,open=within<40,remaining=Math.ceil(open?40-within:60-within),label=chip.querySelector('em'),value=chip.querySelector('b');label.textContent='WINDOW';value.textContent=(open?'CLEAR ':'SHADOW ')+String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');chip.title=open?'Polar satellite look window is clear':'Polar signal shadow: reposition ISR';chip.classList.toggle('window-shadow',!open)}function cpPolarisWindowTick(now){if(campaignMission!=='06-04'||!running)return;const open=cpPolarisWindowOpen(now);if(polarisLastWindowState===null){polarisLastWindowState=open;banner(open?'POLAR WINDOW // CLEAR':'POLAR SIGNAL SHADOW',1100);return}if(open!==polarisLastWindowState){polarisLastWindowState=open;const message=open?'POLAR WINDOW // CLEAR':'POLAR SIGNAL SHADOW // REPOSITION ISR';banner(message,1300);log(message);sound('level')}}
function cpPolarisRecordEvidence(t,source='ISR COLLECTION'){if(!cpPolarisId()||!t)return;const before=polarisEvidence.size;polarisEvidence.add(t.id);if(campaignMission==='06-04'&&cpPolarisWindowOpen())polarisClearEvidence.add(t.id);if(polarisEvidence.size!==before)rec('POLARIS_EVIDENCE',t.id+' // '+source+(campaignMission==='06-04'&&cpPolarisWindowOpen()?' // CLEAR WINDOW':''));cpPolarisCheck();ui(true)}
function cpPolarisRecordObservation(t){if(!cpPolarisId()||!t?.intel)return;if(['06-02','06-05'].includes(campaignMission)&&t.intel.observations>=2){const before=polarisRepeatTracks.size;polarisRepeatTracks.add(t.id);if(polarisRepeatTracks.size!==before){cpNotice('POLAR TRACK REACQUIRED',t.id+' // REPEATED ISR HISTORY','intel');cpPolarisCheck()}}}
function cpPolarisRecordResolution(t,correct){if(!cpPolarisId()||!t||!correct)return;if(['06-03','06-05'].includes(campaignMission)&&t.intel?.observations>=2){Object.entries(t.intel.siteObs||{}).forEach(([site,count])=>{if(count>=2)polarisRelayLinks.add(t.id+'@'+site)})}cpPolarisCheck()}
function cpPolarisComplete(){const id=campaignMission,cfg=POLARIS_OBJECTIVES[id],m=cpPolarisCounts();return !!cfg&&m.resolved>=cfg.resolve&&cpPolarisMetricValue(id)>=cfg.metricTarget&&m.integrity>=80&&(cfg.third!=='relay'||m.relay>=cfg.thirdTarget)}
/* CI158 SHARED INTELLIGENCE INTEGRITY */
const CI_MIN_OPERATIONAL_INTEGRITY=65;
function ciIntelligenceIntegrityFailed(value){
    return Number.isFinite(value) &&
        Math.round(value)<CI_MIN_OPERATIONAL_INTEGRITY;
}
/* CI158 TERRESTRIAL INTEGRITY ENFORCEMENT */
function ciEnforceTerrestrialIntegrity(){
    if(!running||campaignFinished)return false;
    if(!ciIntelligenceIntegrityFailed(integrity))return false;
    if(campaignMission==="ARCADE"){
        arcadeFinish("INTELLIGENCE FAILURE");
        return true;
    }
    if(!/^0[1-6]-0[1-5]$/.test(campaignMission||""))return false;
    campaignFinished=true;
    running=false;
    stopCollect();
    window.CP_MENU=true;
    const reason="INTELLIGENCE FAILURE // BELOW 65%";
    $("#resultTitle").textContent="INTELLIGENCE FAILURE";
    $("#resultBody").textContent=reason+" // ACTUAL "+Math.round(integrity)+"%";
    $("#resultContinue").classList.add("hidden");
    $("#resultRetry").classList.remove("hidden");
    $("#campaignResult").classList.remove("hidden");
    outcomeFeedback(false);
    $("#resultTitle").textContent="INTELLIGENCE FAILURE";
    /* Integrity details are rendered by the structured AAR. */
    log(reason);
    return true;
}
/* END CI158 TERRESTRIAL INTEGRITY ENFORCEMENT */

/* END CI158 SHARED INTELLIGENCE INTEGRITY */

function cpPolarisCheck(){if(!cpPolarisId()||campaignFinished)return;if(ciIntelligenceIntegrityFailed(integrity)){cpPolarisFinish(false,'INTELLIGENCE FAILURE // BELOW 65%');return}if(cpPolarisComplete())cpPolarisFinish(true,'')}
function cpPolarisFinish(pass,reason=''){
 if(campaignFinished)return;const id=campaignMission,brief=POLARIS_BRIEFS[id],cfg=POLARIS_OBJECTIVES[id],m=cpPolarisCounts();
 campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;A.dest=null;A.mode='IDLE';campaignMenuOA='ARCTIC';
 if(pass){campaignProgressionWrite('ci-c06-'+id.slice(-2)+'-complete','1');if(id==='06-05')progressionCollectUnlocks()}
 const rk=$('#resultKicker');if(rk)rk.textContent='CAMPAIGN 06 // OA POLARIS';
 $('#resultTitle').textContent=pass?brief.title+' // MISSION COMPLETE':brief.title+' // OBJECTIVES INCOMPLETE';
 const relayTarget=cfg.metric==='relay'?cfg.metricTarget:(cfg.third==='relay'?cfg.thirdTarget:0);
 $('#resultBody').innerHTML='OA POLARIS // '+id+' '+brief.title+'<br><br>CONTACTS RESOLVED&nbsp;&nbsp;'+m.resolved+' / '+cfg.resolve+'<br>UNIQUE EVIDENCE&nbsp;&nbsp;&nbsp;&nbsp;'+m.evidence+(cfg.metric==='evidence'?' / '+cfg.metricTarget:'')+(cfg.metric==='clearEvidence'?'<br>CLEAR-WINDOW EVIDENCE&nbsp;'+m.clearEvidence+' / '+cfg.metricTarget:'')+(cfg.metric==='reobserved'?'<br>REOBSERVED TRACKS&nbsp;&nbsp;&nbsp;'+m.reobserved+' / '+cfg.metricTarget:'')+(relayTarget?'<br>RELAY ASSOCIATIONS&nbsp;&nbsp;'+m.relay+' / '+relayTarget:'')+'<br>INTELLIGENCE INTEGRITY&nbsp;'+Math.round(m.integrity)+'%'+(reason?'<br>'+reason:'');
 $('#resultContinue').classList.toggle('hidden',!pass);$('#resultRetry').classList.toggle('hidden',pass);$('#campaignResult').classList.remove('hidden');outcomeFeedback(pass);cpPolarisRefresh();ui(true);
}
function cpPolarisRefresh(){const pane=$('#campaignPaneArctic');if(!pane)return;let list=pane.querySelector('.polaris-mission-list');if(!list){list=document.createElement('div');list.className='campaign-list c06-list polaris-mission-list';pane.appendChild(list)}Object.keys(POLARIS_BRIEFS).forEach(id=>{let b=document.getElementById('mission'+id.replace('-',''));if(!b){b=document.createElement('button');b.type='button';b.id='mission'+id.replace('-','');b.className='mission-row';b.innerHTML='<b>'+id+' // '+POLARIS_BRIEFS[id].title+'</b><span></span>';b.addEventListener('click',()=>cpPolarisBrief(id));list.appendChild(b)}const available=cpPolarisUnlocked(id),done=progressionComplete('ci-c06-'+id.slice(-2)+'-complete'),s=b.querySelector('span');b.disabled=!available;b.classList.toggle('available',available);if(s)s.textContent=progressionStatusLabel('ci-c06-'+id.slice(-2)+'-complete',available,done)})}
function cpPolarisBrief(id){if(!cpPolarisUnlocked(id))return;polarisBriefingMission=id;let o=$('#briefingPolaris');if(!o){o=document.createElement('div');o.id='briefingPolaris';o.className='gameoverlay ci-popup-overlay hidden';o.innerHTML='<div class="menupanel briefingpanel briefingpanel-polaris ci-popup-panel ci-popup-structured ci-operational-popup"><div class="ci-popup-header ci-operational-header"><div class="menu-kicker">CAMPAIGN 06 // OA POLARIS</div><div class="menu-title small" id="polarisBriefTitle"></div></div><div class="briefing-scroll ci-popup-body ci-operational-body" data-ci-menu-scroll><p class="brief-copy" id="polarisBriefCopy"></p><div class="objectives"><div>MISSION OBJECTIVES</div><div id="polarisBriefGoals"></div><div>EXECUTION GUIDANCE</div><p id="polarisBriefGuidance"></p></div></div><div class="briefing-actions ci-popup-footer ci-operational-footer"><button id="polarisBriefBegin" class="menu-primary">BEGIN OPERATION</button><button id="polarisBriefBack" class="menu-secondary active">BACK TO CAMPAIGN</button></div></div>';document.body.appendChild(o);$('#polarisBriefBegin').addEventListener('click',()=>cpPolarisBegin(polarisBriefingMission));$('#polarisBriefBack').addEventListener('click',()=>{o.classList.add('hidden');$('#campaignMenu').classList.remove('hidden')})}const b=POLARIS_BRIEFS[id];$('#polarisBriefTitle').textContent=id+' // '+b.title;$('#polarisBriefBegin').textContent=id==='06-05'?'BEGIN FINAL OPERATION':'BEGIN OPERATION';$('#polarisBriefCopy').textContent=b.brief;$('#polarisBriefGoals').innerHTML=b.goals.map(x=>'<p>'+x+'</p>').join('');$('#polarisBriefGuidance').textContent=b.guide;$('#campaignMenu').classList.add('hidden');o.classList.remove('hidden')}
function cpPolarisBegin(id){if(!cpPolarisUnlocked(id))return;missionTransition(id+' // '+POLARIS_BRIEFS[id].title,'OA POLARIS // LOADING OPERATION',()=>cpPolarisBeginNow(id))}
function cpPolarisBeginNow(id){if(!cpPolarisUnlocked(id))return;ciSelectMusicContext('campaign');musicSetMode('mission');campaignMenuOA='ARCTIC';campaignMission=id;campaignIds=0;campaignCorrect=0;campaignThreatResolved=0;campaignNonThreatResolved=0;campaignCollectionInterrupted=0;campaignFinished=false;campaignCompromise=0;cpPolarisReset();cpSetOAVisual('ARCTIC');cpHideCampaignOverlays();$('#briefingPolaris')?.classList.add('hidden');window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();last=performance.now()}
$('#resultRetry')?.addEventListener('click',e=>{if(!cpPolarisId())return;e.preventDefault();e.stopImmediatePropagation();cpPolarisBegin(campaignMission)},true);
function cpHideCampaignOverlays(){['operationalReferenceMenu','campaignMenu','briefing0101','briefing0102','briefing0103','briefing0104','briefing0105','briefing0301','briefing0302','briefing0303','briefing0304','briefing0305','briefing0401','briefing0402','briefing0403','briefing0404','briefing0405','briefingTempest','briefingPolaris','briefing0701','campaignResult'].forEach(id=>$('#'+id)?.classList.add('hidden'))}
let campaignMenuOA='KESTREL';function refreshCampaignOAClassification(now=performance.now()){
 const areas={
  KESTREL:{num:'01',name:'KESTREL',theme:'FOUNDATION',pane:'campaignPaneKestrel'},
  VANTAGE:{num:'02',name:'VANTAGE',theme:'NETWORK',pane:'campaignPaneVantage'},
  VERDANT:{num:'03',name:'VERDANT',theme:'PATTERN OF LIFE',pane:'campaignPaneVerdant'},
  MIRAGE:{num:'04',name:'MIRAGE',theme:'CAPABILITY',pane:'campaignPaneMirage'},
  TEMPEST:{num:'05',name:'TEMPEST',theme:'FOUNDATION',pane:'campaignPaneTempest'},
  ARCTIC:{num:'06',name:'POLARIS',theme:'NORTHERN APPROACHES',pane:'campaignPaneArctic'}
 };
 const keep=(el)=>{if(!el)return '';if(!el.dataset.ciIdentityText)el.dataset.ciIdentityText=el.textContent;return el.dataset.ciIdentityText;};
 Object.entries(areas).forEach(([oa,cfg])=>{
  const classified=!globalOAIdentityRevealed(oa),mask=classified?homeOAScrambledName(oa,now):'';
  const tab=document.querySelector('[data-campaign-oa="'+oa+'"]');
  const tabName=tab?.querySelector('b'),tabTheme=tab?.querySelector('span');
  if(tab){tab.classList.toggle('oa-classified',classified);tab.classList.toggle('oa-revealed',!classified);tab.classList.toggle('oa-scrambling',classified&&mask.includes('[')&&!mask.includes('[REDACTED]'));}
  if(tabName){const original=keep(tabName);tabName.textContent=classified?cfg.num+' // '+mask:original;}
  if(tabTheme){const original=keep(tabTheme);tabTheme.textContent=classified?mask:original;tabTheme.classList.toggle('oa-classified',classified);tabTheme.classList.toggle('oa-scrambling',classified&&mask.includes('[')&&!mask.includes('[REDACTED]'));}
  const pane=document.getElementById(cfg.pane);if(!pane)return;
  const heading=pane.querySelector('.campaign-section-title');
  if(heading){keep(heading);heading.textContent=classified?'CAMPAIGN '+cfg.num+' // OA '+mask+' // '+mask:heading.dataset.ciIdentityText;heading.classList.toggle('oa-classified',classified);heading.classList.toggle('oa-scrambling',classified&&mask.includes('[')&&!mask.includes('[REDACTED]'));}
  pane.querySelectorAll('.mission-row b').forEach(label=>{
   const original=keep(label),prefix=(original.match(/^\s*\d{2}-\d{2}\s*\/\/\s*/) || [''])[0];
   label.textContent=classified?prefix+mask:original;
   label.classList.toggle('oa-classified',classified);
   label.classList.toggle('oa-scrambling',classified&&mask.includes('[')&&!mask.includes('[REDACTED]'));
  });
 });
}
function selectCampaignOA(oa){if(oa==='ECLIPSE'&&!ciEclipseMissionAvailability().campaign)return;campaignMenuOA=['VANTAGE','VERDANT','MIRAGE','TEMPEST','ARCTIC','ECLIPSE'].includes(oa)?oa:'KESTREL';document.querySelectorAll('[data-campaign-oa]').forEach(b=>b.classList.toggle('selected',b.dataset.campaignOa===campaignMenuOA));$('#campaignPaneKestrel')?.classList.toggle('hidden',campaignMenuOA!=='KESTREL');$('#campaignPaneVantage')?.classList.toggle('hidden',campaignMenuOA!=='VANTAGE');$('#campaignPaneVerdant')?.classList.toggle('hidden',campaignMenuOA!=='VERDANT');$('#campaignPaneMirage')?.classList.toggle('hidden',campaignMenuOA!=='MIRAGE');$('#campaignPaneTempest')?.classList.toggle('hidden',campaignMenuOA!=='TEMPEST');$('#campaignPaneArctic')?.classList.toggle('hidden',campaignMenuOA!=='ARCTIC');$('#campaignPaneEclipse')?.classList.toggle('hidden',campaignMenuOA!=='ECLIPSE');const activeCampaignPane=document.querySelector('#campaignMenu .campaign-pane:not(.hidden)');if(activeCampaignPane)activeCampaignPane.scrollTop=0;cpTempestRefresh();cpPolarisRefresh();refreshCampaignOAClassification();ciEclipseRefreshCampaignIdentity()}
function cpCheck0501(){
 if(campaignMission!=='05-01'||campaignFinished)return;
 if(resolved>=10&&tempestEvidence>=8&&integrity>=80)cpFinish0501(true);
}
function cpFinish0501(pass){
 if(campaignFinished)return;
 campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;
 const rk=$('#resultKicker');if(rk)rk.textContent='CAMPAIGN 05 // OA TEMPEST';
 if(pass){campaignProgressionWrite('ci-c05-01-complete','1');}
 $('#resultTitle').textContent=pass?'SEA LANES PICTURE ESTABLISHED':'SEA LANES OBJECTIVES INCOMPLETE';
 $('#resultBody').innerHTML='OA TEMPEST // 05-01 SEA LANES<br><br>CONTACTS RESOLVED&nbsp;&nbsp;'+resolved+' / 10<br>COLLECTION EVIDENCE&nbsp;&nbsp;'+tempestEvidence+' / 8<br>INTELLIGENCE INTEGRITY&nbsp;&nbsp;'+Math.round(integrity)+'%<br>BENIGN / ANOMALOUS&nbsp;&nbsp;'+campaignNonThreatResolved+' / '+campaignThreatResolved;
 $('#resultContinue').classList.toggle('hidden',!pass);$('#resultRetry').classList.toggle('hidden',pass);$('#campaignResult').classList.remove('hidden');outcomeFeedback(pass);
}
function cpBegin0501(){
 if(!cpTempestUnlocked('05-01'))return;
 missionTransition('05-01 // SEA LANES','OA TEMPEST // LOADING OPERATION',cpBegin0501Now);
}
function cpBegin0501Now(){
 if(!cpTempestUnlocked('05-01'))return;
 ciSelectMusicContext('campaign');musicSetMode('mission');
 campaignMenuOA='TEMPEST';
 campaignMission='05-01';
 campaignIds=0;campaignCorrect=0;campaignThreatResolved=0;campaignNonThreatResolved=0;campaignCollectionInterrupted=0;campaignFinished=false;campaignCompromise=0;
 cpSetOAVisual('TEMPEST');
 cpHideCampaignOverlays();
 window.CP_MENU=false;
 window.CP_PAUSED=false;
 $('#startScreen').style.display='none';
 deploy();
 last=performance.now();
}
/* BEGIN CI158 SHARED CAMPAIGN IDENTITY */
function ciEclipseRefreshCampaignIdentity(){
    const available=ciEclipseMissionAvailability();
    const tab=document.querySelector(
        '[data-campaign-oa="ECLIPSE"]'
    );
    const mission=document.getElementById('mission0701');
    const status=document.getElementById('mission0701Status');

    if(tab){
        const title=tab.querySelector('b');
        const subtitle=tab.querySelector('span');

        if(title){
            title.textContent=available.campaign
                ?'07 // ECLIPSE'
                :'07 // '+String.fromCharCode(9608).repeat(7);
        }

        if(subtitle){
            subtitle.textContent=available.campaign
                ?'ORBITAL INTERCEPTION'
                :'SIGNAL REDACTED // ACCESS DENIED';
        }

        // Entry remains disabled until shared routing is wired.
        tab.disabled=!ciEclipseMissionAvailability().campaign;
        tab.setAttribute('aria-disabled',String(tab.disabled));
    }

    if(mission){
        mission.disabled=!available.campaign;
        mission.classList.toggle(
            'available',available.campaign
        );
        mission.classList.toggle(
            'complete',available.eclipseComplete
        );
    }

    if(status){
        status.textContent=available.eclipseComplete
            ?'COMPLETE // REPLAY'
            :available.campaign
            ?'AVAILABLE'
            :'LOCKED';
    }

    return available.campaign;
}
/* END CI158 SHARED CAMPAIGN IDENTITY */
function cpCampaignMenu(){ciNarrativeEndOperation();ciEclipseRefreshCampaignIdentity();ciRadioRetainTerminalTraffic();ciSelectMusicContext('strategic');ciCommendationAbandonOperation();ciRuntimeInvalidate();ciFirstVisitMark('campaign');progressionMarkRead('campaign');refreshProgressionBadges();['briefing0301','briefing0302','briefing0303','briefing0304','briefing0305','briefing0401','briefing0402','briefing0403','briefing0404','briefing0405','briefingPolaris'].forEach(id=>$('#'+id)?.classList.add('hidden'));cpSetOAVisual(campaignMenuOA);selectCampaignOA(campaignMenuOA);cpRefreshCampaign02();cpRefreshVerdant();cpRefreshMirage();cpTempestRefresh();cpPolarisRefresh();clearTutorialState();musicSetMode('menu');cpRefreshCampaign();window.CP_MENU=true;window.CP_PAUSED=false;running=false;stopCollect();$('#mainMenu').classList.add('hidden');$('#pauseMenu').classList.add('hidden');$('#briefing0101').classList.add('hidden');$('#briefing0102').classList.add('hidden');$('#briefing0103').classList.add('hidden');$('#briefing0104').classList.add('hidden');$('#briefing0105').classList.add('hidden');$('#campaignResult').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')}
function cpBrief0101(){$('#campaignMenu').classList.add('hidden');$('#briefing0101').classList.remove('hidden')}
function cpUnlocked0102(){
  if(devProgressionBypassActive())return true;
  const key='ci-c01-0102-unlocked';
  if(!devProgressionSimulationActive()&&!devProgressionBypassActive()&&sessionStorage.getItem(key)==='1'){localStorage.setItem(key,'1');return true}
  return progressionComplete(key);
}
function cpRefreshCampaign(){
 const missions=[
  ['0101',true,
   progressionComplete('ci-c01-01-complete')||
   progressionComplete('ci-c01-0102-unlocked')],

  ['0102',cpUnlocked0102(),
   progressionComplete('ci-c01-02-complete')||
   progressionComplete('ci-c01-0103-unlocked')],

  ['0103',cpUnlocked0103(),
   progressionComplete('ci-c01-03-complete')||
   progressionComplete('ci-c01-0104-unlocked')],

  ['0104',cpUnlocked0104(),
   progressionComplete('ci-c01-04-complete')||
   progressionComplete('ci-c01-0105-unlocked')],

  ['0105',cpUnlocked0105(),
   progressionComplete('ci-c01-complete')]
 ];

 missions.forEach(([n,available,done])=>{
  const b=$('#mission'+n);
  if(!b)return;

  const st=b.querySelector('span');

  b.disabled=!available;
  b.classList.toggle('available',available);

  if(st)st.textContent=progressionStatusLabel('ci-c01-'+n.slice(2)+'-complete',available,done);
 });
}
function cpBrief0102(){if(!campaignMissionUnlocked('01-02'))return;if(!cpUnlocked0102())return;$('#campaignMenu').classList.add('hidden');$('#briefing0102').classList.remove('hidden')}
function cpUnlocked0103(){return devProgressionBypassActive()||progressionComplete('ci-c01-0103-unlocked')}
function cpBrief0103(){if(!campaignMissionUnlocked('01-03'))return;if(!cpUnlocked0103())return;$('#campaignMenu').classList.add('hidden');$('#briefing0103').classList.remove('hidden')}
function cpUnlocked0104(){return devProgressionBypassActive()||progressionComplete('ci-c01-0104-unlocked')}
function cpBrief0104(){if(!campaignMissionUnlocked('01-04'))return;if(!cpUnlocked0104())return;$('#campaignMenu').classList.add('hidden');$('#briefing0104').classList.remove('hidden')}
function cpUnlocked0105(){return devProgressionBypassActive()||progressionComplete('ci-c01-0105-unlocked')}
function cpBrief0105(){if(!campaignMissionUnlocked('01-05'))return;if(!cpUnlocked0105())return;$('#campaignMenu').classList.add('hidden');$('#briefing0105').classList.remove('hidden')}
const tutorialIntelSeen=new Set();
function tutorialClearHighlights(){document.querySelectorAll('.training-target-highlight').forEach(el=>el.classList.remove('training-target-highlight'));$('#mapWrap')?.classList.remove('training-map-focus')}
function tutorialSetHighlights(step){tutorialClearHighlights();const controls={1:['asset','isrTask'],3:['collect'],4:['clear'],6:['passiveDeploy'],7:['passiveDeploy'],8:['ewoSweep'],9:['supplyUse'],11:['tutorialNext'],12:['tutorialNext']}[step]||[];controls.forEach(id=>$('#'+id)?.classList.add('training-target-highlight'));if(step===3)T.filter(t=>!t.done&&t.type==='UNKNOWN').forEach(t=>t.el?.classList.add('training-target-highlight'));if(step===2||step===7)$('#mapWrap')?.classList.add('training-map-focus');if(step===5)[['MITIGATE','intelMitigate'],['EXPLOIT','intelExploit'],['SUPPLY','intelSupply']].forEach(([kind,id])=>{if(!tutorialIntelSeen.has(kind))$('#'+id)?.classList.add('training-target-highlight')});if(step===9||step===10)document.querySelectorAll('#blueSites .training-degraded').forEach(el=>el.classList.add('training-target-highlight'))}
function clearTutorialState(){if(campaignMission==='TUTORIAL')passiveReset();tutorialStep=0;tutorialIntelSeen.clear();$("#mapWrap")?.classList.remove("training-intel-report");tutorialClearHighlights();const g=$('#tutorialGuide');if(g){g.classList.add('hidden');delete g.dataset.trainingStep}const n=$('#tutorialNext');if(n){n.textContent='CONTINUE';n.classList.add('hidden')} }
function missionTransition(title,sub,fn){ciRadioStop(true);ciCommendationAbandonOperation();const transitionGeneration=ciRuntimeInvalidate();clearTutorialState();document.querySelectorAll('.gameoverlay').forEach(el=>el.classList.add('hidden'));const m=$('#missionLoad');$('#missionLoadTitle').textContent=title||'OA KESTREL';$('#missionLoadSub').textContent=sub||'ESTABLISHING TACTICAL PICTURE';m.classList.remove('hidden');m.classList.add('show');window.CP_MENU=true;setTimeout(()=>{if(transitionGeneration!==ciRuntimeGeneration)return;m.classList.remove('show');m.classList.add('hidden');window.CP_MENU=false;fn()},3000)}
function trainingPrime(){passiveCredits=9999;ewoUses=0;supplyPackages=1;const d=B.slice(0,2);d.forEach(b=>{b.exposure=100;b.degraded=true;b.reconstituting=false;cpRenderBlueSite(b);b.el.classList.add('training-degraded')});campaignCompromise=cpCompromiseFloor();ui(true)}
function cpBegin0105(){if(!campaignMissionUnlocked('01-05'))return;missionTransition('01-05 // CONDITIONS SET','OA KESTREL // LOADING OPERATION',cpBegin0105Now)}
function cpBegin0105Now(){if(!campaignMissionUnlocked('01-05'))return;ciSelectMusicContext('campaign');musicSetMode('mission');campaignMission='01-05';campaignIds=0;campaignCorrect=0;campaignThreatResolved=0;campaignNonThreatResolved=0;campaignStationaryAssessed=0;campaignStationarySpawned=0;campaignProximityAssessed=0;campaignCollectionInterrupted=0;campaignCompromise=0;campaignFinished=false;cpIntelDropReset();cpHideCampaignOverlays();let w=$('#hostileCollectionWarning');if(w)w.classList.add('hidden');window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();last=performance.now()}
function cpBegin0104(){if(!campaignMissionUnlocked('01-04'))return;missionTransition('01-04 // CONTESTED','OA KESTREL // LOADING OPERATION',cpBegin0104Now)}
function cpBegin0104Now(){if(!campaignMissionUnlocked('01-04'))return;ciSelectMusicContext('campaign');musicSetMode('mission');campaignMission='01-04';campaignIds=0;campaignCorrect=0;campaignThreatResolved=0;campaignNonThreatResolved=0;campaignStationaryAssessed=0;campaignStationarySpawned=0;campaignProximityAssessed=0;campaignCollectionInterrupted=0;campaignCompromise=0;campaignFinished=false;cpIntelDropReset();cpHideCampaignOverlays();let w=$('#hostileCollectionWarning');if(w)w.classList.add('hidden');window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();last=performance.now()}

function cpBegin0103(){if(!campaignMissionUnlocked('01-03'))return;missionTransition('01-03 // INDICATORS','OA KESTREL // LOADING OPERATION',cpBegin0103Now)}
function cpBegin0103Now(){if(!campaignMissionUnlocked('01-03'))return;ciSelectMusicContext('campaign');musicSetMode('mission');campaignMission='01-03';campaignIds=0;campaignCorrect=0;campaignThreatResolved=0;campaignNonThreatResolved=0;campaignStationaryAssessed=0;campaignStationarySpawned=0;campaignProximityAssessed=0;campaignFinished=false;cpHideCampaignOverlays();window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();last=performance.now()}

function cpBegin0102(){if(!campaignMissionUnlocked('01-02'))return;missionTransition('01-02 // PATTERN','OA KESTREL // LOADING OPERATION',cpBegin0102Now)}
function cpBegin0102Now(){if(!campaignMissionUnlocked('01-02'))return;ciSelectMusicContext('campaign');musicSetMode('mission');campaignMission='01-02';campaignIds=0;campaignCorrect=0;campaignThreatResolved=0;campaignNonThreatResolved=0;campaignStationaryAssessed=0;campaignStationarySpawned=0;campaignFinished=false;cpHideCampaignOverlays();window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();last=performance.now()}

function cpBegin0101(){missionTransition('01-01 // ESTABLISH','OA KESTREL // LOADING OPERATION',cpBegin0101Now)}
function cpBegin0101Now(){ciSelectMusicContext('campaign');musicSetMode('mission');campaignMission='01-01';campaignIds=0;campaignCorrect=0;campaignThreatResolved=0;campaignNonThreatResolved=0;campaignFinished=false;cpHideCampaignOverlays();window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();last=performance.now()}
/* .155 Shared After-Action Report Foundation */

function ciAARNode(tag, className, text){
    const el=document.createElement(tag);
    if(className)el.className=className;
    if(text!==undefined&&text!==null)el.textContent=String(text);
    return el;
}

function ciAARSection(parent,title){
    const section=ciAARNode('section','ci-aar-section');
    section.appendChild(ciAARNode('h3','ci-aar-section-title',title));
    parent.appendChild(section);
    return section;
}

function ciAARMetric(label,value,state='neutral'){
    return {label,value:String(value),state};
}

function ciAARObjective(label,actual,target,options={}){
    const direction=options.direction||'minimum';
    const unit=options.unit||'';
    const met=direction==='below'?actual<target:actual>=target;
    const format=options.format||((value)=>String(value)+unit);
    const targetText=direction==='below'
        ?'BELOW '+format(target)
        :format(target)+' MINIMUM';

    return {
        label,
        actual:format(actual),
        target:targetText,
        met,
        advice:options.advice||''
    };
}

/* .155 Campaign AAR Objective Adapter */

function ciAARCampaignObjectives(id){
    const objectives=[];

    const add=(label,actual,target,options={})=>{
        if(!Number.isFinite(actual)||!Number.isFinite(target))return;
        objectives.push(ciAARObjective(label,actual,target,options));
    };

    if(id!==campaignMission)return objectives;

    const percent={
        unit:'%',
        format:value=>String(Math.round(value*100)/100)+'%',
        advice:'Identify contacts before selecting their disposition to preserve intelligence integrity.'
    };

    const resolveAdvice='Identify and correctly resolve additional contacts.';

    if(/^01-0[1-5]$/.test(id||'')){
        const targets={
            '01-01':10,
            '01-02':12,
            '01-03':14,
            '01-04':14,
            '01-05':16
        };

        add('Correct dispositions',campaignCorrect,targets[id],{
            advice:resolveAdvice
        });

        if(id==='01-02'){
            add('Stationary contacts assessed',campaignStationaryAssessed,4,{
                advice:'Locate and collect against additional stationary contacts.'
            });
        }

        if(id==='01-03'){
            add('Proximity contacts assessed',campaignProximityAssessed,5,{
                advice:'Collect against additional contacts near friendly sites.'
            });
        }

        if(id==='01-04'||id==='01-05'){
            add('Hostile collection interrupted',campaignCollectionInterrupted,id==='01-05'?5:4,{
                advice:'Prioritize hostile contacts collecting against friendly sites.'
            });

            add('OE compromise',campaignCompromise,id==='01-05'?50:60,{
                ...percent,
                direction:'below',
                advice:'Interrupt hostile collection and use available mitigation support.'
            });
        }

        add('Intelligence integrity',integrity,80,percent);
    }

    if(/^02-0[1-5]$/.test(id||'')){
        const s=campaign02Stats();

        const targets={
            '02-01':8,
            '02-02':10,
            '02-03':10,
            '02-04':12,
            '02-05':14
        };

        add('Correct dispositions',campaignCorrect,targets[id],{
            advice:resolveAdvice
        });

        if(id==='02-01'){
            add('Continuity tracks',s.continuity,4,{
                advice:'Allow observed contacts to leave sensor coverage, then reacquire them.'
            });
        }

        if(id==='02-02'){
            add('Recurring location patterns',s.patterns,3,{
                advice:'Re-observe known contacts near activity areas.'
            });
        }

        if(id==='02-03'){
            add('Association events',s.associations,3,{
                advice:'Observe groups of contacts together before resolving them.'
            });
        }

        if(id==='02-04'||id==='02-05'){
            add('Supported relationships',s.supported,3,{
                advice:'Maintain observation of affiliated contacts to develop relationships.'
            });

            add('Established networks',s.established,1,{
                advice:'Develop three supported relationships to establish the network.'
            });

            add('OE compromise',campaignCompromise,id==='02-05'?50:60,{
                ...percent,
                direction:'below',
                advice:'Control OE compromise through correct dispositions and available mitigation.'
            });
        }

        if(id==='02-05'){
            add('Intelligence integrity',integrity,80,percent);
        }
    }

    if(/^03-0[1-5]$/.test(id||'')){
        const config=VERDANT_MISSIONS[id];
        const values=verdantMissionValues(id);

        const labels={
            '03-01':['Routes confirmed','Traffic classified','Recurring movement'],
            '03-02':['Recurring movement','Anomalous movement','Traffic classified'],
            '03-03':['Recurring movement','Transfer relationships','Traffic classified'],
            '03-04':['Anomalous movement','Threat signatures','Traffic classified'],
            '03-05':['Actionable traffic','Legitimate traffic','Traffic classified']
        };

        const advice={
            '03-01':[
                'Observe traffic moving along additional routes.',
                'Collect against additional traffic contacts.',
                'Revisit known moving contacts.'
            ],
            '03-02':[
                'Revisit known contacts along their routes.',
                'Observe contacts displaying unusual movement.',
                'Classify additional traffic contacts.'
            ],
            '03-03':[
                'Develop recurring movement through repeated observations.',
                'Observe repeated movement between locations.',
                'Classify additional traffic contacts.'
            ],
            '03-04':[
                'Revisit contacts displaying unusual movement.',
                'Collect additional evidence against irregular or hostile traffic.',
                'Classify additional traffic contacts.'
            ],
            '03-05':[
                'Identify and intercept actionable hostile or irregular traffic.',
                'Correctly clear legitimate traffic.',
                'Classify additional traffic contacts.'
            ]
        };

        if(config&&labels[id]){
            config.goals.forEach((target,index)=>{
                add(labels[id][index],values[index],target,{
                    advice:advice[id][index]
                });
            });
        }
    }

    if(/^05-0[1-5]$/.test(id||'')){
        const g=TEMPEST_CAMPAIGN_OBJECTIVES[id];
        const m=cpTempestMetrics();

        if(g){
            const fields=[
                ['Contacts resolved','resolved','resolve',resolveAdvice],
                ['Collection evidence','evidence','evidence','Complete collection against additional vessels.'],
                ['Corroborated contacts','corroborated','corroborated','Develop supporting movement and identity evidence.'],
                ['Vessel associations','associations','associations','Observe related vessels together and collect against both.'],
                ['Supported priorities','prioritized','prioritized','Use PRIORITY SET on supported high-interest vessels.'],
                ['Legitimate shipping resolved','legitimate','legitimate','Correctly clear legitimate shipping.']
            ];

            for(const [label,valueKey,targetKey,advice] of fields){
                if(g[targetKey]>0){
                    add(label,m[valueKey],g[targetKey],{advice});
                }
            }

            if(g.sustainedMs>0){
                add('Priority hold duration',m.sustainedMs,g.sustainedMs,{
                    format:value=>String(Math.floor(value/1000))+' SEC',
                    advice:'Establish three supported priorities. Maintain ISR coverage of an unresolved prioritized vessel and reacquire coverage when interrupted. Complete the 45-second hold before resolving all priority vessels.'
                });
            }

            add('Intelligence integrity',m.integrity,g.integrity,percent);
        }
    }

    if(/^06-0[1-5]$/.test(id||'')){
        const g=POLARIS_OBJECTIVES[id];
        const m=cpPolarisCounts();

        const labels={
            evidence:'Unique collection evidence',
            clearEvidence:'Clear-window evidence',
            reobserved:'Re-observed tracks',
            relay:'Relay associations',
            integrity:'Intelligence integrity'
        };

        const advice={
            evidence:'Complete collection against additional contacts.',
            clearEvidence:'Complete collection during the clear window.',
            reobserved:'Allow known contacts to leave sensor coverage, then reacquire them.',
            relay:'Observe the same contact near the same relay site at least twice.'
        };

        if(g){
            add('Contacts resolved',m.resolved,g.resolve,{
                advice:resolveAdvice
            });

            add(labels[g.metric],m[g.metric],g.metricTarget,{
                advice:advice[g.metric]
            });

            if(g.third==='relay'&&g.metric!=='relay'){
                add(labels.relay,m.relay,g.thirdTarget,{
                    advice:advice.relay
                });
            }

            add('Intelligence integrity',m.integrity,80,percent);
        }
    }

    if(/^04-0[1-5]$/.test(id||'')&&id===campaignMission){
        const config=MIRAGE_MISSIONS[id];
        const values=mirageMissionValues();

        const labels={
            '04-01':[
                'Infrastructure sites characterized',
                'Traffic contacts identified',
                'Infrastructure links established'
            ],
            '04-02':[
                'Site capabilities assessed',
                'Infrastructure links established',
                'Networks established'
            ],
            '04-03':[
                'Posture deviations identified',
                'Deviations corroborated',
                'Contacts re-observed'
            ],
            '04-04':[
                'Indicators developed',
                'Indicators corroborated',
                'Contacts re-observed'
            ],
            '04-05':[
                'Warning indicators developed',
                'Indicators corroborated',
                'Contacts re-observed'
            ]
        };

        const advice={
            '04-01':[
                'Complete collection against additional infrastructure sites.',
                'Identify additional unknown traffic contacts.',
                'Observe identified traffic near characterized infrastructure.'
            ],
            '04-02':[
                'Use ASSESS CAPABILITY on additional infrastructure sites.',
                'Observe identified traffic moving near assessed sites.',
                'Develop relationships between traffic and multiple assessed sites.'
            ],
            '04-03':[
                'Re-observe contacts displaying unusual posture.',
                'Develop supporting relationships between anomalous traffic and assessed sites.',
                'Complete re-observation on additional contacts.'
            ],
            '04-04':[
                'Re-observe contacts to develop additional indicators.',
                'Gather supporting evidence for developed indicators.',
                'Complete re-observation on additional contacts.'
            ],
            '04-05':[
                'Use RE-OBSERVE WARNING to develop additional warning indicators.',
                'Gather supporting evidence for developed warning indicators.',
                'Complete re-observation on additional contacts.'
            ]
        };

        if(config&&labels[id]){
            config.goals.forEach((target,index)=>{
                add(labels[id][index],values[index],target,{
                    advice:advice[id][index]
                });
            });
        }
    }

    if(id==='04-05'){
        const submitted=mirageAssessment||'NOT SUBMITTED';

        objectives.push({
            label:'Analytic judgment',
            actual:submitted,
            target:'WARNING REQUIRED',
            met:submitted==='WARNING',
            advice:'Evaluate the combined significance of independent indicators, corroborated infrastructure relationships and deviations from the established baseline.'
        });
    }

    return objectives;
}

/* END .155 Campaign AAR Objective Adapter */

function ciAARRender(host,data){
    if(!host||!data)return false;

    const report=ciAARNode('div','ci-aar-report');
    const state=data.state==='success'?'success':
        data.state==='failure'?'failure':'neutral';

    const status=ciAARNode('div','ci-aar-status ci-aar-'+state);
    status.appendChild(ciAARNode('strong','ci-aar-status-label',data.status||'AFTER-ACTION REPORT'));

    if(data.mission){
        status.appendChild(ciAARNode('span','ci-aar-mission',data.mission));
    }

    report.appendChild(status);

    if(Array.isArray(data.metrics)&&data.metrics.length){
        const grid=ciAARNode('div','ci-aar-metrics');

        for(const metric of data.metrics){
            const tone=['success','failure','gold'].includes(metric.state)
                ?metric.state:'neutral';

            const card=ciAARNode('div','ci-aar-metric ci-aar-'+tone);
            card.appendChild(ciAARNode('strong','ci-aar-metric-value',metric.value));
            card.appendChild(ciAARNode('span','ci-aar-metric-label',metric.label));
            grid.appendChild(card);
        }

        report.appendChild(grid);
    }

    if(Array.isArray(data.objectives)&&data.objectives.length){
        const section=ciAARSection(report,'MISSION OBJECTIVES');

        for(const objective of data.objectives){
            const row=ciAARNode('div','ci-aar-objective ci-aar-'+(objective.met?'success':'failure'));

            row.appendChild(ciAARNode('span','ci-aar-objective-label',objective.label));

            const values=ciAARNode('div','ci-aar-objective-values');
            values.appendChild(ciAARNode('strong','ci-aar-objective-actual',objective.actual));
            values.appendChild(ciAARNode('span','ci-aar-objective-target',objective.target));
            row.appendChild(values);

            row.appendChild(ciAARNode('span','ci-aar-objective-status',objective.met?'MET':'NOT MET'));
            section.appendChild(row);
        }
    }

    if(Array.isArray(data.details)&&data.details.length){
        const section=ciAARSection(report,'OPERATIONAL STATISTICS');

        for(const detail of data.details){
            const row=ciAARNode('div','ci-aar-detail');
            row.appendChild(ciAARNode('span','ci-aar-detail-label',detail.label));
            row.appendChild(ciAARNode('strong','ci-aar-detail-value',detail.value));
            section.appendChild(row);
        }
    }

    if(data.assessment){
        const section=ciAARSection(report,'OPERATIONAL ASSESSMENT');
        section.appendChild(ciAARNode('p','ci-aar-copy',data.assessment));
    }

    const recommendations=Array.isArray(data.recommendations)
        ?data.recommendations.filter(Boolean):[];

    if(recommendations.length){
        const section=ciAARSection(report,'RECOMMENDED IMPROVEMENT');

        for(const recommendation of recommendations){
            section.appendChild(ciAARNode('p','ci-aar-copy',recommendation));
        }
    }

    host.replaceChildren(report);

    const scrollHost=host.closest('[data-ci-menu-scroll]');
    if(scrollHost)scrollHost.scrollTop=0;

    return true;
}

/* END .155 Shared After-Action Report Foundation */

/* .155 Live Campaign After-Action Report */

function ciAARCampaignRender(pass){
    const id=String(campaignMission||'');
    const host=$('#resultBody');

    if(!host||!/^0[1-6]-0[1-5]$/.test(id))return false;

    const original=host.innerHTML;
    const integrityFailure=!pass&&ciIntelligenceIntegrityFailed(integrity);

    try{
        const objectives=ciAARCampaignObjectives(id);

        if(!objectives.length){
            throw new Error('No campaign objective data for '+id);
        }

        const met=objectives.filter(row=>row.met).length;
        const unmet=objectives.filter(row=>!row.met);

        const metrics=[
            ciAARMetric('MISSION SCORE',
                Math.max(0,Math.round(score)).toLocaleString('en-US'),
                'gold'),
            ciAARMetric('OBJECTIVES MET',
                met+' / '+objectives.length,
                met===objectives.length?'success':'failure')
        ];

        const integrityObjective=objectives.find(
            row=>row.label==='Intelligence integrity'
        );

        if(integrityObjective){
            metrics.push(ciAARMetric(
                'INTEL INTEGRITY',
                integrityObjective.actual,
                integrityObjective.met?'success':'failure'
            ));
        }

        const details=[];
        if(integrityFailure){
            details.push(
                {label:"Failure reason",value:"INTELLIGENCE FAILURE"},
                {label:"Operational integrity",value:Math.round(integrity)+"%"},
                {label:"Operational minimum",value:CI_MIN_OPERATIONAL_INTEGRITY+"%"}
            );
            if(!integrityObjective){
                metrics.push(ciAARMetric("INTEL INTEGRITY",Math.round(integrity)+"%","failure"));
            }
        }

        if(/^01-/.test(id)){
            details.push(
                {label:'Contacts identified',value:campaignIds},
                {label:'Hostile / irregular resolved',value:campaignThreatResolved},
                {label:'Friendly / neutral resolved',value:campaignNonThreatResolved}
            );
        }

        if(id==='04-05'&&mirageAssessment){
            details.push(
                {label:'Submitted judgment',value:mirageAssessment},
                {label:'Supported judgment',value:'WARNING'},
                {label:'Assessment confidence',
                    value:mirageAssessment==='WARNING'?'HIGH':'LOW'}
            );
        }

        const recommendations=pass?[]:[
            ...new Set(unmet.map(row=>row.advice).filter(Boolean))
        ];

        if(integrityFailure){
            recommendations.unshift("Collect sufficient intelligence and verify contact classifications before submitting dispositions.");
        }
        let assessment;

        if(pass){
            assessment=met===objectives.length
                ?'Mission completed successfully. All reported objectives were satisfied.'
                :'Mission completed successfully according to the operational completion criteria.';
        }else{
            assessment=unmet.length
                ?'Mission unsuccessful. Review the unmet operational objectives and recommended improvements.'
                :'Mission unsuccessful. Review the recorded mission outcome for additional conditions affecting completion.';
        }

        if(integrityFailure){
            assessment="Operation terminated because intelligence integrity fell below the "+CI_MIN_OPERATIONAL_INTEGRITY+"% minimum operational threshold.";
        }
        const legacy=document.createElement('div');
        legacy.innerHTML=original;

        legacy.querySelectorAll('br').forEach(
            node=>node.replaceWith(document.createTextNode('\n'))
        );

        const recorded=legacy.textContent
            .replace(/\u00a0/g,' ')
            .split('\n')
            .map(line=>line.trim())
            .filter(Boolean);

        const rendered=ciAARRender(host,{
            state:pass?'success':'failure',
            status:pass?'MISSION SUCCESS':integrityFailure?'INTELLIGENCE FAILURE':'MISSION FAILURE',
            mission:id,
            metrics,
            objectives,
            details,
            assessment,
            recommendations
        });

        if(!rendered){
            throw new Error('Campaign AAR renderer returned false');
        }

        if(recorded.length){
            const report=host.querySelector('.ci-aar-report');
            const section=ciAARSection(report,'RECORDED MISSION OUTCOME');

            for(const line of recorded){
                section.appendChild(
                    ciAARNode('p','ci-aar-copy',line)
                );
            }
        }

        return true;

    }catch(error){
        host.innerHTML=original;
        console.warn('[CI AAR] Legacy report retained:',error);
        return false;
    }
}

/* END .155 Live Campaign After-Action Report */

/* BEGIN CI158 UNIVERSAL MISSION OUTCOME SOUNDTRACK */
function ciMissionOutcomeSoundtrack(pass){
 if(typeof pass!=='boolean')return false;

 if(ciEclipseActive())return false;

 const mission=String(campaignMission || '');

 if(mission!=='ARCADE' &&
    !/^0[1-6]-0[1-5]$/.test(mission)){
  return false;
 }

 if(!campaignFinished)return false;

 const context=pass?'missionSuccess':'missionFailure';

 if(ciMusicContext===context)return false;

 ciSelectMusicContext(context,true);
 musicSetMode('mission');

 return true;
}
/* END CI158 UNIVERSAL MISSION OUTCOME SOUNDTRACK */

function outcomeFeedback(pass){ciMissionOutcomeSoundtrack(pass);ciNarrativeTerrestrialOutcome(pass);ciAARCampaignRender(pass);ciRadioMissionOutcome(pass);ciRadioCampaignOutcome(pass);ciCommendationFinishCampaign(pass);const overlay=$('#campaignResult'),region=String(campaignMission||'').slice(0,2),oa={'01':'KESTREL','02':'VANTAGE','03':'VERDANT','04':'MIRAGE','05':'TEMPEST','06':'POLARIS'}[region],kicker=$('#resultKicker');if(kicker&&oa)kicker.textContent='CAMPAIGN '+region+' // OA '+oa;$('#resultReturnCommand')?.classList.toggle('hidden',pass);if(pass){playAsset(missionSuccessAudio,.9,'sfx');banner('MISSION COMPLETE // CONDITIONS SET',2200);overlay.classList.remove('loss-flash');overlay.classList.add('win-flash')}else{playAsset(missionFailAudio,.95,'sfx');banner('MISSION FAILURE // CONDITIONS NOT SET',2600);overlay.classList.remove('win-flash');overlay.classList.add('loss-flash')}}
function cpCheck0101(){if(campaignMission!=='01-01'||campaignFinished)return;if(campaignCorrect>=10){campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;const pass=integrity>=80;if(pass){campaignProgressionWrite('ci-c01-01-complete','1');campaignProgressionWrite('ci-c01-0102-unlocked','1');campaignSessionProgressionWrite('ci-c01-0102-unlocked','1');cpRefreshCampaign()}$('#resultTitle').textContent=pass?'CONDITIONS HAVE BEEN SET':'CONDITIONS NOT SET';$('#resultBody').innerHTML='OA KESTREL<br>INITIAL OPERATIONAL PICTURE '+(pass?'ESTABLISHED':'INCOMPLETE')+'<br><br>CONTACTS IDENTIFIED&nbsp;&nbsp;&nbsp;&nbsp;'+campaignIds+'<br>CORRECT DISPOSITIONS&nbsp;&nbsp;'+campaignCorrect+'<br>HOSTILE / IRREGULAR&nbsp;&nbsp;&nbsp;'+campaignThreatResolved+'<br>FRIENDLY / NEUTRAL&nbsp;&nbsp;&nbsp;'+campaignNonThreatResolved+'<br>INTELLIGENCE INTEGRITY&nbsp;'+Math.round(integrity)+'%<br>SCORE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.max(0,Math.round(score));$('#resultContinue').classList.toggle('hidden',!pass);$('#resultRetry').classList.toggle('hidden',pass);$('#campaignResult').classList.remove('hidden');outcomeFeedback(pass)}}
function cpCheck0102(){
if(campaignMission!=='01-02'||campaignFinished)return;
if(campaignCorrect>=12&&campaignStationaryAssessed>=4){
  campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;
  const pass=integrity>=80;if(pass){campaignProgressionWrite('ci-c01-02-complete','1');campaignProgressionWrite('ci-c01-0103-unlocked','1');cpRefreshCampaign()}
  $('#resultTitle').textContent=pass?'CONDITIONS HAVE BEEN SET':'CONDITIONS NOT SET';
  $('#resultBody').innerHTML='OA KESTREL<br>PATTERN OF ACTIVITY '+(pass?'DEVELOPED':'INCOMPLETE')+
  '<br><br>CONTACTS RESOLVED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignCorrect+
  '<br>MOBILE CONTACTS&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.max(0,campaignCorrect-campaignStationaryAssessed)+
  '<br>STATIONARY ASSESSED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignStationaryAssessed+
  '<br>HOSTILE / IRREGULAR&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignThreatResolved+
  '<br>FRIENDLY / NEUTRAL&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignNonThreatResolved+
  '<br>INTELLIGENCE INTEGRITY&nbsp;&nbsp;'+Math.round(integrity)+'%'+
  '<br>SCORE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.max(0,Math.round(score));
  $('#resultContinue').classList.toggle('hidden',!pass);$('#resultRetry').classList.toggle('hidden',pass);$('#campaignResult').classList.remove('hidden');outcomeFeedback(pass);
}}
function cpCheck0103(){
if(campaignMission!=='01-03'||campaignFinished)return;
if(campaignCorrect>=14&&campaignProximityAssessed>=5){
  campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;
  const pass=integrity>=80;if(pass){campaignProgressionWrite('ci-c01-03-complete','1');campaignProgressionWrite('ci-c01-0104-unlocked','1');cpRefreshCampaign()}
  $('#resultTitle').textContent=pass?'CONDITIONS HAVE BEEN SET':'CONDITIONS NOT SET';
  $('#resultBody').innerHTML='OA KESTREL<br>INDICATORS ASSESSED'+
  '<br><br>CONTACTS RESOLVED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignCorrect+
  '<br>SITE-PROXIMITY EVENTS&nbsp;&nbsp;&nbsp;'+campaignProximityAssessed+
  '<br>HOSTILE / IRREGULAR&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignThreatResolved+
  '<br>FRIENDLY / NEUTRAL&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignNonThreatResolved+
  '<br>INTELLIGENCE INTEGRITY&nbsp;&nbsp;'+Math.round(integrity)+'%'+
  '<br>SCORE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.max(0,Math.round(score));
  $('#resultContinue').classList.toggle('hidden',!pass);$('#resultRetry').classList.toggle('hidden',pass);$('#campaignResult').classList.remove('hidden');outcomeFeedback(pass);
}}
function cpFinish0104(reason){
 if(campaignFinished)return;
 campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;
 const w=$('#hostileCollectionWarning');if(w)w.classList.add('hidden');
 const pass=(reason==='SUCCESS'&&campaignCorrect>=14&&campaignCollectionInterrupted>=4&&integrity>=80&&campaignCompromise<60);
 let title,lead;
 if(campaignCompromise>=60||reason==='COMPROMISE'){
   title='OE COMPROMISED';lead='THRESHOLD EXCEEDED';
 }else if(pass){
   campaignProgressionWrite('ci-c01-04-complete','1');campaignProgressionWrite('ci-c01-0105-unlocked','1');cpRefreshCampaign();
   title='CONDITIONS HAVE BEEN SET';lead='CONTESTED ENVIRONMENT ASSESSED';
 }else{
   title='CONDITIONS NOT SET';lead='MISSION OBJECTIVES INCOMPLETE';
 }
 $('#resultTitle').textContent=title;
 $('#resultBody').innerHTML='OA KESTREL<br>'+lead+
 '<br><br>CONTACTS RESOLVED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignCorrect+
 '<br>COLLECTION INTERRUPTED&nbsp;&nbsp;'+campaignCollectionInterrupted+
 '<br>AO COMPROMISE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.round(campaignCompromise)+'%'+
 '<br>HOSTILE / IRREGULAR&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignThreatResolved+
 '<br>FRIENDLY / NEUTRAL&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignNonThreatResolved+
 '<br>INTELLIGENCE INTEGRITY&nbsp;&nbsp;'+Math.round(integrity)+'%'+
 '<br>SCORE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.max(0,Math.round(score));
 $('#resultContinue').classList.toggle('hidden',!pass);
 $('#resultRetry').classList.toggle('hidden',pass);
 $('#campaignResult').classList.remove('hidden');outcomeFeedback(pass);
}
function cpCheck0104(){
if(!cpThreatMission()||campaignFinished)return;
if(campaignCorrect>=14&&campaignCollectionInterrupted>=4){
 cpFinish0104('SUCCESS');
}}
function cpFinish0105(reason){
 if(campaignFinished)return;
 campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;
 const w=$('#hostileCollectionWarning');if(w)w.classList.add('hidden');
 const pass=(reason==='SUCCESS'&&campaignCorrect>=16&&campaignCollectionInterrupted>=5&&integrity>=80&&campaignCompromise<50);
 let title,lead;
 if(campaignCompromise>=60||reason==='COMPROMISE'){title='OE COMPROMISED';lead='THRESHOLD EXCEEDED';}
 else if(pass){title='CONDITIONS HAVE BEEN SET';lead='CAMPAIGN 01 // OA KESTREL COMPLETE';campaignProgressionWrite('ci-c01-complete','1');progressionCollectUnlocks();cpRefreshCampaign();}
 else{title='CONDITIONS NOT SET';lead='FINAL OPERATION OBJECTIVES INCOMPLETE';}
 $('#resultTitle').textContent=title;
 $('#resultBody').innerHTML='OA KESTREL<br>'+lead+
 '<br><br>CONTACTS RESOLVED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignCorrect+
 '<br>COLLECTION INTERRUPTED&nbsp;&nbsp;'+campaignCollectionInterrupted+
 '<br>OE COMPROMISE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.round(campaignCompromise)+'%'+
 '<br>SITES DEGRADED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+cpDegradedCount()+' / 5'+
 '<br>HOSTILE / IRREGULAR&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignThreatResolved+
 '<br>FRIENDLY / NEUTRAL&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+campaignNonThreatResolved+
 '<br>INTELLIGENCE INTEGRITY&nbsp;&nbsp;'+Math.round(integrity)+'%'+
 '<br>SCORE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.max(0,Math.round(score));
 $('#resultContinue').classList.toggle('hidden',!pass);$('#resultRetry').classList.toggle('hidden',pass);$('#campaignResult').classList.remove('hidden');outcomeFeedback(pass);
}
function cpCheck0105(){if(campaignMission!=='01-05'||campaignFinished)return;if(campaignCorrect>=16&&campaignCollectionInterrupted>=5&&integrity>=80&&campaignCompromise<50)cpFinish0105('SUCCESS')}
const C02={
 '02-01':{title:'MEMORY',sub:'MAINTAIN CONTACT CONTINUITY',guide:'Observe a contact, move your aircraft away until the contact leaves sensor coverage, then return to observe it again. Do this before clearing or intercepting the contact.',need:'Reacquire 4 persistent contacts and resolve 8 correctly.',pass:s=>s.continuity>=4&&campaignCorrect>=8},
 '02-02':{title:'PATTERN',sub:'DEVELOP RECURRING LOCATION PATTERNS',guide:'Observe contacts near activity areas. Move out of sensor range and return to observe them again near the same area. Watch the pattern counter before clearing or intercepting.',need:'Develop patterns on 3 contacts and resolve 10 correctly.',pass:s=>s.patterns>=3&&campaignCorrect>=10},
 '02-03':{title:'ASSOCIATION',sub:'DEVELOP CONTACT RELATIONSHIPS',guide:'Keep groups of contacts near activity areas inside your sensor coverage. Allow relationships to develop before clearing or intercepting them. Watch the association counter.',need:'Develop 3 supported relationships and resolve 10 contacts correctly.',pass:s=>s.associations>=3&&campaignCorrect>=10},
 '02-04':{title:'NETWORK',sub:'BUILD THE OBSERVED NETWORK',guide:'Observe groups of contacts together near activity areas until three supported relationships establish a network. Continue resolving contacts and monitor OE compromise.',need:'Develop 3 supported relationships and 1 established network, resolve 12 contacts correctly, and hold OE below 60%.',pass:s=>s.supported>=3&&s.established>=1&&campaignCorrect>=12&&campaignCompromise<60},
 '02-05':{title:'DISRUPTION',sub:'RESOLVE THE NETWORK UNDER PRESSURE',guide:'Build the network by observing groups of contacts together before removing them. Once the network is established, continue resolving contacts correctly. Keep OE compromise below 50%.',need:'Develop 3 supported relationships to establish 1 network. Resolve 14 contacts correctly, maintain at least 80% intelligence integrity, and finish with OE compromise below 50%.',pass:s=>s.supported>=3&&s.established>=1&&campaignCorrect>=14&&integrity>=80&&campaignCompromise<50}
};
function c02Unlocked(id){return campaignMissionUnlocked(id)}
function cpRefreshCampaign02(){Object.keys(C02).forEach(id=>{let b=$('#mission'+id.replace('-','')),s=$('#mission'+id.replace('-','')+'Status');if(!b)return;let u=c02Unlocked(id),done=progressionComplete('ci-c02-'+id.slice(-2)+'-complete');b.disabled=!u;b.classList.toggle('available',u);if(s)s.textContent=progressionStatusLabel('ci-c02-'+id.slice(-2)+'-complete',u,done)})}
function cpBrief02(id){if(!C02[id]||!c02Unlocked(id))return;let m=C02[id];$('#campaignMenu').classList.add('hidden');$('#briefing02').classList.remove('hidden');$('#briefing02Kicker').textContent='CAMPAIGN 02 // OA VANTAGE';$('#briefing02Title').textContent=id+' // '+m.title;$('#briefing02Copy').textContent=m.sub;$('#briefing02Need').textContent=m.need;$('#briefing02Guide').textContent=m.guide||'';$('#briefing02Begin').textContent=id==='02-05'?'BEGIN FINAL OPERATION':'BEGIN OPERATION';$('#briefing02Begin').dataset.mission=id}
function cpBegin02(id){if(!campaignMissionUnlocked(id))return;let m=C02[id];if(!m)return;missionTransition(id+' // '+m.title,'OA VANTAGE // LOADING OPERATION',()=>cpBegin02Now(id))}
function cpBegin02Now(id){if(!campaignMissionUnlocked(id))return;ciSelectMusicContext('campaign');musicSetMode('mission');campaignMenuOA='VANTAGE';cpSetOAVisual('VANTAGE');campaignMission=id;campaignIds=0;campaignCorrect=0;campaignThreatResolved=0;campaignNonThreatResolved=0;campaignCollectionInterrupted=0;campaignCompromise=0;campaignFinished=false;networkAssociations.clear();networkLastPair.clear();campaign02AssocEvents=0;campaign02PatternTracks.clear();campaign02ContinuityTracks.clear();resetCampaignHints();cpIntelDropReset();cpHideCampaignOverlays();$('#briefing02').classList.add('hidden');window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();last=performance.now()}
function resetCampaignHints(){campaignHintSig='';campaignHintAt=performance.now();campaignHintLevel=0}

function cpCheckCampaign02(){if(!isCampaign02()||campaignFinished)return;if(usesThreatEnvironment()&&campaignCompromise>=60){cpFinishCampaign02(false);return}let m=C02[campaignMission],s=campaign02Stats();if(m&&m.pass(s))cpFinishCampaign02(true)}
function cpFinishCampaign02(pass){if(campaignFinished)return;campaignMenuOA='VANTAGE';const rk=$('#resultKicker');if(rk)rk.textContent='CAMPAIGN 02 // OA VANTAGE';campaignFinished=true;running=false;stopCollect();window.CP_MENU=true;let id=campaignMission,m=C02[id],s=campaign02Stats();if(pass){campaignProgressionWrite('ci-c02-'+id.slice(-2)+'-complete','1');if(id==='02-05'){campaignProgressionWrite('ci-c02-complete','1');progressionCollectUnlocks()}cpRefreshCampaign02()}$('#resultTitle').textContent=pass?'NETWORK PICTURE ADVANCED':'NETWORK PICTURE INCOMPLETE';$('#resultBody').innerHTML='OA VANTAGE // '+id+' '+m.title+'<br><br>CONTACTS RESOLVED&nbsp;&nbsp;'+campaignCorrect+'<br>CONTINUITY TRACKS&nbsp;&nbsp;&nbsp;'+s.continuity+'<br>PATTERN TRACKS&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+s.patterns+'<br>ASSOCIATION EVENTS&nbsp;&nbsp;&nbsp;'+s.associations+'<br>SUPPORTED LINKS&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+s.supported+'<br>ESTABLISHED LINKS&nbsp;&nbsp;&nbsp;&nbsp;'+s.established+'<br>INTEL INTEGRITY&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.round(integrity)+'%';$('#resultContinue').classList.toggle('hidden',!pass);$('#resultRetry').classList.toggle('hidden',pass);$('#campaignResult').classList.remove('hidden');outcomeFeedback(pass)}
function tutorialGuide(step,title,text,button=false){tutorialStep=step;if(campaignMission==='TUTORIAL'&&(step===2||step===3||step===4)&&!T.some(t=>!t.done)){spawn(false);const q=T[T.length-1];if(q){q.truth='FRIENDLY';q.type='UNKNOWN';q.x=430;q.y=315;q.vx=.25;q.vy=.1}}const g=$('#tutorialGuide');const map=$('#mapWrap');if(map&&g.parentElement!==map)map.appendChild(g);map?.classList.toggle("training-intel-report",step===5);g.dataset.trainingStep=String(step);g.classList.remove('hidden');$('#tutorialTitle').textContent=title;$('#tutorialText').textContent=text;const kicker=g.querySelector('.tutorial-kicker');if(kicker)kicker.textContent=step>=12?'TRAINING // COMPLETE':'TRAINING // STEP '+step+' OF 12';const n=$('#tutorialNext');n.textContent=step>=12?'RETURN TO MENU':'CONTINUE';n.classList.toggle('hidden',!button);tutorialSetHighlights(step)}
function tutorialMenu(){ciRadioRetainTerminalTraffic();ciSelectMusicContext('strategic');window.CP_MENU=true;clearTutorialState();$('#mainMenu').classList.add('hidden');$('#tutorialBriefing').classList.remove('hidden')}
function tutorialBegin(){missionTransition('TRAINING // OA KESTREL','FULL SYSTEMS WALKTHROUGH',tutorialBeginNow)}
function tutorialBeginNow(){ciSelectMusicContext('training');musicSetMode('mission');campaignMenuOA='KESTREL';cpSetOAVisual('KESTREL');campaignMission='TUTORIAL';campaignFinished=false;campaignCompromise=0;$('#phase').textContent='TRAINING // SYSTEMS';cpHideCampaignOverlays();$('#tutorialBriefing').classList.add('hidden');window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();ciRuntimeTimeout(()=>{if(campaignMission!=='TUTORIAL'||window.CP_MENU)return;trainingPrime();tutorialGuide(1,'1 // ACQUIRE '+ciOperationalISRAsset().designation,'Tap '+ciOperationalISRAsset().designation+' to begin.')},2100)}
function tutorialAdvance(event){if(campaignMission!=='TUTORIAL')return;if(tutorialStep===1&&event==='acquire'){tutorialGuide(2,'2 // MOVE '+ciOperationalISRAsset().designation,'Order '+ciOperationalISRAsset().designation+' near the UNKNOWN. Move it inside the sensor ring.');spawn(true);const guided=T[T.length-1];if(guided){guided.x=315;guided.y=510;guided.vx=0;guided.vy=0;guided.stationary=true;guided.truth='FRIENDLY';}}else if(tutorialStep===2&&event==='order')tutorialGuide(3,'3 // COLLECT','Select the UNKNOWN, then tap COLLECT.');else if(tutorialStep===3&&event==='classified')tutorialGuide(4,'4 // DISPOSITION','FRIENDLY: CLEAR. HOSTILE: INTERCEPT.');else if(tutorialStep===4&&event==='decision'){intelDropActive=true;intelDropOffered=true;intelDropExpires=performance.now()+3600000;$('#intelDrop').classList.remove('hidden');tutorialGuide(5,'5 // INTEL REPORTING','Select MITIGATE, EXPLOIT and SUPPLY once each.');}else if(tutorialStep===5&&event==='intel'){if(tutorialIntelSeen.size<3){intelDropActive=true;intelDropExpires=performance.now()+3600000;$('#intelDrop').classList.remove('hidden');tutorialGuide(5,'5 // INTEL REPORTING',`Reports used ${tutorialIntelSeen.size}/3. Select each remaining option.`);}else{intelDropActive=false;$('#intelDrop').classList.add('hidden');passiveCredits=9999;tutorialGuide(6,'6 // PASSIVE ISR','Deploy a Passive ISR node, then place it on the map.');ui(true)}}else if(tutorialStep===6&&event==='passive'){tutorialGuide(7,'7 // BUILD AN NAI','Place two more nearby. Three nodes within four hexes form an NAI.');}else if(tutorialStep===7&&event==='nai'){for(const pos of [[760,500],[720,155],[190,520]]){spawn(false);const q=T[T.length-1];if(q){q.type='UNKNOWN';q.truth='HOSTILE';q.x=pos[0];q.y=pos[1];q.vx=0;q.vy=0;}}tutorialGuide(8,'8 // EWO SWEEP','Buy EWO. Select a map point to launch the sweep; three UNKNOWNs are ready.');ui(true);}else if(tutorialStep===8&&event==='ewo'){supplyPackages=1;trainingPrime();tutorialGuide(9,'9 // BLUFOR SUPPLY','Activate SUPPLY and select a red BLUFOR site.');ui(true)}else if(tutorialStep===9&&event==='supply-target'){tutorialGuide(10,'10 // RECONSTITUTION','Wait for exposure to fall and the site to return blue.');}else if(tutorialStep===10&&event==='repair-complete'){tutorialGuide(11,'11 // SUPPORT ECONOMY','Earn credits with correct decisions and interrupted collection. Buy EWO as needed.',true)} }
function tutorialSupportNext(){if(campaignMission!=='TUTORIAL')return;if(tutorialStep===11){tutorialGuide(12,'TRAINING COMPLETE','Core command, collection and support training complete.',true)}else if(tutorialStep>=12){clearTutorialState();cpShowMenu()}}
function arcadeHide(){const a=$('#arcadeBriefing'),r=$('#arcadeResult');if(a)a.classList.add('hidden');if(r)r.classList.add('hidden')}
function arcadeOAAllowed(){
    const requirements={
        KESTREL:'ci-c01-complete',
        VANTAGE:'ci-c02-complete',
        VERDANT:'ci-c03-05-complete',
        MIRAGE:'ci-c04-05-complete',
        TEMPEST:'ci-c05-05-complete',
        ARCTIC:'ci-c06-05-complete'
    };
    const allowed=Object.keys(requirements).filter(oa=>
        devProgressionBypassActive()||progressionComplete(requirements[oa])
    );
    if(ciEclipseMissionAvailability().arcade)allowed.push('ECLIPSE');
    return allowed;
}

/* BEGIN CI158 SHARED ARCADE ENTRY */
function ciEclipseEnsureArcadeEntry(){
    const brief=document.getElementById('arcadeBriefing');
    if(!brief)return null;

    let button=brief.querySelector('[data-arcade-oa="ECLIPSE"]');
    if(button)return button;

    const existing=Array.from(
        brief.querySelectorAll('[data-arcade-oa]')
    );

    const template=existing.find(
        b=>b.dataset.arcadeOa==='ARCTIC'
    ) || existing[existing.length-1];

    if(!template || !template.parentElement)return null;

    button=template.cloneNode(false);
    button.removeAttribute('id');
    button.removeAttribute('onclick');
    button.removeAttribute('aria-label');
    button.removeAttribute('aria-selected');
    button.removeAttribute('title');
    button.dataset.arcadeOa='ECLIPSE';
    button.textContent='ECLIPSE';
    button.classList.remove('selected');
    button.classList.add('ci-eclipse-arcade-tab');
    button.hidden=true;
    button.disabled=true;

    button.addEventListener('click',event=>{
        event.stopPropagation();

        if(!button.disabled &&
           ciEclipseMissionAvailability().arcade){
            setArcadeOA('ECLIPSE');
        }
    });

    template.parentElement.appendChild(button);
    return button;
}
/* END CI158 SHARED ARCADE ENTRY */
/* BEGIN CI158 SHARED ARCADE CONDITIONS */
function ciEclipseRefreshArcadeBriefing(oa){
    const orbital=oa==='ECLIPSE';
    const brief=document.getElementById('arcadeBriefing');
    const copy=document.getElementById('arcadeOperationCopy');
    const conditions=document.getElementById('arcadeOperationConditions');
    const assists=document.getElementById('arcadeTerrestrialIntelAssists');

    if(brief)brief.classList.toggle('ci-eclipse-arcade-briefing',orbital);

    if(copy)copy.textContent=orbital
        ?'Maintain orbital superiority for as long as possible. Opposition escalates as WRAITH continues orbital operations.'
        :'Maintain the operational picture for as long as possible. Contact density, threat mix, and hostile collection pressure increase over time.';

    if(conditions)conditions.innerHTML=orbital
        ?'<div>ARCADE CONDITIONS</div><p>Intercept hostile and irregular orbital contacts</p><p>Protect friendly and neutral contacts</p><p>Employ guns, missiles and electronic warfare</p><p>Manage shield recovery and hull integrity</p><p>Survive until WRAITH is lost</p>'
        :'<div>ARCADE CONDITIONS</div><p>Resolve contacts and build decision streaks</p><p>Interrupt hostile collection against BLUFOR</p><p>Use Intel Drops to MITIGATE or EXPLOIT</p><p>Earn ISR Credits for Passive ISR nodes or a 75-credit EWO theater sweep</p><p>Survive until OE reaches 60% or Integrity reaches 0%</p>';

    if(assists)assists.hidden=orbital;
}
/* END CI158 SHARED ARCADE CONDITIONS */

function setArcadeOA(oa){ciEclipseEnsureArcadeEntry();const allowed=arcadeOAAllowed();arcadeOA=allowed.includes(oa)?oa:(allowed[0]||'KESTREL');if(!devProgressionSimulationActive())localStorage.setItem(ARCADE_OA_KEY,arcadeOA);document.querySelectorAll('[data-arcade-oa]').forEach(b=>{const unlocked=allowed.includes(b.dataset.arcadeOa);b.hidden=!unlocked;b.disabled=!unlocked;b.classList.toggle('selected',b.dataset.arcadeOa===arcadeOA)});let l=$('#arcadeOALabel');if(l)l.textContent=(arcadeOA==='ARCTIC'?'POLARIS':arcadeOA);const k=$('#arcadeOAKicker');if(k)k.textContent='ARCADE // OA '+(arcadeOA==='ARCTIC'?'POLARIS':arcadeOA);ciEclipseRefreshArcadeBriefing(arcadeOA)}
function arcadeBegin(){if(arcadeOA==='ECLIPSE'){return ciEclipseLaunchDirect('ARCADE','arcadeBriefing',document.activeElement);}if(!arcadeOAAllowed().includes(arcadeOA))return;missionTransition('ARCADE // OA '+(arcadeOA==='ARCTIC'?'POLARIS':arcadeOA),'ENDLESS OPERATION // LOADING',arcadeBeginNow)}
function arcadeBeginNow(){if(arcadeOA==='ECLIPSE')return false;if(!arcadeOAAllowed().includes(arcadeOA))return;ciSelectMusicContext('arcade');musicSetMode('mission');cpSetOAVisual(arcadeOA);campaignMission='ARCADE';campaignIds=0;campaignCorrect=0;campaignThreatResolved=0;campaignNonThreatResolved=0;campaignCollectionInterrupted=0;campaignCompromise=0;campaignFinished=false;arcadeStreak=0;arcadeBestStreak=0;arcadeCorrect=0;arcadeWrong=0;arcadeThreatLevel=1;cpIntelDropReset();arcadeHide();cpHideCampaignOverlays();window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';deploy();arcadeStart=performance.now();last=performance.now()}
function arcadeFinish(reason){if(campaignMission!=='ARCADE'||campaignFinished)return;campaignFinished=true;ciMissionOutcomeSoundtrack(false);ciThreatNoticeClear();ciRadioMissionArcadeEnd();ciCommendationFinishArcade();playAsset(missionFailAudio,.95,'sfx');banner('ARCADE FAILURE // '+reason,2600);running=false;stopCollect();window.CP_MENU=true;const w=$('#hostileCollectionWarning');if(w)w.classList.add('hidden');const elapsed=Math.max(0,Math.floor((performance.now()-(arcadeStart||start))/1000)),acc=(arcadeCorrect+arcadeWrong)?Math.round(arcadeCorrect*100/(arcadeCorrect+arcadeWrong))+'%':'N/A';$('#arcadeResultTitle').textContent=reason;$('#arcadeResultBody').innerHTML='OA '+(activeOA==='ARCTIC'?'POLARIS':activeOA)+' // ARCADE AAR<br><br>SCORE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+Math.max(0,Math.round(score))+'<br>SURVIVAL TIME&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+String(Math.floor(elapsed/60)).padStart(2,'0')+':'+String(elapsed%60).padStart(2,'0')+'<br>THREAT LEVEL&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+arcadeThreatLevel+'<br>CONTACTS RESOLVED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+resolved+'<br>THREATS INTERCEPTED&nbsp;&nbsp;&nbsp;&nbsp;'+ints+'<br>COLLECTION INTERRUPTED&nbsp;&nbsp;'+campaignCollectionInterrupted+'<br>DECISION ACCURACY&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+acc+'<br>LONGEST STREAK&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+arcadeBestStreak+'<br>SITES DEGRADED&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'+cpDegradedCount()+' / 5<br>FINAL OE COMPROMISE&nbsp;&nbsp;&nbsp;&nbsp;'+Math.round(campaignCompromise)+'%';

/* .155 Standard Arcade AAR Adapter */
{
    const host=$('#arcadeResultBody');
    const legacy=host.innerHTML;

    try{
        const survival=
            String(Math.floor(elapsed/60)).padStart(2,'0')+
            ':'+
            String(elapsed%60).padStart(2,'0');

        const metrics=[
            ciAARMetric(
                'FINAL SCORE',
                Math.max(0,Math.round(score)).toLocaleString('en-US'),
                'gold'
            ),
            ciAARMetric(
                'SURVIVAL TIME',
                survival,
                'neutral'
            ),
            ciAARMetric(
                'THREAT LEVEL',
                arcadeThreatLevel,
                'failure'
            )
        ];

        metrics.push(ciAARMetric(
            "INTEL INTEGRITY",
            Math.round(integrity)+"%",
            ciIntelligenceIntegrityFailed(integrity)?"failure":"success"
        ));
        const details=[
            {label:"Operational minimum",value:CI_MIN_OPERATIONAL_INTEGRITY+"%"},
            {label:"Termination reason",value:reason},
            {label:'Contacts resolved',value:resolved},
            {label:'Threats intercepted',value:ints},
            {label:'Collection interrupted',value:campaignCollectionInterrupted},
            {label:'Decision accuracy',value:acc},
            {label:'Longest streak',value:arcadeBestStreak},
            {label:'Sites degraded',value:cpDegradedCount()+' / 5'},
            {label:'Final OE compromise',value:Math.round(campaignCompromise)+'%'}
        ];

        const rendered=ciAARRender(host,{
            state:'failure',
            status:reason==='INTELLIGENCE FAILURE'?'INTELLIGENCE FAILURE':'SESSION COMPLETE',
            mission:'OA '+(activeOA==='ARCTIC'?'POLARIS':activeOA),
            metrics,
            details
        });

        if(!rendered){
            throw new Error('Arcade AAR renderer returned false');
        }
    }catch(error){
        host.innerHTML=legacy;
        console.warn('Arcade AAR fallback:',error);
    }
}
/* END .155 Standard Arcade AAR Adapter */
$('#arcadeResult').classList.remove('hidden');$('#arcadeResult').classList.add('loss-flash')}
function arcadeMenu(){ciRadioRetainTerminalTraffic();ciSelectMusicContext('strategic');ciFirstVisitMark('arcade');progressionMarkRead('arcade');clearTutorialState();musicSetMode('menu');setArcadeOA(arcadeOA);cpHideCampaignOverlays();$('#mainMenu').classList.add('hidden');$('#arcadeResult').classList.add('hidden');$('#arcadeBriefing').classList.remove('hidden');refreshArcadeIntelAssist();window.CP_MENU=true}
function cpShowMenu(){ciNarrativeEndOperation();ciRadioRetainTerminalTraffic();ciSelectMusicContext('title');ciCommendationAbandonOperation();ciRuntimeInvalidate();ciEnvironmentClearOperation();
  clearTutorialState();musicSetMode('menu');rotateCommandBackground();
  window.CP_PAUSED=false;window.CP_MENU=true;running=false;stopCollect();A.dest=null;
  $('#pauseMenu').classList.add('hidden');$('#mainMenu').classList.remove('hidden');
}
function cpCampaign(){
  window.CP_MENU=false;window.CP_PAUSED=false;
  $('#mainMenu').classList.add('hidden');$('#pauseMenu').classList.add('hidden');
  $('#startScreen').style.display='none';deploy();last=performance.now();
}
/* .155 Operational Reference */

function ciOperationalReferenceContent(id) {
    const areas = {
        '01':'KESTREL',
        '02':'VANTAGE',
        '03':'VERDANT',
        '04':'MIRAGE',
        '05':'TEMPEST',
        '06':'POLARIS'
    };

    const tips = {
        '01':[
            'Move your aircraft within sensor range before collecting.',
            'Identify contacts before deciding whether to clear or intercept.',
            'When hostile collection is an objective, protect blue friendly sites.'
        ],
        '02':[
            'Leave sensor coverage and return to generate a new observation.',
            'Observe affiliated contacts together near activity areas to develop relationships.',
            'Avoid removing contacts before the required relationships have developed.'
        ],
        '03':[
            'Follow road traffic and observe movement between locations.',
            'Repeated observations help distinguish recurring and unusual movement.',
            'Movement alone does not establish hostile intent.'
        ],
        '04':[
            'Assess infrastructure and identify nearby traffic when required.',
            'Use the available RE-OBSERVE action to gather additional evidence.',
            'When an assessment is required, review the collected evidence before submitting your judgment.'
        ],
        '05':[
            'Maintain sensor coverage to develop vessel movement history.',
            'Missing AIS information alone does not establish hostile intent.',
            'When priority assignment is required, collect supporting evidence before using PRIORITY SET.'
        ],
        '06':[
            'Revisit contacts after they leave sensor coverage.',
            'Repeated observations near the same relay site can support relay relationships.',
            'During POLAR WINDOW, finish collection before the clear window closes.'
        ]
    };

    if (/^0[1-6]-0[1-5]$/.test(id || '')) {
        const area = id.slice(0,2);
        const result = {
            kicker:'OA '+areas[area]+' // '+id,
            title:id,
            objectives:[],
            guidance:'',
            tips:tips[area] || []
        };

        if (area === '02') {
            const b = C02[id];
            if (!b) return null;
            result.title = id+' // '+b.title;
            result.objectives = [b.need];
            result.guidance = b.guide;
        } else if (area === '05' || area === '06') {
            const b = area === '05'
                ? TEMPEST_BRIEFS[id]
                : POLARIS_BRIEFS[id];

            if (!b) return null;

            result.title = id+' // '+b.title;
            result.objectives = b.goals.slice();
            result.guidance = b.guide;
        } else {
            const root = document.getElementById(
                'briefing'+id.replace('-','')
            );

            if (!root) return null;

            result.title =
                root.querySelector('.menu-title')?.textContent.trim()
                || id;

            const block = root.querySelector('.objectives');

            if (!block) return null;

            let section = '';

            for (const child of block.children) {
                const value = child.textContent.trim();

                if (child.tagName === 'DIV') {
                    section = value;
                } else if (child.tagName === 'P') {
                    if (section === 'MISSION OBJECTIVES') {
                        result.objectives.push(value);
                    } else if (section === 'EXECUTION GUIDANCE') {
                        result.guidance +=
                            (result.guidance ? ' ' : '')+value;
                    }
                }
            }
        }

        return result;
    }

    if (id === 'TUTORIAL') {
        return {
            kicker:'TRAINING // COMMAND HOLD',
            title:'COMMAND ORIENTATION',
            objectives:[
                'Complete the guided systems walkthrough.'
            ],
            guidance:
                document.getElementById('tutorialText')?.textContent.trim()
                || 'Follow the active training instructions.',
            tips:[
                'Select your aircraft and move within sensor range.',
                'Use COLLECT to identify unknown contacts.',
                'Follow the training prompts to practice intelligence reports, passive ISR, EWO and supply recovery.'
            ]
        };
    }

    if (id === 'ARCADE' || id === 'RETRO') {
        const retro = id === 'RETRO';
        const oa = activeOA === 'ARCTIC'
            ? 'POLARIS'
            : (activeOA || 'KESTREL');

        return {
            kicker:retro
                ? 'RETRO ARCADE // COMMAND HOLD'
                : 'OA '+oa+' // STANDARD ARCADE',
            title:retro ? 'RETRO ARCADE' : 'STANDARD ARCADE',
            objectives:[
                'Survive and maintain the operational environment.',
                'Resolve contacts correctly and build your score.'
            ],
            guidance:
                'Collect information on unknown contacts before clearing legitimate activity or intercepting confirmed threats.',
            tips:[
                'Monitor OE compromise and intelligence integrity.',
                'Use available support systems when needed.',
                'Prioritize threats to friendly sites.'
            ]
        };
    }

    return null;
}

function ciOperationalReferenceDiagram(id) {
    const area = /^0[1-6]-0[1-5]$/.test(id || '')
        ? id.slice(0,2)
        : '01';

    const diagrams = {
        '01':{
            labels:['DETECT','COLLECT','RESOLVE'],
            symbols:['sensor','contact','check']
        },
        '02':{
            labels:['OBSERVE','REVISIT','LINK'],
            symbols:['sensor','revisit','network']
        },
        '03':{
            labels:['FOLLOW','COMPARE','CLASSIFY'],
            symbols:['road','revisit','check']
        },
        '04':{
            labels:['ASSESS','RE-OBSERVE','EVALUATE'],
            symbols:['site','revisit','report']
        },
        '05':{
            labels:['TRACK','CORROBORATE','PRIORITIZE'],
            symbols:['vessel','sensor','priority']
        },
        '06':{
            labels:['OBSERVE','REVISIT','CORRELATE'],
            symbols:['relay','revisit','network']
        }
    };

    const icons = {
        sensor:'<circle r="25" stroke-dasharray="4 4"/><path d="M0 -18 L-8 3 L0 -2 L8 3 Z" fill="#83b5a1"/><circle cx="13" cy="14" r="5" fill="#d6b47c"/>',
        contact:'<circle r="8" fill="#d6b47c"/><circle r="22"/><path d="M-28 0 H-12 M12 0 H28 M0 -28 V-12 M0 12 V28"/>',
        check:'<circle r="25"/><path d="M-13 0 L-4 10 L15 -12" stroke="#72d49a" stroke-width="4"/>',
        revisit:'<path d="M18 -13 A22 22 0 1 0 21 8"/><path d="M9 -15 L20 -13 L20 -25"/><circle r="6" fill="#d6b47c"/>',
        network:'<path d="M0 -23 L-24 19 H24 Z" stroke="#72d49a"/><circle cy="-23" r="6" fill="#d6b47c"/><circle cx="-24" cy="19" r="6" fill="#d6b47c"/><circle cx="24" cy="19" r="6" fill="#d6b47c"/>',
        road:'<path d="M-30 22 L-12 -18 L12 12 L30 -22" stroke-width="7"/><path d="M-30 22 L-12 -18 L12 12 L30 -22" stroke="#172a2e" stroke-dasharray="4 4"/><rect x="-9" y="-4" width="14" height="9" rx="2" fill="#d6b47c"/>',
        site:'<rect x="-19" y="-24" width="38" height="48" rx="2"/><path d="M-12 -12 H12 M-12 0 H12 M-12 12 H12"/><circle cx="25" cy="20" r="5" fill="#d6b47c"/>',
        report:'<rect x="-19" y="-25" width="38" height="50" rx="2"/><path d="M-11 -14 H11 M-11 -4 H11 M-11 6 H5"/><path d="M0 15 L6 21 L18 8" stroke="#72d49a" stroke-width="3"/>',
        vessel:'<path d="M0 -25 L-10 -7 V20 H10 V-7 Z" fill="#263c3d"/><path d="M-30 27 Q-20 20 -10 27 T10 27 T30 27" stroke="#78aee0"/>',
        priority:'<circle r="25" stroke="#d6b47c"/><circle r="15" stroke="#d6b47c"/><path d="M0 -11 L-5 0 V11 H5 V0 Z" fill="#d6b47c"/>',
        relay:'<path d="M0 -24 L-17 24 H17 Z" stroke="#78aee0"/><path d="M-12 10 H12 M-8 -2 H8 M-6 -13 H6"/><path d="M-19 -20 Q0 -38 19 -20 M-12 -14 Q0 -25 12 -14" stroke="#78aee0"/>'
    };

    const data = diagrams[area];

    return '<svg class="ci-reference-diagram" viewBox="0 0 480 112" role="img" aria-label="'+data.labels.join(', ')+'">'+
        data.labels.map((label,i)=>{
            const x=80+i*160;
            return '<rect x="'+(x-70)+'" y="3" width="140" height="105" rx="5" fill="#172a2e" stroke="#38534f"/>'+
                '<g transform="translate('+x+' 43)" stroke="#83b5a1" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">'+
                icons[data.symbols[i]]+'</g>'+
                '<text x="'+x+'" y="94" text-anchor="middle" fill="#d6b47c" font-size="12" font-weight="700">'+label+'</text>'+
                (i<2?'<path d="M'+(x+72)+' 43 h14 l-5 -5 m5 5 l-5 5" fill="none" stroke="#83b5a1" stroke-width="2"/>':'');
        }).join('')+'</svg>';
}

function ciOperationalReferenceRender() {
    const orbital=ciEclipseCommandHoldActive();

    const data=orbital?{
        kicker:'OA ECLIPSE // OPERATIONAL REFERENCE',
        title:ciEclipseMissionContext?.mode==='ARCADE'
            ?'ORBITAL ARCADE':'ORBITAL INTERCEPTION',
        guidance:'Maintain mobility, identify contacts and survive escalating orbital opposition.',
        objectives:[
            'Preserve WRAITH integrity.',
            'Intercept hostile and irregular contacts.',
            'Avoid engagement of friendly and neutral contacts.',
            'Survive escalating opposition for as long as possible.'
        ],
        tips:[
            'LEFT STICK // Movement and flight heading.',
            'RIGHT STICK // Independent weapon aiming.',
            'RT // Twin guns. LT // Missile engagement.',
            'LB // Cycle target selection.',
            'RB // Electronic warfare defensive pulse.',
            'Allow shields to recover between engagements.',
            'START or B // Command Hold.'
        ]
    }:ciOperationalReferenceContent(campaignMission);

    if (!data) return false;

    $('#operationalReferenceKicker').textContent = data.kicker;
    $('#operationalReferenceMission').textContent = data.title;
    const guidanceHost = $('#operationalReferenceGuidance');
    guidanceHost.innerHTML = orbital
        ?''
        :ciOperationalReferenceDiagram(campaignMission);

    const guidanceText = document.createElement('p');
    guidanceText.textContent = data.guidance;
    guidanceHost.appendChild(guidanceText);

    const populate = (id,items) => {
        const host = document.getElementById(id);
        host.textContent = '';

        for (const item of items) {
            const p = document.createElement('p');
            p.textContent = item;
            host.appendChild(p);
        }
    };

    populate('operationalReferenceObjectives',data.objectives);
    populate('operationalReferenceTips',data.tips);

    return true;
}

function ciOperationalReferenceOpen() {
    if(ciEclipseActive()){
        if(!ciEclipseCommandHoldActive())return;
    }else if(!window.CP_PAUSED || window.CP_MENU || !running){
        return;
    }

    if (!ciOperationalReferenceRender()) return;

    $('#pauseMenu').classList.add('hidden');
    $('#operationalReferenceMenu').classList.remove('hidden');

    const body = $('#operationalReferenceMenu')
        .querySelector('.ci-reference-body');

    if (body) body.scrollTop = 0;
}

function ciOperationalReferenceClose() {
    $('#operationalReferenceMenu')?.classList.add('hidden');

    if(ciEclipseActive()){
        if(ciEclipseCommandHoldActive()){
            $('#pauseMenu').classList.remove('hidden');
        }
        return;
    }

    if (window.CP_PAUSED && !window.CP_MENU && running) {
        $('#pauseMenu').classList.remove('hidden');
    }
}

/* END .155 Operational Reference */


/* BEGIN CI158 SHARED COMMAND HOLD */

function ciEclipseCommandHoldActive(){
    return ciEclipseActive() &&
        !!ciEclipseScene &&
        !ciEclipseClosing &&
        !ciEclipseScene.outcome?.() &&
        ciEclipseScene.paused?.()===true;
}

function ciEclipseCommandHoldCleanup(){
    if(ciControllerConfirmationPending){
        ciControllerResolveConfirmation(false);
    }

    for(const id of [
        'pauseMenu',
        'utilityMenu',
        'settingsMenu',
        'controllerConfigMenu',
        'operationalReferenceMenu'
    ]){
        document.getElementById(id)?.classList.add('hidden');
    }

    ciSetAbortConfirmation(false);

    document.body.classList.remove(
        'ci-eclipse-shared-command-hold'
    );

    window.CIControllerMenu?.leave();
    ciControllerMenuOwner=null;
    ciEclipseExitArmed=false;
}

function ciEclipseCommandHoldShow(){
    if(!ciEclipseCommandHoldActive())return false;

    const menu=document.getElementById('pauseMenu');
    if(!menu)return false;

    const label=document.getElementById('pauseOALabel');

    if(label){
        label.textContent='OA ECLIPSE // COMMAND HOLD';
    }

    document.body.classList.add(
        'ci-eclipse-shared-command-hold'
    );

    ciSetAbortConfirmation(false);

    menu.classList.remove('hidden');

    window.CIControllerMenu?.leave();
    window.CIController?.reset();
    ciControllerMenuOwner=null;
    ciEclipseExitArmed=false;

    ciControllerMenuSchedule();

    return true;
}

function ciEclipseCommandHoldResume(){
    if(!ciEclipseCommandHoldActive() ||
       document.hidden)return false;

    const scene=ciEclipseScene;

    scene.togglePause();

    if(scene.paused?.()===true)return false;

    ciEclipseCommandHoldCleanup();

    return true;
}

async function ciEclipseCommandHoldRestart(){
    if(!ciEclipseCommandHoldActive())return false;

    const scene=ciEclipseScene;

    const confirmed=await ciControllerConfirm(
        'Restart this mission? Current mission progress will be reset.'
    );

    if(!confirmed ||
       document.hidden ||
       !ciEclipseCommandHoldActive() ||
       ciEclipseScene!==scene)return false;

    ciEclipseCommandHoldCleanup();

    return ciEclipseRedeploy();
}

function ciEclipseCommandHoldAbort(){
    if(!ciEclipseCommandHoldActive())return false;

    ciEclipseCommandHoldCleanup();
    ciEclipseRestore();

    return true;
}

/* END CI158 SHARED COMMAND HOLD */

document.addEventListener(
    'ci-eclipse-command-hold-request',
    event=>{
        if(!ciEclipseActive() ||
           !ciEclipseScene ||
           ciEclipseClosing ||
           document.hidden ||
           !ciEclipseHost?.contains(event.target)){
            return;
        }

        if(ciEclipseScene.outcome?.())return;

        cpSetPause(true);
    }
);

function cpSetPause(v){
  if(ciEclipseActive()){
    if(v){
        if(!ciEclipseScene ||
           ciEclipseClosing ||
           ciEclipseScene.outcome?.() ||
           document.hidden)return false;

        if(!ciEclipseScene.paused?.()){
            ciEclipseScene.togglePause();
        }

        return ciEclipseCommandHoldShow();
    }

    return ciEclipseCommandHoldResume();
  }
  ciMissionAssistReset();
  $('#operationalReferenceMenu')?.classList.add('hidden');
  ciSetAbortConfirmation(false);
  if(window.CP_MENU||!running)return;ciCommendationSuspendArcadeClock();
  if(v){
    window.CP_PAUSED=true;ciGameplaySuspend();ciThreatNoticeClear();ciRadioObservationReset();ciRadioStop(true);window.CP_PAUSE_AT=performance.now();applyAudioSettings();const pauseOALabel=$('#pauseOALabel');if(pauseOALabel)pauseOALabel.textContent='OA '+(activeOA==='ARCTIC'?'POLARIS':(activeOA||'KESTREL'))+' // COMMAND HOLD';
    $('#pauseMenu').classList.remove('hidden');
    ciControllerPauseSchedule();
  }else{
    const now=performance.now(),d=now-window.CP_PAUSE_AT;
    start+=d;lastSpawn+=d;
    if(cpTempestId()){
      tempestMissionStart+=d;
      if(tempestLastFallback>0)tempestLastFallback+=d;
    }
    A.lastMove+=d;T.forEach(t=>{if(t.bornAt)t.bornAt+=d;if(t.proxSince)t.proxSince+=d;if(t.collectStarted)t.collectStarted+=d;if(t.stallAt)t.stallAt+=d});if(intelDropAt)intelDropAt+=d;if(intelDropExpires)intelDropExpires+=d;if(intelFusionUntil)intelFusionUntil+=d;
    ciControllerPauseStop();
    window.CIController?.reset();
    ciControllerFlightArmed = false;
    window.CP_PAUSED=false;last=now;ciGameplayWake();applyAudioSettings();
    $('#pauseMenu').classList.add('hidden');
  }
}

/* COMMAND PROGRESSION // persistent unread unlock tracking */
const PROGRESSION_NOTICE_KEY='ci-progression-notices-v2';
const PROGRESSION_NOTICE_LEGACY_KEY='ci-progression-notices-v1';
const PROGRESSION_MILESTONES=[
 ['ci-c01-complete','hangar','ISR-02 // OVERWATCH'],
 ['ci-c02-complete','hangar','ISR-03 // SPECTRE'],
 ['ci-c03-05-complete','hangar','ISR-04 // SENTINEL'],
 ['ci-c04-05-complete','hangar','ISR-05 // PHANTOM'],
 ['ci-c05-05-complete','hangar','ISR-06 // ORACLE'],
 ['ci-c01-01-complete','campaign','01-02 // PATTERN AVAILABLE'],['ci-c01-02-complete','campaign','01-03 // INDICATORS AVAILABLE'],['ci-c01-03-complete','campaign','01-04 // CONTESTED AVAILABLE'],['ci-c01-04-complete','campaign','01-05 // CONDITIONS SET AVAILABLE'],
 ['ci-c02-01-complete','campaign','02-02 // PATTERN AVAILABLE'],['ci-c02-02-complete','campaign','02-03 // ASSOCIATION AVAILABLE'],['ci-c02-03-complete','campaign','02-04 // NETWORK AVAILABLE'],['ci-c02-04-complete','campaign','02-05 // DISRUPTION AVAILABLE'],
 ['ci-c03-01-complete','campaign','03-02 // PATTERN AVAILABLE'],['ci-c03-02-complete','campaign','03-03 // TRANSFER AVAILABLE'],['ci-c03-03-complete','campaign','03-04 // SIGNATURE AVAILABLE'],['ci-c03-04-complete','campaign','03-05 // INTERDICTION AVAILABLE'],
 ['ci-c04-01-complete','campaign','04-02 // CAPACITY AVAILABLE'],['ci-c04-02-complete','campaign','04-03 // POSTURE AVAILABLE'],['ci-c04-03-complete','campaign','04-04 // INDICATIONS AVAILABLE'],['ci-c04-04-complete','campaign','04-05 // WARNING AVAILABLE'],
 ['ci-c05-01-complete','campaign','05-02 // DARK TRANSIT AVAILABLE'],['ci-c05-02-complete','campaign','05-03 // SHADOW NETWORK AVAILABLE'],['ci-c05-03-complete','campaign','05-04 // INTERDICTION WINDOW AVAILABLE'],['ci-c05-04-complete','campaign','05-05 // MARITIME FUSION AVAILABLE'],
 ['ci-c06-01-complete','campaign','06-02 // DRIFT SIGNATURE AVAILABLE'],['ci-c06-02-complete','campaign','06-03 // RELAY SILENCE AVAILABLE'],['ci-c06-03-complete','campaign','06-04 // POLAR WINDOW AVAILABLE'],['ci-c06-04-complete','campaign','06-05 // NORTH PASSAGE AVAILABLE'],
 ['ci-c01-complete','global','OA:VANTAGE'],['ci-c02-complete','global','OA:VERDANT'],['ci-c03-05-complete','global','OA:MIRAGE'],['ci-c04-05-complete','global','OA:TEMPEST'],['ci-c05-05-complete','global','OA:ARCTIC'],
 ['ci-c01-01-complete','global','COLLECTION PLANNING: KESTREL'],['ci-c02-01-complete','global','COLLECTION PLANNING: VANTAGE'],['ci-c03-01-complete','global','COLLECTION PLANNING: VERDANT'],['ci-c04-01-complete','global','COLLECTION PLANNING: MIRAGE'],['ci-c05-01-complete','global','COLLECTION PLANNING: TEMPEST'],['ci-c06-01-complete','global','COLLECTION PLANNING: POLARIS'],
 ['ci-c01-complete','arcade','KESTREL'],['ci-c02-complete','arcade','VANTAGE'],['ci-c03-05-complete','arcade','VERDANT'],['ci-c04-05-complete','arcade','MIRAGE'],['ci-c05-05-complete','arcade','TEMPEST'],['ci-c06-05-complete','arcade','POLARIS']
];
function progressionSnapshot(){
    const rewards=PROGRESSION_MILESTONES
        .filter(m=>localStorage.getItem(m[0])==='1')
        .map(m=>m[1]+':'+m[2]);

    if(ciISRCapabilityEarned('WRAITH')){
        rewards.push('hangar:ISR-69 // TarTak Wraith');
    }

    return rewards;
}
function ciMigrateHangarNoticeState(state){
    const migration={
        'profile:WIDE AREA COLLECTION':'hangar:ISR-02 // OVERWATCH',
        'profile:RAPID TASKING':'hangar:ISR-03 // SPECTRE',
        'profile:PERSISTENT ORBIT':'hangar:ISR-04 // SENTINEL',
        'profile:HARDENED LINK':'hangar:ISR-05 // PHANTOM'
    };

    const migrate=items=>[
        ...new Set(items.map(k=>migration[k]||k))
    ];

    state.seen=migrate(state.seen);
    state.unread=migrate(state.unread);

    return state;
}

function progressionNoticeState(reconcile=true){
 let state;
 try{state=JSON.parse(localStorage.getItem(PROGRESSION_NOTICE_KEY)||'null')}catch(e){}
 if(!state||!Array.isArray(state.seen)||!Array.isArray(state.unread)){
  let legacy;
  try{legacy=JSON.parse(localStorage.getItem(PROGRESSION_NOTICE_LEGACY_KEY)||'null')}catch(e){}
  const seen=Array.isArray(legacy?.seen)?legacy.seen:[];
  const unread=Array.isArray(legacy?.unread)?legacy.unread:[];
  const wraith='hangar:ISR-69 // TarTak Wraith';
  const snapshot=progressionSnapshot();
  const retroactiveWraith=snapshot.includes(wraith)&&!seen.includes(wraith);
  state={
   seen:[...new Set([...seen,...snapshot])],
   unread:[...new Set([
    ...unread,
    ...(retroactiveWraith?[wraith]:[])
   ])]
  };
  if(!devProgressionSimulationActive()&&!devProgressionBypassActive())localStorage.setItem(PROGRESSION_NOTICE_KEY,JSON.stringify(state));
 }
  const before=JSON.stringify(state);
 ciMigrateHangarNoticeState(state);

 // Reconcile newly introduced aircraft for existing players.
 const wraithReward='hangar:ISR-69 // TarTak Wraith';

 if(reconcile&&!devAccessActive()&&ciISRCapabilityEarned('WRAITH')&&!state.seen.includes(wraithReward)){
    state.seen.push(wraithReward);

    if(!state.unread.includes(wraithReward)){
        state.unread.push(wraithReward);
    }
 }

 if(before!==JSON.stringify(state)&&!devAccessActive()){
    localStorage.setItem(
        PROGRESSION_NOTICE_KEY,JSON.stringify(state)
    );
 }

 return state;
}
/* CI persistent first-visit indicators v1 */
const CI_FIRST_VISITS_KEY='ci-first-visits-v1';
const CI_FIRST_VISIT_DESTINATIONS=[
    'global','campaign','arcade','profile','hangar',
    'oa:KESTREL','oa:VANTAGE','oa:VERDANT',
    'oa:MIRAGE','oa:TEMPEST','oa:ARCTIC',
    'planning:KESTREL','planning:VANTAGE','planning:VERDANT',
    'planning:MIRAGE','planning:TEMPEST','planning:ARCTIC',
    'arcade:KESTREL','arcade:VANTAGE','arcade:VERDANT',
    'arcade:MIRAGE','arcade:TEMPEST','arcade:ARCTIC'
];
const ciFirstVisitsMemory=new Set();

function ciFirstVisitsRead(){
    try{
        const saved=JSON.parse(localStorage.getItem(CI_FIRST_VISITS_KEY)||'[]');
        if(Array.isArray(saved)){
            return new Set(saved.filter(k=>CI_FIRST_VISIT_DESTINATIONS.includes(k)));
        }
    }catch(e){}
    return new Set(ciFirstVisitsMemory);
}

function ciFirstVisitSeen(destination){
    return ciFirstVisitsRead().has(destination);
}

function ciFirstVisitMark(destination){
    if(devProgressionSimulationActive()||devProgressionBypassActive())return;
    if(!CI_FIRST_VISIT_DESTINATIONS.includes(destination))return;
    const visited=ciFirstVisitsRead();
    if(visited.has(destination))return;
    visited.add(destination);
    ciFirstVisitsMemory.add(destination);
    try{
        localStorage.setItem(CI_FIRST_VISITS_KEY,JSON.stringify([...visited]));
    }catch(e){}
}
function refreshProgressionBadges(){
    const hangar=$('#hangarNewBadge');

    if(hangar){
        const hangarState=progressionNoticeState();

        hangar.hidden=devAccessActive()||(
            ciFirstVisitSeen('hangar')&&
            !hangarState.unread.some(k=>k.startsWith('hangar:'))
        );
    }
    const state=progressionNoticeState();
    const profile=$('#profileNewBadge'),arcade=$('#arcadeNewBadge');
    const global=$('#globalNewBadge'),campaign=$('#campaignNewBadge');

    const commendationUnread=!devAccessActive()&&
        ciCommendationRead().unread.length>0;

    const commendationBadge=$('#profileCommendationNew');

    if(commendationBadge){
        commendationBadge.hidden=!commendationUnread;
    }

    if(profile){
        profile.hidden=ciFirstVisitSeen('profile')&&
            !state.unread.some(k=>k.startsWith('profile:'))&&
            !commendationUnread;
    }

    if(arcade){
        arcade.hidden=ciFirstVisitSeen('arcade')&&
            !state.unread.some(k=>k.startsWith('arcade:'));
    }

    if(campaign){
        campaign.hidden=ciFirstVisitSeen('campaign')&&!state.unread.some(k=>k.startsWith('campaign:'));
    }

    const areas=[
        'KESTREL','VANTAGE','VERDANT',
        'MIRAGE','TEMPEST','ARCTIC'
    ];

    if(global){
        global.hidden=!areas.some(oa=>
            globalOAIdentityRevealed(oa)&&
            !ciFirstVisitSeen('oa:'+oa)||state.unread.includes('global:OA:'+oa)
        )||state.unread.some(k=>k.startsWith('global:'));
    }

    document.querySelectorAll('.globe-oa-marker').forEach(marker=>{
        const oa=marker.dataset.oa;
        const badge=marker.querySelector('.globe-oa-new');
        if(!badge)return;

        badge.hidden=!areas.includes(oa)||
            !globalOAIdentityRevealed(oa)||
            ciFirstVisitSeen('oa:'+oa)&&!state.unread.includes('global:OA:'+oa);
    });
}
function progressionMarkRead(section){const state=progressionNoticeState();state.unread=state.unread.filter(k=>!k.startsWith(section+":"));if(!devProgressionSimulationActive()&&!devProgressionBypassActive())localStorage.setItem(PROGRESSION_NOTICE_KEY,JSON.stringify(state));refreshProgressionBadges();}
refreshProgressionBadges();
/* COMMAND PROGRESSION // sequential tactical unlock announcements */
const progressionAnnouncementQueue=[];
let progressionAnnouncementActive=false;

/* CI live commendation publication */

const ciPublishedCommendations=new Set();

function ciPublishCommendations(ids){
 if(!ciCommendationEligible())return;
 if(!Array.isArray(ids)||!ids.length)return;

 const state=ciCommendationRead();

 const awards=[...new Set(ids)].filter(id=>
  state.earned.includes(id)&&
  state.unread.includes(id)&&
  !ciPublishedCommendations.has(id)&&
  CI_COMMENDATIONS.some(a=>a.id===id)
 );

 if(!awards.length)return;

 awards.forEach(id=>ciPublishedCommendations.add(id));ciRadioCommandAwards(awards);

 refreshProgressionBadges();

 progressionQueueAnnouncements(
  awards.map(id=>'commendation:'+id)
 );
}

/* End CI live commendation publication */

function progressionQueueAnnouncements(unlocks){
    if(!Array.isArray(unlocks)||!unlocks.length)return;

    progressionAnnouncementQueue.push(...unlocks);
    progressionShowNextAnnouncement();
}

function progressionShowNextAnnouncement(){
    if(progressionAnnouncementActive)return;

    const key=progressionAnnouncementQueue.shift();
    if(!key)return;

    const stack=$('#progressionNoticeStack');
    if(!stack)return;

    progressionAnnouncementActive=true;

    const parts=key.split(':');
    const section=parts[0];
    const reward=parts.slice(1).join(':');

    const notice=document.createElement('div');
    notice.className='progression-unlock-notice';

    const title=document.createElement('b');
    const detail=document.createElement('span');

    if(section==='commendation'){
        const award=CI_COMMENDATIONS.find(a=>a.id===reward);

        if(!award||devAccessActive()){
            progressionAnnouncementActive=false;
            progressionShowNextAnnouncement();
            return;
        }

        notice.classList.add(
            'progression-commendation-unlock'
        );

        notice.classList.toggle(
            'progression-distinguished-unlock',
            award.kind==='distinguished'
        );

        title.textContent=award.kind==='distinguished'?
            'DISTINGUISHED COMMENDATION EARNED':
            award.kind==='ribbon'?
            'CAMPAIGN SERVICE RIBBON EARNED':
            'OPERATIONAL COMMENDATION EARNED';

        detail.textContent=award.name+' // COMMAND PROFILE';

        const artwork=ciCreateCommendationArtwork(
            award,true
        );

        artwork.classList.add(
            'progression-commendation-art'
        );

        notice.appendChild(artwork);

    }else if(section==='hangar'){
        const wraith=reward==='ISR-69 // TarTak Wraith';

        notice.classList.toggle(
            'progression-wraith-unlock',wraith
        );

        title.textContent=wraith?
            'EXPERIMENTAL ASSET AUTHORIZED':
            'NEW ISR ASSET AUTHORIZED';

        detail.textContent=wraith?
            reward+' // ALL SEVEN CAMPAIGNS COMPLETE // HANGAR':
            'HANGAR // '+reward;

    }else if(section==='profile'){
        title.textContent='NEW ISR CAPABILITY AVAILABLE';
        detail.textContent='COMMAND PROFILE // '+reward;
    }else if(section==='campaign'){
        title.textContent='CAMPAIGN MISSION AVAILABLE';
        detail.textContent=reward;
    }else if(section==='global'){
        title.textContent=reward.startsWith('OA:')?'NEW OPERATIONAL AREA AVAILABLE':'COLLECTION PLANNING AVAILABLE';
        detail.textContent='GLOBAL OPERATIONS // '+reward.replace(/^OA:/,'');
    }else{
        title.textContent='NEW ARCADE AREA AVAILABLE';
        detail.textContent='ARCADE // OA '+reward;
    }

    notice.appendChild(title);
    notice.appendChild(detail);
    stack.appendChild(notice);

    setTimeout(()=>{
        notice.classList.add('leaving');

        setTimeout(()=>{
            notice.remove();
            progressionAnnouncementActive=false;
            progressionShowNextAnnouncement();
        },350);
    },3000);
}
function progressionCollectUnlocks(){
    if(devProgressionSimulationActive()||devProgressionBypassActive())return [];
    const state=progressionNoticeState(false);
    const current=progressionSnapshot();
    const added=current.filter(k=>!state.seen.includes(k));
    if(!added.length)return [];
    state.seen.push(...added);
    state.unread.push(...added);
    if(!devProgressionSimulationActive()&&!devProgressionBypassActive())localStorage.setItem(PROGRESSION_NOTICE_KEY,JSON.stringify(state));
    refreshProgressionBadges();
    ciRadioHangarUnlocks(added);progressionQueueAnnouncements(added);
    return added;
}
const COMMAND_PROFILE_CAMPAIGNS=[
 {series:'01',oa:'KESTREL',complete:'ci-c01-complete'},
 {series:'02',oa:'VANTAGE',complete:'ci-c02-complete'},
 {series:'03',oa:'VERDANT',complete:'ci-c03-05-complete'},
 {series:'04',oa:'MIRAGE',complete:'ci-c04-05-complete'},
 {series:'05',oa:'TEMPEST',complete:'ci-c05-05-complete'},
 {series:'06',oa:'ARCTIC',complete:'ci-c06-05-complete'},
 {series:'07',oa:'ECLIPSE',complete:'ci-c07-01-complete'}
];
function refreshCommandProfile(){
  const done=COMMAND_PROFILE_CAMPAIGNS.filter(c=>localStorage.getItem(c.complete)==='1').length;
  const campaignCards=$('#profileCampaignCards'),tier=$('#profileTier'),bar=$('#profileProgress'),txt=$('#profileProgressText'),isr=$('#profileISR');
  if(campaignCards){campaignCards.replaceChildren();COMMAND_PROFILE_CAMPAIGNS.forEach(c=>{const tab=document.querySelector('[data-campaign-oa="'+c.oa+'"]'),oaName=tab?.querySelector('b')?.textContent.replace(/^\d+\s*\/\/\s*/,'')||c.oa,descriptor=tab?.querySelector('span')?.textContent||'',complete=progressionComplete(c.complete),simulated=devProgressionSimulationActive()&&localStorage.getItem(c.complete)!=='1'&&simulatedProgressionComplete(c.complete),status=complete?(simulated?'SIMULATED':'COMPLETE'):devProgressionBypassActive()?'DEV ACCESS':(c.series==='07'?ciEclipseMissionAvailability().campaign:campaignMissionUnlocked(c.series+'-01'))?'AVAILABLE':'LOCKED',card=document.createElement('div'),label=document.createElement('span'),state=document.createElement('b'),detail=document.createElement('small');card.className='profile-card';card.dataset.state=status.toLowerCase().replaceAll(' ','-');label.textContent='CAMPAIGN '+c.series;state.textContent=status;detail.textContent='OA '+oaName+' // '+descriptor;card.append(label,state,detail);campaignCards.appendChild(card)})}
  if(tier)tier.textContent=done>=2?'NETWORK QUALIFIED':done===1?'OPERATIONAL':'FOUNDATION';if(bar)bar.style.width=(done/COMMAND_PROFILE_CAMPAIGNS.length*100)+'%';if(txt)txt.textContent='OPERATIONAL EXPERIENCE // '+done+' / '+COMMAND_PROFILE_CAMPAIGNS.length+' CAMPAIGNS COMPLETE';
  if(isr){const names={'#dce5e8':'TACTICAL WHITE','#4da3ff':'ISR BLUE','#d8a83e':'COMMAND GOLD','#55d66b':'FIELD GREEN'};isr.textContent=visualSettings.isrSymbol+' // '+(names[visualSettings.isrColor]||'CUSTOM');}
    normalizeISRCapability();

    const cap=$('#profileCapability');
    const help=$('#profileCapabilityHelp');
    const asset=ciISRAsset(isrCapability);

    if(cap){
        cap.textContent=asset.designation+' // '+asset.name;
    }

    if(help){
        help.textContent=asset.benefit+
            ' // MANAGE ASSETS IN HANGAR';
    }
}
function setISRCapability(k){
    if(!isrCapabilityUnlocked(k))return;

    if(devAccessActive()){
        ciDeveloperISRSelection=k;
    }else{
        ciDeveloperISRSelection=null;
        localStorage.setItem(ISR_CAPABILITY_KEY,k);
    }

    isrCapability=k;
    refreshCommandProfile();
    sound('click');
}
function rotateCommandBackground(){const maps=["url('assets/maps/oa-kestrel-overscan.webp')","url('assets/maps/oa-vantage-overscan.webp')","url('assets/maps/oa-verdant-overscan.webp')","url('assets/maps/oa-mirage-overscan.webp')","url('assets/maps/oa-tempest-overscan.webp')"];const raw=sessionStorage.getItem('ci-command-bg-index');let last=raw===null?-1:Number(raw),next;if(last<0||!Number.isFinite(last))next=Math.floor(Math.random()*maps.length);else if(maps.length>1){const choices=maps.map((_,i)=>i).filter(i=>i!==last);next=choices[Math.floor(Math.random()*choices.length)]}else next=0;sessionStorage.setItem('ci-command-bg-index',String(next));const home=document.getElementById('mainMenu');if(home)home.style.setProperty('--ci-command-bg',maps[next]);document.documentElement.style.setProperty('--ci-command-bg',maps[next])}
function ciCreateHangarArtwork(key,unlocked){
    const ns='http://www.w3.org/2000/svg';

    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 200 126');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    svg.setAttribute('class','hangar-airframe');

    function element(tag,attrs){
        const el=document.createElementNS(ns,tag);
        Object.entries(attrs).forEach(
            ([k,v])=>el.setAttribute(k,String(v))
        );
        svg.appendChild(el);
        return el;
    }

    if(!unlocked){
        element('rect',{
            x:78,y:49,width:44,height:36,rx:4,
            class:'hangar-lock-body'
        });

        element('path',{
            d:'M86 49 V38 A14 14 0 0 1 114 38 V49',
            class:'hangar-lock-shackle'
        });

        element('circle',{
            cx:100,cy:63,r:4,
            class:'hangar-lock-keyhole'
        });

        element('path',{
            d:'M100 64 V74',
            class:'hangar-lock-shackle'
        });

        return svg;
    }

    element('path',{
        d:CI_ISR_AIRFRAMES[key]||CI_ISR_AIRFRAMES.STANDARD,
        class:'hangar-airframe-body'
    });

    element('path',{
        d:'M100 20 V92',
        class:'hangar-airframe-detail'
    });

    if(key==='ORACLE')ciOracleDome(svg);
    return svg;
}

function refreshHangar(){
    const grid=$('#hangarGrid');
    if(!grid)return;

    normalizeISRCapability();

    const authorized=CI_ISR_ASSETS.filter(
        a=>isrCapabilityUnlocked(a.key)
    ).length;

    $('#hangarAuthorized').textContent=
        String(authorized).padStart(2,'0')+
        ' / '+String(CI_ISR_ASSETS.length).padStart(2,'0')+' ASSETS AUTHORIZED';

    const devStatus=$('#hangarDevStatus');

    if(devStatus){
        devStatus.hidden=!devAccessActive();
        devStatus.textContent=devProgressionSimulationActive()?
            'SIMULATED PROGRESSION // TEMPORARY ASSET SELECTION':
            'DEVELOPER ACCESS // TEMPORARY ASSET SELECTION';
    }

    grid.replaceChildren();

    CI_ISR_ASSETS.forEach(asset=>{
        const unlocked=isrCapabilityUnlocked(asset.key);
        const active=unlocked&&isrCapability===asset.key;
        const experimental=asset.key==='WRAITH';
        const card=document.createElement('button');

        card.type='button';
        card.className='hangar-asset-card';
        card.dataset.asset=asset.key;
        card.disabled=!unlocked;

        card.classList.toggle('hangar-locked',!unlocked);
        card.classList.toggle('hangar-selected',active);
        card.classList.toggle(
            'hangar-experimental',experimental&&unlocked
        );

        card.setAttribute('aria-pressed',String(active));

        const designation=document.createElement('span');
        designation.className='hangar-designation';
        designation.textContent=experimental&&!unlocked?
            'ISR-\u2588\u2588':asset.designation;

        const artwork=document.createElement('div');
        artwork.className='hangar-artwork';
        artwork.dataset.airframe=asset.key;
        artwork.setAttribute('aria-hidden','true');
        artwork.appendChild(ciCreateHangarArtwork(asset.key,unlocked));

        const name=document.createElement('b');
        name.className='hangar-asset-name';
        name.textContent=unlocked?asset.name:'[REDACTED]';

        const detail=document.createElement('small');
        detail.className='hangar-asset-detail';
        detail.textContent=unlocked?
            asset.benefit:asset.requirement;

        const status=document.createElement('span');
        status.className='hangar-asset-status';
        const earned=ciISRCapabilityEarned(asset.key);
        const simulated=unlocked&&devProgressionSimulationActive();
        const temporary=unlocked&&!earned&&devProgressionBypassActive();

        status.textContent=active?
            (devAccessActive()?'ACTIVE // DEV':'ACTIVE'):
            simulated?'SIMULATED':
            temporary?'DEV ACCESS':
            unlocked?'AVAILABLE':
            experimental?'CLASSIFIED':'LOCKED';

        card.append(
            designation,artwork,name,detail,status
        );

        card.addEventListener('click',()=>{
            setISRCapability(asset.key);
            refreshHangar();
        });

        grid.appendChild(card);
    });

    const selected=ciISRAsset(isrCapability);

    $('#hangarActiveName').textContent=
        selected.designation+' // '+selected.name;

    $('#hangarActiveDetail').textContent=
        selected.description;

    $('#hangarActiveName').classList.toggle(
        'hangar-wraith-active',selected.key==='WRAITH'
    );
}

/* HANGAR // CLASSIFIED DISPLAY EFFECTS */
const ciHangarScrambleState=new Map();

function tickHangarClassification(){
    const menu=$('#hangarMenu');

    if(!menu||menu.classList.contains('hidden')){
        ciHangarScrambleState.clear();
        return;
    }

    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        menu.querySelectorAll('.hangar-locked .hangar-asset-name').forEach(
            label=>{
                label.textContent='[REDACTED]';
                label.classList.remove('hangar-scrambling');
            }
        );
        ciHangarScrambleState.clear();
        return;
    }

    const now=performance.now();

    menu.querySelectorAll('.hangar-locked').forEach(card=>{
        const key=card.dataset.asset;
        const label=card.querySelector('.hangar-asset-name');

        if(!label)return;

        let state=ciHangarScrambleState.get(key);

        if(!state){
            state={
                next:now+4000+Math.random()*5000,
                end:0,
                frame:0
            };
            ciHangarScrambleState.set(key,state);
        }

        if(now>=state.next){
            state.end=now+300+Math.random()*300;
            state.frame=Math.floor(
                Math.random()*GLOBAL_OA_SCRAMBLE_FRAMES.length
            );
            state.next=state.end+4000+Math.random()*5000;
        }

        const scrambling=now<state.end;

        const text=scrambling?
            GLOBAL_OA_SCRAMBLE_FRAMES[state.frame]:
            '[REDACTED]';

        if(label.textContent!==text){
            label.textContent=text;
        }

        label.classList.toggle(
            'hangar-scrambling',scrambling
        );
    });
}

setInterval(tickHangarClassification,120);

/* HANGAR // MENU NAVIGATION */
function openHangar(){ciSelectMusicContext('strategic');
    if(!devAccessActive()){
        ciFirstVisitMark('hangar');
        progressionMarkRead('hangar');
    }
    normalizeISRCapability();
    refreshHangar();
    $('#mainMenu').classList.add('hidden');
    $('#hangarMenu').classList.remove('hidden');
}

function closeHangar(){ciSelectMusicContext('title');
    $('#hangarMenu').classList.add('hidden');
    $('#mainMenu').classList.remove('hidden');
}

/* CI command profile commendation renderer */

let ciSelectedCommendation=null;

function ciCommendationElement(tag,className,text){
 const element=document.createElement(tag);

 if(className)element.className=className;

 if(text!==undefined)element.textContent=text;

 return element;
}

/* CI individual commendation artwork */

const CI_COMMENDATION_ART=Object.freeze({
 'service-eclipse':{
  colors:['#542783','#86efac','#24143d']
 },
 'orbital-sentinel':{
  metal:'#c084fc',ribbon:'#34204e',symbol:'orbital-sentinel'
 },
 'cyber-superiority':{
  metal:'#86efac',ribbon:'#542783',symbol:'cyber-superiority'
 },
 'against-all-odds':{
  metal:'#c4b5fd',ribbon:'#243c35',symbol:'against-all-odds'
 },
 'beyond-the-horizon':{
  metal:'#e4c77d',ribbon:'#542783',symbol:'beyond-the-horizon'
 },
 'service-kestrel':{
  colors:['#626d42','#c6b68c','#8b794a']
 },
 'service-vantage':{
  colors:['#365c80','#b4c8d7','#20394f']
 },
 'service-verdant':{
  colors:['#286044','#a9bf79','#183a2b']
 },
 'service-mirage':{
  colors:['#b28b51','#e6cfaa','#805b32']
 },
 'service-tempest':{
  colors:['#554662','#b1a3c2','#303441']
 },
 'service-polaris':{
  colors:['#7ba9c5','#edf5fa','#385570']
 },
 'first-contact':{
  metal:'#b68a58',ribbon:'#743f36',symbol:'star'
 },
 'precision-operator':{
  metal:'#c6d0d7',ribbon:'#344e68',symbol:'target'
 },
 'intelligence-excellence':{
  metal:'#c6d0d7',ribbon:'#3e6458',symbol:'eye'
 },
 'guardian':{
  metal:'#c6d0d7',ribbon:'#4e586a',symbol:'shield'
 },
 'unbroken':{
  metal:'#d5b361',ribbon:'#6d393a',symbol:'link'
 },
 'endurance':{
  metal:'#c6d0d7',ribbon:'#38596a',symbol:'clock'
 },
 'relentless':{
  metal:'#d5b361',ribbon:'#584368',symbol:'timer'
 },
 'veteran-operator':{
  metal:'#d5b361',ribbon:'#525c39',symbol:'chevrons'
 },
 'distinguished-service':{
  metal:'#d5b361',ribbon:'#51442b',symbol:'service'
 },
 'spectrum-dominance':{
  metal:'#d5b361',ribbon:'#344759',symbol:'spectrum'
 },
 'all-seeing-eye':{metal:'#e4c77d',ribbon:'#206567',symbol:'oracle'},
 'wraith-operator':{
  metal:'#d5b361',ribbon:'#292e35',symbol:'wraith'
 },
 'order-of-the-vanguard':{
  metal:'#e4c77d',ribbon:'#58343c',symbol:'crown'
 }
});

function ciCommendationSvg(tag,attributes={}){
 const node=document.createElementNS(
  'http://www.w3.org/2000/svg',
  tag
 );

 Object.entries(attributes).forEach(([key,value])=>{
  node.setAttribute(key,String(value));
 });

 return node;
}

function ciCommendationSvgAdd(parent,tag,attributes={}){
 const node=ciCommendationSvg(tag,attributes);

 parent.appendChild(node);

 return node;
}

function ciCommendationDrawSymbol(svg,symbol,metal){
 const add=(tag,attrs)=>
  ciCommendationSvgAdd(svg,tag,attrs);

 const line=(d,width=2.5)=>
  add('path',{
   d,
   fill:'none',
   stroke:metal,
   'stroke-width':width,
   'stroke-linecap':'round',
   'stroke-linejoin':'round'
  });

 const solid=d=>add('path',{d,fill:metal});

 const circle=(cx,cy,r,fill='none')=>
  add('circle',{
   cx,cy,r,fill,
   stroke:metal,
   'stroke-width':2
  });

 switch(symbol){

  case 'star':
   solid('M40 43 L44 55 L57 55 L47 63 L51 76 L40 68 L29 76 L33 63 L23 55 L36 55 Z');
   break;

  case 'target':
   circle(40,61,12);
   line('M40 43 V53 M40 69 V79 M22 61 H32 M48 61 H58');
   circle(40,61,3,metal);
   break;

  case 'eye':
   line('M22 61 Q40 39 58 61 Q40 83 22 61 Z');
   circle(40,61,7,metal);
   add('circle',{cx:40,cy:61,r:3,fill:'#263239'});
   break;

  case 'shield':
   solid('M40 43 L54 49 V61 Q54 73 40 79 Q26 73 26 61 V49 Z');
   add('path',{
    d:'M32 61 L38 67 L48 54',
    fill:'none',
    stroke:'#263239',
    'stroke-width':3
   });
   break;

  case 'link':{
   const group=add('g',{
    transform:'rotate(-40 40 61)',
    fill:'none',
    stroke:metal,
    'stroke-width':3
   });

   ciCommendationSvgAdd(group,'rect',{
    x:24,y:54,width:21,height:14,rx:6
   });

   ciCommendationSvgAdd(group,'rect',{
    x:35,y:54,width:21,height:14,rx:6
   });

   break;
  }

  case 'clock':
  case 'timer':
   circle(40,61,13);
   line('M40 51 V61 L48 66');

   if(symbol==='timer'){
    line('M35 44 H45 M40 44 V48',3);
   }

   break;

  case 'chevrons':
   line('M27 57 L40 45 L53 57 M27 67 L40 55 L53 67 M27 77 L40 65 L53 77',3.5);
   break;

  case 'service':
   solid('M40 45 L44 56 L56 56 L47 63 L50 75 L40 68 L30 75 L33 63 L24 56 L36 56 Z');
   line('M24 72 Q17 60 24 49 M56 72 Q63 60 56 49',2);
   break;

  case 'spectrum':
   circle(40,61,3,metal);
   line('M32 53 Q24 61 32 69 M48 53 Q56 61 48 69');
   line('M26 47 Q12 61 26 75 M54 47 Q68 61 54 75',2);
   break;

  case 'oracle':
   line('M20 61 Q40 38 60 61 Q40 84 20 61 Z');
   circle(40,61,8);
   circle(40,61,3,metal);
   break;
  case 'wraith':{
   const airframe=
    typeof CI_ISR_AIRFRAMES!=='undefined'
     ?CI_ISR_AIRFRAMES.WRAITH:null;

   if(typeof airframe==='string'&&airframe){
    add('path',{
     d:airframe,
     transform:'translate(40 61) scale(.17) translate(-100 -63)',
     fill:metal
    });
   }else{
    solid('M40 43 L45 55 L58 67 L46 65 L40 76 L34 65 L22 67 L35 55 Z');
   }

   break;
  }

  case 'orbital-sentinel':
   line('M40 47 L51 52 V63 Q51 71 40 77 Q29 71 29 63 V52 Z',2.5);
   line('M20 67 Q16 60 32 52 Q49 44 60 54 Q65 61 49 70 Q31 80 20 67 Z',1.5);
   circle(57,52,2,'#86efac');
   break;

  case 'cyber-superiority':
   line('M40 46 L54 52 V64 Q54 72 40 78 Q26 72 26 64 V52 Z',2.5);
   line('M40 52 V72 M40 58 H32 V54 M40 63 H48 V57 M40 68 H33',2);
   circle(32,54,2,'#c084fc');
   circle(48,57,2,'#c084fc');
   circle(33,68,2,'#c084fc');
   break;

  case 'against-all-odds':
   solid('M40 44 L46 59 L57 72 L44 68 L40 77 L36 68 L23 72 L34 59 Z');
   line('M22 61 Q17 48 32 46 M58 61 Q63 48 48 46',2);
   line('M30 78 Q40 84 50 78',1.5);
   circle(40,58,2,'#86efac');
   break;

  case 'beyond-the-horizon':
   circle(40,61,15,metal);
   circle(35,57,13,'#542783');
   line('M20 70 Q40 52 60 70',2);
   circle(54,49,2,'#86efac');
   line('M25 79 H55',2);
   break;

  case 'crown':
   solid('M23 49 L33 57 L40 45 L47 57 L57 49 L53 72 H27 Z');
   line('M27 77 H53',3);
   break;
 }
}

function ciCreateCommendationArtwork(award,earned){
 const artwork=ciCommendationElement(
  'span',
  'ci-award-artwork ci-award-artwork-'+award.kind
 );

 artwork.setAttribute('aria-hidden','true');
 artwork.dataset.award=award.id;
 artwork.dataset.earned=String(earned);

 const design=CI_COMMENDATION_ART[award.id];

 if(!design)return artwork;

 const ribbon=award.kind==='ribbon';

 const svg=ciCommendationSvg('svg',{
  viewBox:ribbon?'0 0 100 48':'0 0 80 90',
  focusable:'false',
  'aria-hidden':'true',
  preserveAspectRatio:'xMidYMid meet'
 });

 const add=(tag,attrs)=>
  ciCommendationSvgAdd(svg,tag,attrs);

 if(ribbon){
  const [base,accent,secondary]=design.colors;

  add('rect',{
   x:2,y:3,width:96,height:42,rx:2,
   fill:base,stroke:'#a4adaf'
  });

  [
   [7,7,accent],
   [20,10,secondary],
   [43,14,accent],
   [70,10,secondary],
   [86,7,accent]
  ].forEach(([x,width,fill])=>{
   add('rect',{x,y:4,width,height:40,fill});
  });

  for(let x=4;x<98;x+=3){
   add('path',{
    d:'M'+x+' 4 V44',
    stroke:'#ffffff',
    'stroke-width':.7,
    opacity:.13
   });
  }

  add('path',{
   d:'M3 4 H97 M3 44 H97',
   stroke:'#ffffff',
   opacity:.4
  });

 }else{
  const metal=design.metal;
  const distinguished=award.kind==='distinguished';

  add('path',{
   d:'M14 2 H66 L57 31 L40 41 L23 31 Z',
   fill:design.ribbon,
   stroke:metal,
   'stroke-width':.8
  });

  add('path',{
   d:'M24 3 L30 34 M56 3 L50 34',
   stroke:metal,
   'stroke-width':4,
   fill:'none'
  });

  add('path',{
   d:'M40 3 V38',
   stroke:metal,
   'stroke-width':6
  });

  if(distinguished){
   add('path',{
    d:'M40 33 L48 39 L58 37 L62 47 L70 53 L66 62 L70 72 L60 77 L54 86 L44 83 L40 89 L32 83 L22 86 L17 77 L8 72 L12 62 L8 53 L17 47 L22 37 L32 39 Z',
    fill:metal,
    stroke:'#88713f',
    'stroke-width':1
   });
  }else{
   add('circle',{
    cx:40,cy:61,r:26,
    fill:metal,
    stroke:'#69767d',
    'stroke-width':.8
   });
  }

  add('circle',{
   cx:40,cy:61,r:22,
   fill:distinguished?'#352d1e':'#263239',
   stroke:'#10191e',
   'stroke-width':1
  });

  add('circle',{
   cx:40,cy:61,r:19,
   fill:'none',
   stroke:metal,
   'stroke-width':.8
  });

  ciCommendationDrawSymbol(
   svg,
   design.symbol,
   metal
  );
 }

 artwork.appendChild(svg);

 return artwork;
}

/* End CI individual commendation artwork */
/* CI commendation qualification progress */

function ciCommendationFormatDuration(seconds){
 const safe=Number.isSafeInteger(seconds)&&seconds>=0
  ?seconds:0;

 const minutes=Math.floor(safe/60);
 const remainder=safe%60;

 return String(minutes).padStart(2,'0')+
  ':'+
  String(remainder).padStart(2,'0');
}

function ciCommendationQualificationProgress(award,state){
 if(!award||!state)return null;

 const earned=Array.isArray(state.earned)
  ?state.earned:[];

 const proficiency=Array.isArray(state.proficiency)
  ?state.proficiency:[];

 const completed=earned.includes(award.id);

 function safe(value){
  return Number.isSafeInteger(value)&&value>=0
   ?value:0;
 }

 function metric(label,current,target,unit,remaining){
  const actual=safe(current);
  const progress=completed
   ?target:Math.min(actual,target);

  const format=value=>unit==='time'
   ?ciCommendationFormatDuration(value)
   :String(value);

  return {
   label,
   current:progress,
   target,
   percent:target>0?progress/target*100:0,
   value:format(progress)+' / '+format(target),
   remaining:completed
    ?'QUALIFICATION COMPLETE'
    :remaining(Math.max(0,target-progress)),
   completed
  };
 }

 if(award.kind==='ribbon'){
  return metric(
   'CAMPAIGN COMPLETION',
   completed?1:0,
   1,
   'count',
   ()=>'COMPLETE THE ASSOCIATED CAMPAIGN.'
  );
 }

 switch(award.id){

  case 'first-contact':
   return metric(
    'SUCCESSFUL CAMPAIGN MISSIONS',
    safe(state.missionsCompleted),
    1,
    'count',
    ()=>'COMPLETE A CAMPAIGN MISSION SUCCESSFULLY.'
   );

  case 'intelligence-excellence':
   return metric(
    'CORRECT DISPOSITIONS',
    state.correctDispositions,
    100,
    'count',
    n=>n+' CORRECT DISPOSITIONS REMAINING.'
   );

  case 'unbroken':
   return metric(
    'CONSECUTIVE VICTORIES',
    state.consecutiveVictories,
    5,
    'count',
    n=>n+' ADDITIONAL CONSECUTIVE VICTORIES REQUIRED.'
   );

  case 'endurance':
  case 'relentless':{
   const endurance=award.id==='endurance';
   const target=endurance?900:1800;
   const requiredCorrect=endurance?10:20;

   const qualified=endurance?
    state.bestEnduranceSeconds:
    state.bestRelentlessSeconds;

   const progress=state.earned.includes(award.id)?
    target:qualified;

   return metric(
    'BEST QUALIFIED ARCADE SESSION',
    progress,
    target,
    'time',
    n=>ciCommendationFormatDuration(n)+
     ' ADDITIONAL QUALIFIED ACTIVE TIME REQUIRED. '+
     'COMPLETE AT LEAST '+requiredCorrect+
     ' CORRECT DISPOSITIONS IN THE SAME SESSION.'
   );
  }

  case 'veteran-operator':
   return metric(
    'SUCCESSFUL CAMPAIGN MISSIONS',
    state.missionsCompleted,
    50,
    'count',
    n=>n+' SUCCESSFUL CAMPAIGN MISSIONS REMAINING.'
   );

  case 'beyond-the-horizon':
  case 'distinguished-service':{
   const keys=Object.keys(CI_COMMENDATION_SERVICE_KEYS).filter(
    id=>award.id==='beyond-the-horizon'||id!=='service-eclipse'
   );
   const count=keys.filter(id=>earned.includes(id)).length;
   return metric(
    'CAMPAIGNS COMPLETED',
    count,
    keys.length,
    'count',
    n=>n+' CAMPAIGNS REMAINING.'
   );
  }

  case 'spectrum-dominance':{
   const count=CI_COMMENDATION_OAS.filter(
    oa=>proficiency.includes(oa)
   ).length;

   return metric(
    'OPERATIONAL PROFICIENCY',
    count,
    6,
    'count',
    n=>n+' OPERATIONAL AREAS REMAINING.'
   );
  }

  case 'order-of-the-vanguard':{
   const count=CI_COMMENDATIONS.filter(
    item=>item.id!==award.id&&earned.includes(item.id)
   ).length;

   return metric(
    'PREREQUISITE COMMENDATIONS',
    count,
    CI_COMMENDATIONS.length-1,
    'count',
    n=>n+' ADDITIONAL COMMENDATIONS REQUIRED.'
   );
  }

  default:
   return null;
 }
}

function ciAppendCommendationQualification(detail,award,state){
 const progress=ciCommendationQualificationProgress(
  award,
  state
 );

 if(progress){
  const section=ciCommendationElement(
   'div',
   'ci-award-qualification'
  );

  const heading=ciCommendationElement(
   'div',
   'ci-award-qualification-heading'
  );

  heading.append(
   ciCommendationElement(
    'span',
    'ci-award-qualification-label',
    progress.label
   ),
   ciCommendationElement(
    'b',
    'ci-award-qualification-value',
    progress.value
   )
  );

  const track=ciCommendationElement(
   'div',
   'ci-award-qualification-track'
  );

  track.setAttribute('role','progressbar');
  track.setAttribute('aria-label',progress.label);
  track.setAttribute('aria-valuemin','0');
  track.setAttribute('aria-valuemax',String(progress.target));
  track.setAttribute('aria-valuenow',String(progress.current));
  track.setAttribute('aria-valuetext',progress.value);

  const fill=ciCommendationElement(
   'i',
   'ci-award-qualification-fill'
  );

  fill.style.width=progress.percent+'%';

  track.appendChild(fill);

  section.append(
   heading,
   track,
   ciCommendationElement(
    'small',
    'ci-award-qualification-remaining',
    progress.remaining
   )
  );

  detail.appendChild(section);
 }

 if(award.id==='spectrum-dominance'){
  const grid=ciCommendationElement(
   'div',
   'ci-award-proficiency-grid'
  );

  const completed=state.earned.includes(award.id);

  CI_COMMENDATION_OAS.forEach(oa=>{
   const qualified=completed||
    state.proficiency.includes(oa);

   const item=ciCommendationElement(
    'span',
    'ci-award-proficiency-item',
    oa+' // '+(qualified?'QUALIFIED':'PENDING')
   );

   item.dataset.qualified=String(qualified);

   grid.appendChild(item);
  });

  detail.appendChild(grid);
 }

 if(!progress){
  const earned=state.earned.includes(award.id);

  detail.appendChild(
   ciCommendationElement(
    'small',
    'ci-award-qualification-remaining',
    earned
     ?'QUALIFICATION COMPLETE'
     :'AWARDED UPON SUCCESSFUL COMPLETION OF THE SPECIFIED REQUIREMENTS.'
   )
  );
 }
}

/* End CI commendation qualification progress */
function ciShowCommendationDetail(id){
 const award=CI_COMMENDATIONS.find(item=>item.id===id);
 const detail=$('#profileCommendationDetail');

 if(!award||!detail)return;

 const state=ciCommendationRead();
 const earned=state.earned.includes(id);

 ciSelectedCommendation=id;

 detail.replaceChildren();

 const heading=ciCommendationElement(
  'b',
  'ci-award-detail-title',
  award.name
 );

 const status=ciCommendationElement(
  'span',
  'ci-award-detail-status',
  earned?'COMMENDATION EARNED':'QUALIFICATION REQUIRED'
 );

 status.dataset.earned=String(earned);

 const description=ciCommendationElement(
  'p',
  'ci-award-detail-description',
  award.description
 );

 detail.append(heading,status,description);

 ciAppendCommendationQualification(
  detail,
  award,
  state
 );

 document.querySelectorAll(
  '#profileCommendationView .ci-award-card'
 ).forEach(card=>{
  const selected=card.dataset.award===id;

  card.classList.toggle('selected',selected);

  card.setAttribute(
   'aria-pressed',
   String(selected)
  );
 });
}

function ciCreateCommendationCard(award,state){
 const earned=state.earned.includes(award.id);

 const unread=earned&&
  state.unread.includes(award.id)&&
  !devAccessActive();

 const card=ciCommendationElement(
  'button',
  'ci-award-card ci-award-'+award.kind
 );

 card.type='button';

 card.dataset.award=award.id;

 card.dataset.earned=String(earned);

 card.classList.toggle('earned',earned);

 card.classList.toggle('locked',!earned);

 card.setAttribute('aria-pressed','false');

 card.setAttribute(
  'aria-label',
  award.name+' // '+(earned?'EARNED':'LOCKED')
 );

 const artwork=ciCreateCommendationArtwork(
  award,
  earned
 );

 const name=ciCommendationElement(
  'span',
  'ci-award-name',
  award.name
 );

 const status=ciCommendationElement(
  'span',
  'ci-award-status',
  earned?'EARNED':'LOCKED'
 );

 card.append(artwork,name,status);

 if(unread){
  const badge=ciCommendationElement(
   'span',
   'ci-award-new',
   'NEW'
  );

  card.appendChild(badge);
 }

 card.addEventListener(
  'click',
  ()=>{
    if(ciCommendationMarkRead(award.id)){
     const indicator=card.querySelector('.ci-award-new');
     if(indicator)indicator.remove();

     const badge=$('#profileCommendationNew');
     if(badge){
      badge.hidden=devAccessActive()||
       !ciCommendationRead().unread.length;
     }

     refreshProgressionBadges();
    }

    ciShowCommendationDetail(award.id);
   }
 );

 return card;
}

function ciRefreshCommendationProfile(){
 const ribbons=$('#profileServiceRibbons');
 const medals=$('#profileAchievementMedals');
 const distinguished=$('#profileDistinguishedMedals');

 if(!ribbons||!medals||!distinguished)return;

 const state=ciCommendationRead();

 const containers={
  ribbon:ribbons,
  medal:medals,
  distinguished:distinguished
 };

 Object.values(containers).forEach(
  container=>container.replaceChildren()
 );

 CI_COMMENDATIONS.forEach(award=>{
  const container=containers[award.kind];

  if(container){
   container.appendChild(
    ciCreateCommendationCard(award,state)
   );
  }
 });

 const total=CI_COMMENDATIONS.length;

 const earned=CI_COMMENDATIONS.filter(
  award=>state.earned.includes(award.id)
 ).length;

 const count=$('#profileCommendationCount');

 if(count){
  count.textContent=
   String(earned).padStart(2,'0')+
   ' / '+
   String(total).padStart(2,'0');
 }

 const progress=$('#profileCommendationProgress');

 if(progress){
  progress.style.width=
   (total?earned/total*100:0)+'%';
 }

 const devNotice=$('#profileCommendationDevNotice');

 if(devNotice){
  devNotice.hidden=!devAccessActive();
 }

 const unreadBadge=$('#profileCommendationNew');

 if(unreadBadge){
  unreadBadge.hidden=
   devAccessActive()||!state.unread.length;
 }

 if(ciSelectedCommendation&&
    CI_COMMENDATIONS.some(
     award=>award.id===ciSelectedCommendation
    )){
  ciShowCommendationDetail(ciSelectedCommendation);
 }else{
  const detail=$('#profileCommendationDetail');

  if(detail){
   detail.textContent=
    'SELECT A COMMENDATION TO REVIEW QUALIFICATION REQUIREMENTS.';
  }
 }
}

/* End CI command profile commendation renderer */
/* CI command profile view navigation */

function ciSelectCommandProfileView(view){
 const commendations=view==='commendations';

 const recordTab=$('#profileRecordTab');
 const commendationTab=$('#profileCommendationTab');
 const recordView=$('#profileRecordView');
 const commendationView=$('#profileCommendationView');

 if(!recordTab||!commendationTab||!recordView||!commendationView)return;

 recordTab.classList.toggle('active',!commendations);
 commendationTab.classList.toggle('active',commendations);

 recordTab.setAttribute('aria-selected',String(!commendations));
 commendationTab.setAttribute('aria-selected',String(commendations));

 recordView.hidden=commendations;
 commendationView.hidden=!commendations;

 if(commendations){
  ciRefreshCommendationProfile();
 }

 const panel=document.querySelector('#commandProfileMenu .command-profile-panel');
 if(panel)panel.scrollTop=0;
}

/* End CI command profile view navigation */
function openCommandProfile(){ciSelectMusicContext('strategic');ciSelectedCommendation=null;ciRefreshCommendationProfile();ciSelectCommandProfileView("record");ciFirstVisitMark('profile');progressionMarkRead('profile');refreshCommandProfile();$('#mainMenu').classList.add('hidden');$('#commandProfileMenu').classList.remove('hidden')}
function closeCommandProfile(){ciSelectMusicContext('title');$('#commandProfileMenu').classList.add('hidden');$('#mainMenu').classList.remove('hidden')}


// v0.10.0 // GLOBAL FOUNDATION PROTOTYPE
let globalSelectedOA=null;
const GLOBAL_OA={KESTREL:'MOUNTAIN-COAST // FOUNDATION',VANTAGE:'URBAN-INDUSTRIAL // NETWORK',VERDANT:'TROPICAL RIVER-COAST // PREVIEW',MIRAGE:'ARID ROUTE-LOGISTICS // SUPPLY NODES',TEMPEST:'MARITIME ARCHIPELAGO // INTERDICTION',ARCTIC:'POLARIS // HIGH-NORTH ISLANDS',ECLIPSE:'ORBITAL // INTERCEPTION',RETRO:'LEGACY SIMULATION // CONTACT IMMINENT // NO TERRAIN'};
/* GLOBAL OA IDENTITY CLASSIFICATION
   Display-only progression; existing activity unlocks remain unchanged. */
function globalOAIdentityRevealed(oa){
    if(oa==='ECLIPSE'){
        return ciEclipseMissionAvailability().campaign;
    }
    if(oa==='KESTREL'||oa==='RETRO'||devProgressionBypassActive())return true;
    const prerequisites={
        VANTAGE:'ci-c01-complete',
        VERDANT:'ci-c02-complete',
        MIRAGE:'ci-c03-05-complete',
        TEMPEST:'ci-c04-05-complete',
        ARCTIC:'ci-c05-05-complete'
    };
    return !!prerequisites[oa]&&progressionComplete(prerequisites[oa]);
}
function globalOADisplayName(oa){
    return globalOAIdentityRevealed(oa)
        ?(oa==='ARCTIC'?'POLARIS':oa)
        :'[REDACTED]';
}
/* GLOBAL PICTURE // dynamic intelligence classification status */
/* COMMAND HOME // independent classified-signal interference */
const homeOAScrambleState={};
function homeOAScrambledName(oa,now){
    if(globalOAIdentityRevealed(oa)){
        delete homeOAScrambleState[oa];
        return globalOADisplayName(oa);
    }
    let s=homeOAScrambleState[oa];
    if(!s){
        s={next:now+4000+Math.random()*5000,end:0,frame:0};
        homeOAScrambleState[oa]=s;
    }
    if(now>=s.next){
        s.end=now+300+Math.random()*300;
        s.frame=Math.floor(Math.random()*GLOBAL_OA_SCRAMBLE_FRAMES.length);
        s.next=s.end+4000+Math.random()*5000;
    }
    if(now<s.end)return GLOBAL_OA_SCRAMBLE_FRAMES[s.frame];
    return '[REDACTED]';
}

/* COMMAND HOME // campaign-aware operational-area classification */
function refreshHomeOAClassification(now=performance.now()){
    const names={
        KESTREL:'KESTREL',
        VANTAGE:'VANTAGE',
        VERDANT:'VERDANT',
        MIRAGE:'MIRAGE',
        TEMPEST:'TEMPEST',
        ARCTIC:'POLARIS',
        ECLIPSE:'ECLIPSE'
    };
    const numbers={
        KESTREL:'01',
        VANTAGE:'02',
        VERDANT:'03',
        MIRAGE:'04',
        TEMPEST:'05',
        ARCTIC:'06',
        ECLIPSE:'07'
    };
    document.querySelectorAll('[data-home-oa]').forEach(el=>{
        const oa=el.getAttribute('data-home-oa');
        if(!Object.prototype.hasOwnProperty.call(names,oa))return;
        const classified=!globalOAIdentityRevealed(oa);
        const label=classified?homeOAScrambledName(oa,now):names[oa];
        const expected='OA '+numbers[oa]+' // '+label;
        if(el.textContent!==expected)el.textContent=expected;
        el.classList.toggle('oa-classified',classified);
        el.classList.toggle(
            'oa-scrambling',
            classified&&label.includes('[')&&!label.includes('[REDACTED]')
        );
    });
}
function refreshGlobalOAStatus(){
    const el=document.getElementById('globalOAStatus');
    if(!el)return;
    const areas=['KESTREL','VANTAGE','VERDANT','MIRAGE','TEMPEST','ARCTIC','ECLIPSE'];
    const confirmed=areas.filter(oa=>globalOAIdentityRevealed(oa)).length;
    const classified=areas.length-confirmed;
    el.textContent=String(confirmed).padStart(2,'0')+
        ' CONFIRMED / '+
        String(classified).padStart(2,'0')+
        ' CLASSIFIED';
}
function openGlobal(){ciControllerGlobalRegionMode();ciRadioRetainTerminalTraffic();ciSelectMusicContext('strategic');ciFirstVisitMark('global');progressionMarkRead('global');refreshProgressionBadges();refreshGlobalOAStatus();window.CP_MENU=true;document.body.classList.remove('retro-mode');$('#objectiveTracker')?.classList.remove('retro-objectives-hidden');globalSelectedOA=null;$('#globalMenu').classList.remove('retro-global-selection','ci-eclipse-global-selection');$('#globalPlanNAI').classList.remove('hidden');$('#mainMenu').classList.add('hidden');$('#globalMenu').classList.remove('hidden');document.querySelectorAll('[data-global-oa]').forEach(b=>b.classList.remove('selected'));$('#globalOAName').textContent='NO OA SELECTED';$('#globalOADetail').textContent='Select an operational-area marker on the globe to inspect the regional picture.';$('#globalCampaign').style.display='';$('#globalArcade').style.display='';$('#globalPlanNAI').style.display='';$('#globalCampaign').disabled=true;$('#globalArcade').disabled=true;$('#globalPlanNAI').disabled=true;refreshGlobalFeatureButtons();}
function closeGlobal(){ciControllerGlobalRegionMode();ciSelectMusicContext('title');$('#globalMenu').classList.add('hidden');$('#mainMenu').classList.remove('hidden');rotateCommandBackground();}
/* GLOBAL FEATURE PROGRESSION // persistent OA-specific notices */
const globalFeatureScrambleState={};

function refreshGlobalFeatureButtons(now=performance.now()){
    const oa=globalSelectedOA;
    const features=[
        ['globalCampaign','CAMPAIGN','campaign'],
        ['globalArcade','ARCADE','arcade'],
        ['globalPlanNAI','COLLECTION PLANNING','planning']
    ];

    features.forEach(([id,name,type])=>{
        const btn=document.getElementById(id);
        if(!btn)return;

        const label=btn.querySelector('.global-feature-label');
        const badge=btn.querySelector('.global-feature-new');
        if(!label||!badge)return;

        const locked=btn.disabled;
        const key=type+':'+oa;
        const eligible=!!oa&&oa!=='RETRO'&&!locked;
        const simulation=devProgressionSimulationActive()||
            devProgressionBypassActive();

        badge.hidden=type==='campaign'||!eligible||simulation||ciFirstVisitSeen(key);
        btn.classList.toggle('global-feature-locked',locked);

        let text=name;
        let scrambling=false;

        if(locked&&oa&&oa!=='RETRO'){
            let s=globalFeatureScrambleState[key];

            if(!s){
                s={next:now+4000+Math.random()*5000,end:0,frame:0};
                globalFeatureScrambleState[key]=s;
            }

            if(now>=s.next){
                s.end=now+300+Math.random()*300;
                s.frame=Math.floor(Math.random()*GLOBAL_OA_SCRAMBLE_FRAMES.length);
                s.next=s.end+4000+Math.random()*5000;
            }

            scrambling=now<s.end;
            text=scrambling?GLOBAL_OA_SCRAMBLE_FRAMES[s.frame]:'[REDACTED]';
        }else{
            delete globalFeatureScrambleState[key];
        }

        if(label.textContent!==text)label.textContent=text;
        label.classList.toggle('global-feature-scrambling',scrambling);

        if(type==='arcade'){
            btn.setAttribute('aria-label',locked?
                'Arcade locked. Complete this campaign to unlock it.':
                'Arcade');
        }
    });
}

function tickGlobalFeatureButtons(){
    if(!document.getElementById('globalMenu')?.classList.contains('hidden')){
        refreshGlobalFeatureButtons();
    }
}

setInterval(tickGlobalFeatureButtons,120);
function globalPlanningUnlocked(oa){if(!oa||oa==='RETRO'||oa==='ECLIPSE')return false;if(devProgressionBypassActive())return true;const series=({KESTREL:'01',VANTAGE:'02',VERDANT:'03',MIRAGE:'04',TEMPEST:'05',ARCTIC:'06'})[oa];return !!series&&progressionComplete('ci-c'+series+'-01-complete')}
function selectGlobalOA(oa,playerVisit=false){if(playerVisit&&globalOAIdentityRevealed(oa)){ciFirstVisitMark('oa:'+oa);refreshProgressionBadges();}globalSelectedOA=oa;$('#globalMenu').classList.toggle('retro-global-selection',oa==='RETRO');$('#globalMenu').classList.toggle('ci-eclipse-global-selection',oa==='ECLIPSE');document.querySelectorAll('[data-global-oa]').forEach(b=>b.classList.toggle('selected',b.dataset.globalOa===oa));const num=GLOBAL_OA_NUM[oa]||'--';$('#globalOAName').textContent=oa==='RETRO'?'R0 // RETRO STATION // CONTACT IMMINENT':'OA '+num+' // '+globalOADisplayName(oa);$('#globalOADetail').textContent=globalOAIdentityRevealed(oa)?(oa==='ECLIPSE'?'ORBITAL INTERCEPTION // WRAITH':'REGIONAL PICTURE AVAILABLE'):'REGIONAL INTELLIGENCE // CLASSIFIED';const retro=oa==='RETRO',campaignReady=!retro&&globalOAIdentityRevealed(oa),arcadeReady=oa==='RETRO'||arcadeOAAllowed().includes(oa);$('#globalCampaign').style.display=retro?'none':'';$('#globalPlanNAI').style.display=(retro||oa==='ECLIPSE')?'none':'';$('#globalPlanNAI').classList.toggle('hidden',retro||oa==='ECLIPSE');$('#globalArcade').style.display='';$('#globalCampaign').disabled=!campaignReady;$('#globalArcade').disabled=!arcadeReady;const planUnlocked=globalPlanningUnlocked(oa);$('#globalPlanNAI').disabled=!planUnlocked;$('#globalPlanNAI').title=planUnlocked?'':'Complete the first campaign mission in this region to unlock collection planning.';$('#globalPlanNAI').setAttribute('aria-label',planUnlocked?'Collection planning':'Collection planning locked. Complete the first campaign mission in this region to unlock it.');if(oa!=='ECLIPSE')refreshGlobalTaskingDetail(oa);refreshGlobalFeatureButtons();}

let globalActivityContext=false;
function cpRetroGrid(){const g=$('#retroGrid');if(!g)return;g.textContent='';const ns='http://www.w3.org/2000/svg';for(let x=45;x<900;x+=45){let l=document.createElementNS(ns,'line');l.setAttribute('x1',x);l.setAttribute('y1','0');l.setAttribute('x2',x);l.setAttribute('y2','650');l.setAttribute('class',x%225===0?'retro-major':'retro-minor');g.appendChild(l)}for(let y=45;y<650;y+=45){let l=document.createElementNS(ns,'line');l.setAttribute('x1','0');l.setAttribute('y1',y);l.setAttribute('x2','900');l.setAttribute('y2',y);l.setAttribute('class',y%225===0?'retro-major':'retro-minor');g.appendChild(l)}}
function cpRetroExit(){running=false;stopCollect();A.dest=null;A.mode='IDLE';window.CP_PAUSED=false;window.CP_MENU=false;$('#pauseMenu')?.classList.add('hidden');$('#utilityMenu')?.classList.add('hidden');$('#settingsMenu')?.classList.add('hidden');campaignMission=null;document.body.classList.remove('retro-mode');cpSetOAVisual('KESTREL');openGlobal();}
function globalRetroActivity(){missionTransition('RETRO // ARCADE','BLANK CANVAS // LOADING OPERATION',globalRetroActivityNow)}function globalRetroActivityNow(){ciSelectMusicContext('arcade');musicSetMode('mission');campaignMission='RETRO';globalActivityContext=false;document.body.classList.add('retro-mode');cpSetOAVisual('RETRO');cpRetroGrid();window.CP_MENU=false;window.CP_PAUSED=false;$('#startScreen').style.display='none';$('#objectiveTracker')?.classList.remove('retro-objectives-hidden');deploy();last=performance.now();}
function globalCampaignActivity(){
 if(!globalSelectedOA)return;
 if(globalSelectedOA==='RETRO'){globalRetroActivity();return;}
if(!globalOAIdentityRevealed(globalSelectedOA))return;
 globalActivityContext=true;
 campaignMenuOA=globalSelectedOA;
 closeGlobal();
 cpCampaignMenu();
 document.body.classList.add('global-context-campaign');
}
function globalArcadeActivity(){
 if(globalSelectedOA==='RETRO'){globalRetroActivity();return;}
 if(!globalSelectedOA||!arcadeOAAllowed().includes(globalSelectedOA))return;
 ciFirstVisitMark('arcade:'+globalSelectedOA);refreshGlobalFeatureButtons();globalActivityContext=true;setArcadeOA(globalSelectedOA);closeGlobal();arcadeMenu();document.body.classList.add('global-context-arcade');
}
function globalTrainingActivity(){closeGlobal();tutorialMenu();}
function setGlobalRate(rate){document.documentElement.style.setProperty('--global-rate',rate);document.querySelectorAll('[data-global-rate]').forEach(b=>b.classList.toggle('selected',Number(b.dataset.globalRate)===rate));$('#globalRateLabel').textContent=rate+'X';const mult=rate;document.querySelectorAll('.orbit').forEach((el,i)=>{const base=[24,34,19][i]||24;el.style.animationDuration=(base/mult)+'s'});}
// v0.11.6.147 // LEAN LIVE GLOBAL GLOBE
const GLOBAL_OA_GEO={KESTREL:{lat:42,lon:-118},VANTAGE:{lat:35,lon:20},VERDANT:{lat:-4,lon:-70},MIRAGE:{lat:-21,lon:49},TEMPEST:{lat:-24,lon:143},ARCTIC:{lat:73,lon:28}};
const GLOBAL_OA_DISPLAY={KESTREL:'KESTREL',VANTAGE:'VANTAGE',VERDANT:'VERDANT',MIRAGE:'MIRAGE',TEMPEST:'TEMPEST',ARCTIC:'POLARIS',ECLIPSE:'ECLIPSE',RETRO:'RETRO STATION'};
const GLOBAL_OA_NUM={KESTREL:'01',VANTAGE:'02',VERDANT:'03',MIRAGE:'04',TEMPEST:'05',ARCTIC:'06',ECLIPSE:'07',RETRO:'R0'};
const GLOBAL_ORBITS=[{inc:52,raan:-28,phase:15,period:24},{inc:67,raan:66,phase:142,period:34},{inc:31,raan:154,phase:254,period:19}];const GLOBAL_RETRO_ORBIT={inc:43,raan:112,phase:205,period:42};
const GLOBAL_UNK_ORBIT={inc:58,raan:-74,phase:318,period:27};
/* GLOBAL ANOMALY // rare background UFO flyby */
let globalUfoWindow={
    elapsed:0,
    nextAt:60000+Math.random()*120000,
    active:false,
    startAt:0,
    duration:0,
    direction:1,
    elevation:0,
    slope:0
};

function globalUfoVisibility(dt){
    const s=globalUfoWindow;
    s.elapsed+=Math.max(0,dt)*1000;

    if(!s.active&&s.elapsed>=s.nextAt){
        s.active=true;
        s.startAt=s.elapsed;
        s.duration=2000+Math.random()*2000;
        s.direction=Math.random()<.5?1:-1;
        s.elevation=(Math.random()-.5)*.55;
        s.slope=(Math.random()-.5)*.35;
    }

    if(s.active&&s.elapsed-s.startAt>=s.duration){
        s.active=false;
        s.nextAt=s.elapsed+60000+Math.random()*120000;
    }

    return s.active;
}
let globalGlobe={yaw:118,pitch:0,zoom:1,drag:false,pointer:null,lastX:0,lastY:0,moved:false,lastT:performance.now(),orbitT:0};
function globeRad(d){return d*Math.PI/180} function globeVec(lat,lon){const a=globeRad(lat),o=globeRad(lon);return{x:Math.cos(a)*Math.sin(o),y:-Math.sin(a),z:Math.cos(a)*Math.cos(o)}} function globeRotate(v){let y=globeRad(globalGlobe.yaw),p=globeRad(globalGlobe.pitch),cy=Math.cos(y),sy=Math.sin(y),cp=Math.cos(p),sp=Math.sin(p),x=v.x*cy+v.z*sy,z=-v.x*sy+v.z*cy;return{x,y:v.y*cp-z*sp,z:v.y*sp+z*cp}} function globeProject(lat,lon,cx,cy,r){const q=globeRotate(globeVec(lat,lon));return{x:cx+q.x*r,y:cy+q.y*r,z:q.z}}
function initGlobalGlobe(){const c=$('#globalGlobeCanvas'),ov=$('#globalGlobeOverlay');if(!c||!ov||c.dataset.ready)return;c.dataset.ready='1';Object.keys(GLOBAL_OA_GEO).forEach(oa=>{const b=document.createElement('button');b.className='globe-oa-marker';b.dataset.oa=oa;b.innerHTML='<i class="oa-anchor"></i><svg class="oa-leader-svg" viewBox="0 0 96 28" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,14 30,2 96,2"/></svg><span class="oa-callout-text">'+GLOBAL_OA_NUM[oa]+' '+globalOADisplayName(oa)+'</span><span class="globe-oa-new" hidden>NEW</span>';let markerGesture=null;
b.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    markerGesture={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false};
    globalGlobe.drag=true;
    globalGlobe.pointer=e.pointerId;
    globalGlobe.moved=false;
    b.setPointerCapture?.(e.pointerId);
});
b.addEventListener('pointermove',e=>{
    const g=markerGesture;
    if(!g||e.pointerId!==g.id)return;
    if(Math.hypot(e.clientX-g.x,e.clientY-g.y)>6)g.moved=true;
    if(g.moved){
        globalGlobe.moved=true;
        globalGlobe.yaw+=(e.clientX-g.lastX)*.34;
        globalGlobe.pitch=Math.max(-70,Math.min(70,globalGlobe.pitch-(e.clientY-g.lastY)*.28));
    }
    g.lastX=e.clientX;
    g.lastY=e.clientY;
});
let suppressMarkerClickUntil=0;
const endMarkerGesture=e=>{
    if(!markerGesture||e.pointerId!==markerGesture.id)return;
    const g=markerGesture;
    markerGesture=null;
    globalGlobe.drag=false;
    globalGlobe.pointer=null;
    suppressMarkerClickUntil=(g.moved||e.type==='pointercancel')?performance.now()+350:0;
    globalGlobe.moved=false;
};
b.addEventListener('pointerup',endMarkerGesture);
b.addEventListener('pointercancel',endMarkerGesture);
b.addEventListener('click',e=>{
    if(performance.now()<suppressMarkerClickUntil){
        e.preventDefault();
        return;
    }
    if(!globalGlobe.moved)selectGlobalOA(oa,true);
});
ov.appendChild(b)});GLOBAL_ORBITS.forEach((o,i)=>{const d=document.createElement('div');d.className='globe-sat globe-sat-'+i;d.setAttribute('aria-hidden','true');d.innerHTML='<svg class="ci-ambient-satellite-art" viewBox="0 0 120 80" aria-hidden="true" focusable="false"><g transform="rotate(-24 60 40)" stroke-linejoin="round" stroke-linecap="round"><path d="M10 25H42V55H10Z M78 25H110V55H78Z" fill="#09232e" stroke="#4cdef7" stroke-width="1.5"/><path d="M20 25V55 M31 25V55 M89 25V55 M100 25V55 M10 35H42 M10 45H42 M78 35H110 M78 45H110" fill="none" stroke="#238ba6" stroke-width=".8"/><path d="M42 38H48 M72 38H78 M42 42H48 M72 42H78" fill="none" stroke="#76e8ff" stroke-width="1.5"/><path d="M52 25H68L74 32V49L67 55H53L46 49V32Z" fill="#0a202c" stroke="#55dff8" stroke-width="1.6"/><path d="M54 31H66V43H54Z" fill="#103a4a" stroke="#36b6d3" stroke-width="1"/><path d="M60 33L64 37L60 41L56 37Z" fill="#8ceeff"/><path d="M50 47H70 M54 51H66" fill="none" stroke="#42cbe5" stroke-width="1"/><path d="M60 25V14L65 10 M55 18H65" fill="none" stroke="#6de8ff" stroke-width="1.5"/><path d="M54 55V61 M66 55V61 M52 61H68" fill="none" stroke="#4cdef7" stroke-width="1.4"/><circle cx="50" cy="32" r="1.2" fill="#a5f5ff"/><circle cx="70" cy="32" r="1.2" fill="#a5f5ff"/></g></svg>';ov.appendChild(d)});const unk=document.createElement('div');unk.className='globe-unk-contact';unk.setAttribute('aria-hidden','true');unk.innerHTML='<i class="ci-eclipse-satellite-anchor"><svg class="ci-eclipse-satellite-art" viewBox="0 0 64 44" aria-hidden="true" focusable="false"><g transform="rotate(-24 32 22)"><path d="M4 12H23V32H4Z M41 12H60V32H41Z" fill="#241334" stroke="#c477ff" stroke-width="1.8"/><path d="M10 12V32 M17 12V32 M47 12V32 M54 12V32 M4 22H23 M41 22H60" fill="none" stroke="#9654cb" stroke-width="1"/><path d="M23 22H27 M37 22H41" stroke="#d4a0ff" stroke-width="2"/><path d="M27 14H37L41 22L37 30H27L23 22Z" fill="#172c29" stroke="#52e69b" stroke-width="1.8"/><path d="M32 17L36 22L32 27L28 22Z" fill="#83ffc0"/><path d="M32 14V7L37 3 M29 7H35" fill="none" stroke="#d4a0ff" stroke-width="1.5"/><path d="M28 30V36 M36 30V36 M27 36H37" fill="none" stroke="#52e69b" stroke-width="1.5"/></g><path d="M2 6H13 M51 38H62" stroke="#52e69b" stroke-width="1.3" opacity=".8"/><path d="M1 9H7 M57 35H63" stroke="#c477ff" stroke-width="1.3" opacity=".7"/></svg></i><span>UNK</span>';let unkGesture=null;unk.addEventListener('pointerdown',e=>{unkGesture={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}});unk.addEventListener('pointermove',e=>{if(unkGesture&&unkGesture.id===e.pointerId&&Math.hypot(e.clientX-unkGesture.x,e.clientY-unkGesture.y)>10)unkGesture.moved=true});unk.addEventListener('pointercancel',()=>{if(unkGesture)unkGesture.moved=true});unk.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const moved=unkGesture?.moved;unkGesture=null;if(!moved&&!globalGlobe.moved)ciEclipseLaunch()});unk.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)ciEclipseLaunch()}});ov.appendChild(unk);const ufo=document.createElement('div');ufo.className='globe-ufo-contact';ufo.setAttribute('aria-hidden','true');ufo.innerHTML='<i></i>';ov.appendChild(ufo);const rs=document.createElement('button');rs.className='globe-retro-station';rs.type='button';rs.setAttribute('aria-label','RETRO legacy simulation station');rs.innerHTML='<i></i><span>R0 // RETRO</span>';rs.addEventListener('click',()=>{if(!globalGlobe.moved)selectGlobalOA('RETRO')});ov.appendChild(rs);c.addEventListener('wheel',e=>{e.preventDefault();const dir=Math.sign(e.deltaY);globalGlobe.zoom=Math.max(.78,Math.min(1.55,globalGlobe.zoom-dir*.055));},{passive:false});c.addEventListener('pointerdown',e=>{globalGlobe.drag=true;globalGlobe.pointer=e.pointerId;globalGlobe.lastX=e.clientX;globalGlobe.lastY=e.clientY;globalGlobe.moved=false;c.setPointerCapture?.(e.pointerId)});c.addEventListener('pointermove',e=>{if(!globalGlobe.drag||e.pointerId!==globalGlobe.pointer)return;let dx=e.clientX-globalGlobe.lastX,dy=e.clientY-globalGlobe.lastY;if(Math.abs(dx)+Math.abs(dy)>2)globalGlobe.moved=true;globalGlobe.yaw+=dx*.34;globalGlobe.pitch=Math.max(-70,Math.min(70,globalGlobe.pitch-dy*.28));globalGlobe.lastX=e.clientX;globalGlobe.lastY=e.clientY});const end=e=>{if(e.pointerId===globalGlobe.pointer){globalGlobe.drag=false;globalGlobe.pointer=null;setTimeout(()=>globalGlobe.moved=false,0)}};c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);refreshProgressionBadges()}
function globeOrbitLatLon(o,t){const u=globeRad((o.phase+t*360/o.period)%360),inc=globeRad(o.inc),raan=globeRad(o.raan);let x=Math.cos(u),y=Math.sin(u)*Math.sin(inc),z=Math.sin(u)*Math.cos(inc),cr=Math.cos(raan),sr=Math.sin(raan),X=x*cr+z*sr,Z=-x*sr+z*cr;return{lat:-Math.asin(Math.max(-1,Math.min(1,y)))*180/Math.PI,lon:Math.atan2(X,Z)*180/Math.PI}}
const GLOBAL_MOBILE=matchMedia('(pointer:coarse)').matches||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
const GLOBAL_RENDER_DPR=GLOBAL_MOBILE?Math.min(1.25,window.devicePixelRatio||1):Math.min(2,window.devicePixelRatio||1);
const GLOBAL_FRAME_MS=GLOBAL_MOBILE?1000/30:0;
let globalLastFrame=0;
function drawGlobalSpace(now){}
const GLOBAL_EARTH_TEXTURE_SRC='assets/maps/global-notional-earth-surface.jpg';
let globalSurfaceGL=null;
function initGlobalSurfaceGL(){if(globalSurfaceGL)return globalSurfaceGL;const c=$('#globalSurfaceCanvas');if(!c)return null;const gl=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)return null;const vs=`attribute vec3 aPos;attribute vec2 aUV;uniform float uYaw;uniform float uPitch;uniform float uScale;varying vec2 vUV;varying float vZ;void main(){float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uPitch),sp=sin(uPitch);vec3 q=vec3(aPos.x*cy+aPos.z*sy,aPos.y,-aPos.x*sy+aPos.z*cy);q=vec3(q.x,q.y*cp+q.z*sp,-q.y*sp+q.z*cp);vUV=aUV;vZ=q.z;gl_Position=vec4(q.x*uScale,q.y*uScale,-q.z*.5,1.0);}`;const fs=`precision mediump float;uniform sampler2D uTex;varying vec2 vUV;varying float vZ;void main(){if(vZ<-0.002)discard;vec4 c=texture2D(uTex,vUV);gl_FragColor=vec4(c.rgb,1.0);}`;function sh(type,src){const x=gl.createShader(type);gl.shaderSource(x,src);gl.compileShader(x);return x}const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);const verts=[],idx=[],latN=64,lonN=128;for(let iy=0;iy<=latN;iy++){const lat=Math.PI/2-iy*Math.PI/latN,cl=Math.cos(lat),yy=-Math.sin(lat);for(let ix=0;ix<=lonN;ix++){const lon=-Math.PI+ix*Math.PI*2/lonN;verts.push(cl*Math.sin(lon),yy,cl*Math.cos(lon),ix/lonN,iy/latN)}}for(let iy=0;iy<latN;iy++)for(let ix=0;ix<lonN;ix++){let p=iy*(lonN+1)+ix,q=p+lonN+1;idx.push(p,q,p+1,p+1,q,q+1)}const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);const img=new Image();img.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);globalSurfaceGL.ready=true};img.src=GLOBAL_EARTH_TEXTURE_SRC;globalSurfaceGL={c,gl,pr,vb,ib,tex,count:idx.length,ready:false};return globalSurfaceGL}
function drawGlobalSurfaceGL(W,H,r){const o=initGlobalSurfaceGL();if(!o)return;const {c,gl,pr,vb,ib,tex}=o;if(c.width!==W||c.height!==H){c.width=W;c.height=H}gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);if(!o.ready)return;gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,vb);const ap=gl.getAttribLocation(pr,'aPos'),au=gl.getAttribLocation(pr,'aUV');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(au);gl.vertexAttribPointer(au,2,gl.FLOAT,false,20,12);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.uniform1f(gl.getUniformLocation(pr,'uYaw'),globeRad(globalGlobe.yaw));gl.uniform1f(gl.getUniformLocation(pr,'uPitch'),globeRad(globalGlobe.pitch));gl.uniform1f(gl.getUniformLocation(pr,'uScale'),r/(Math.min(W,H)/2));gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(gl.getUniformLocation(pr,'uTex'),0);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.drawElements(gl.TRIANGLES,o.count,gl.UNSIGNED_SHORT,0)}
/* Classified OA label interference: visual-only, independent per OA. */
const globalOAScrambleState={};
const GLOBAL_OA_SCRAMBLE_FRAMES=[
    '[01011010]',
    '[R3D@CT3D]',
    '[????1101]',
    '[X0R-7F2A]',
    '[1010?011]'
];
function globalOAScrambledName(oa,now){
    if(globalOAIdentityRevealed(oa)){
        delete globalOAScrambleState[oa];
        return globalOADisplayName(oa);
    }
    let s=globalOAScrambleState[oa];
    if(!s){
        s={next:now+4000+Math.random()*5000,end:0,frame:0};
        globalOAScrambleState[oa]=s;
    }
    if(now>=s.next){
        s.end=now+300+Math.random()*300;
        s.frame=Math.floor(Math.random()*GLOBAL_OA_SCRAMBLE_FRAMES.length);
        s.next=s.end+4000+Math.random()*5000;
    }
    if(now<s.end)return GLOBAL_OA_SCRAMBLE_FRAMES[s.frame];
    return '[REDACTED]';
}
function drawGlobalGlobe(now){drawGlobalSpace(now);const c=$('#globalGlobeCanvas'),wrap=$('#globalEarthWrap'),ov=$('#globalGlobeOverlay');if(!c||!wrap||!ov)return;initGlobalGlobe();const rect=wrap.getBoundingClientRect(),dpr=GLOBAL_RENDER_DPR,logical=Math.max(2,Math.round(Math.min(rect.width,rect.height)*dpr)),pad=1.72,W=Math.round(logical*pad),H=Math.round(logical*pad);if(c.width!==W||c.height!==H){c.width=W;c.height=H}const ctx=c.getContext('2d'),cx=W/2,cy=H/2,r=logical*.40*globalGlobe.zoom;ctx.clearRect(0,0,W,H);drawGlobalSurfaceGL(W,H,r);
 // Lightweight atmosphere + terminator only. No city lights, cloud fields, storms, or aurora in this isolation build.
 ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.clip();const sunX=cx+r*.58,sunY=cy-r*.10,term=ctx.createRadialGradient(sunX,sunY,r*.10,sunX,sunY,r*1.30);term.addColorStop(0,'rgba(118,194,214,.035)');term.addColorStop(.48,'rgba(4,14,20,.025)');term.addColorStop(.64,'rgba(0,4,10,.30)');term.addColorStop(.82,'rgba(0,2,7,.62)');term.addColorStop(1,'rgba(0,1,5,.78)');ctx.fillStyle=term;ctx.fillRect(cx-r,cy-r,r*2,r*2);ctx.restore();let atm=ctx.createRadialGradient(cx,cy,r*.91,cx,cy,r*1.075);atm.addColorStop(0,'rgba(85,181,215,0)');atm.addColorStop(.72,'rgba(93,191,224,.075)');atm.addColorStop(.9,'rgba(116,211,238,.16)');atm.addColorStop(1,'rgba(116,211,238,0)');ctx.beginPath();ctx.arc(cx,cy,r*1.08,0,Math.PI*2);ctx.fillStyle=atm;ctx.fill();ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle='rgba(143,218,235,.42)';ctx.lineWidth=1.5*dpr;ctx.stroke();
 const dt=Math.min(.05,(now-globalGlobe.lastT)/1000);globalGlobe.lastT=now;if(!globalGlobe.drag)globalGlobe.yaw-=dt*2.0;globalGlobe.orbitT+=dt*1.5;const ovRect=ov.getBoundingClientRect(),sx=ovRect.width/W,sy=ovRect.height/H;Object.entries(GLOBAL_OA_GEO).forEach(([oa,ll])=>{let q=globeProject(ll.lat,ll.lon,cx,cy,r),el=ov.querySelector('[data-oa="'+oa+'"]');if(el){const label=el.querySelector('.oa-callout-text');if(label){const expected=GLOBAL_OA_NUM[oa]+' '+globalOAScrambledName(oa,now);if(label.textContent!==expected)label.textContent=expected;const classified=!globalOAIdentityRevealed(oa);el.classList.toggle('oa-classified',classified);el.classList.toggle('oa-scrambling',classified&&expected.includes('[')&&!expected.includes('[REDACTED]'));}el.style.left=(q.x*sx)+'px';el.style.top=(q.y*sy)+'px';el.classList.toggle('callout-left',q.x<cx);el.classList.toggle('callout-right',q.x>=cx);el.classList.toggle('backside',q.z<=0);el.classList.toggle('selected',globalSelectedOA===oa)}});GLOBAL_ORBITS.forEach((o,i)=>{let ll=globeOrbitLatLon(o,globalGlobe.orbitT),q=globeProject(ll.lat,ll.lon,cx,cy,r),el=ov.querySelector('.globe-sat-'+i);if(el){el.style.left=(q.x*sx)+'px';el.style.top=(q.y*sy)+'px';el.classList.toggle('backside',q.z<=0)}});{let ll=globeOrbitLatLon(GLOBAL_UNK_ORBIT,globalGlobe.orbitT),q=globeProject(ll.lat,ll.lon,cx,cy,r),el=ov.querySelector('.globe-unk-contact');if(el){el.style.left=(q.x*sx)+'px';el.style.top=(q.y*sy)+'px';el.classList.toggle('backside',q.z<=0);ciEclipseContactRefresh(el,q.z>0);const orbitalLabel=el.querySelector('span');if(orbitalLabel){const orbitalName=globalOAIdentityRevealed('ECLIPSE')?'ECLIPSE':'UNK';if(orbitalLabel.textContent!==orbitalName)orbitalLabel.textContent=orbitalName}}}{const el=ov.querySelector('.globe-ufo-contact');if(el){
    const active=globalUfoVisibility(dt),s=globalUfoWindow;
    if(active){
        const progress=Math.min(1,(s.elapsed-s.startAt)/s.duration);
        const fade=Math.max(0,Math.min(1,(1-progress)/.30));
        el.style.setProperty('--ufo-fade',String(fade));
        const travel=(progress*2-1)*1.65*s.direction;
        const height=s.elevation+s.slope*(progress*2-1);
        const x=cx+travel*r,y=cy+height*r;
        const behind=(travel*travel+height*height)<1.015;
        el.style.left=(x*sx)+'px';
        el.style.top=(y*sy)+'px';
        el.classList.toggle('backside',behind);
    }
    el.classList.toggle('active',active);
}}{let ll=globeOrbitLatLon(GLOBAL_RETRO_ORBIT,globalGlobe.orbitT),q=globeProject(ll.lat,ll.lon,cx,cy,r),el=ov.querySelector('.globe-retro-station');if(el){el.style.left=(q.x*sx)+'px';el.style.top=(q.y*sy)+'px';el.classList.toggle('backside',q.z<=0);el.classList.toggle('selected',globalSelectedOA==='RETRO')}}}
/* CI STRATEGIC SCHEDULER // VISIBLE MENU OWNERSHIP */
let ciStrategicFrame=null;
const CI_STRATEGIC_RENDER_INTERVAL=1000/60;
let ciStrategicNextRender=null;
let ciStrategicEpoch=0;
let ciStrategicPageHidden=false;
let ciStrategicObserver=null;

function ciStrategicMenuVisible(id){
    const el=document.getElementById(id);
    return !!el&&!el.classList.contains('hidden');
}

function ciStrategicEligible(){
    return !ciEclipseActive() &&
        !document.hidden &&
        !ciStrategicPageHidden &&
        (
            ciStrategicMenuVisible('mainMenu') ||
            ciStrategicMenuVisible('globalMenu') ||
            ciStrategicMenuVisible('campaignMenu')
        );
}

function ciStrategicSuspend(){
    ciStrategicNextRender=null;
    ciStrategicEpoch++;
    if(ciStrategicFrame!==null){
        cancelAnimationFrame(ciStrategicFrame);
        ciStrategicFrame=null;
    }
}

function ciStrategicSchedule(){
    if(!ciStrategicEligible()){
        ciStrategicSuspend();
        return;
    }

    if(ciStrategicFrame!==null)return;

    const epoch=ciStrategicEpoch;

    ciStrategicFrame=requestAnimationFrame(now=>{
        if(epoch!==ciStrategicEpoch)return;

        ciStrategicFrame=null;

        if(!ciStrategicEligible())return;

        if(ciStrategicNextRender===null ||
            now+0.25>=ciStrategicNextRender){
            if(ciStrategicNextRender===null ||
                now-ciStrategicNextRender>CI_STRATEGIC_RENDER_INTERVAL){
                ciStrategicNextRender=now+CI_STRATEGIC_RENDER_INTERVAL;
            }else{
                ciStrategicNextRender+=CI_STRATEGIC_RENDER_INTERVAL;
            }
            globalGlobeFrame(now);
        }
        ciStrategicSchedule();
    });
}

function ciStrategicReconcile(){
    if(ciStrategicEligible()){
        ciStrategicSchedule();
    }else{
        ciStrategicSuspend();
    }
}

function ciStrategicInstall(){
    if(ciStrategicObserver!==null)return;

    ciStrategicObserver=new MutationObserver(
        ciStrategicReconcile
    );

    ['mainMenu','globalMenu','campaignMenu'].forEach(id=>{
        const el=document.getElementById(id);

        if(el){
            ciStrategicObserver.observe(el,{
                attributes:true,
                attributeFilter:['class']
            });
        }
    });

    document.addEventListener(
        'visibilitychange',
        ciStrategicReconcile
    );

    window.addEventListener('pagehide',()=>{
        ciStrategicPageHidden=true;
        ciStrategicSuspend();
    });

    window.addEventListener('pageshow',()=>{
        ciStrategicPageHidden=false;
        ciStrategicReconcile();
    });

    ciStrategicReconcile();
}
/* END CI STRATEGIC SCHEDULER */
let homeOALastFrame=0,campaignOALastFrame=0;
function globalGlobeFrame(now){
    const home=document.getElementById('mainMenu');
    if(home&&!home.classList.contains('hidden')&&now-homeOALastFrame>=100){
        homeOALastFrame=now;
        refreshHomeOAClassification(now);
    }
    const campaignMenu=document.getElementById('campaignMenu');
    if(campaignMenu&&!campaignMenu.classList.contains('hidden')&&now-campaignOALastFrame>=100){campaignOALastFrame=now;refreshCampaignOAClassification(now);}
    const visible=ciStrategicMenuVisible('globalMenu');if(visible&&(!GLOBAL_FRAME_MS||now-globalLastFrame>=GLOBAL_FRAME_MS)){globalLastFrame=now;drawGlobalGlobe(now)}} ciStrategicInstall();
const GLOBAL_DESCENT_IMAGE={KESTREL:'assets/maps/oa-kestrel-overscan.webp',VANTAGE:'assets/maps/oa-vantage-overscan.webp',VERDANT:'assets/maps/oa-verdant-overscan.webp',MIRAGE:'assets/maps/oa-mirage-overscan.webp',TEMPEST:'assets/maps/oa-tempest-overscan.webp',ARCTIC:'assets/maps/oa-arctic-basemap.webp'};
const GLOBAL_MAP_IMAGE={KESTREL:'assets/maps/oa-kestrel-basemap.webp',VANTAGE:'assets/maps/oa-vantage-overscan.webp',VERDANT:'assets/maps/oa-verdant-overscan.webp',MIRAGE:'assets/maps/oa-mirage-overscan.webp',TEMPEST:'assets/maps/oa-tempest-overscan.webp',ARCTIC:'assets/maps/oa-arctic-basemap.webp'};
const GLOBAL_PLANNING_IMAGE={...GLOBAL_MAP_IMAGE,TEMPEST:'assets/maps/oa-tempest-approved.png'};
function resetGlobalOAEntryOverlays(){['#mainMenu','#globalMenu','#globalPlanning','#campaignMenu'].forEach(sel=>$(sel)?.classList.add('hidden'));}
function enterSelectedGlobalOA(oa){resetGlobalOAEntryOverlays();if(oa==='VERDANT'){campaignMenuOA='VERDANT';cpCampaignMenu();selectCampaignOA('VERDANT');return}if(oa==='MIRAGE'||oa==='TEMPEST'){campaignMenuOA=oa;cpCampaignMenu();selectCampaignOA(oa);return}campaignMenuOA=oa;cpCampaignMenu();}
let globalDescentTimer=0;
function beginGlobalDescent(oa,destination='oa'){const layer=$('#globalDescent'),earth=$('#globalDescentEarth'),region=$('#globalDescentRegion'),label=$('#globalDescentLabel'),copy=layer?.querySelector('.global-descent-copy small');const finish=()=>destination==='planning'?openGlobalPlanningDirect():enterSelectedGlobalOA(oa);if(!layer||!earth){finish();return;}clearTimeout(globalDescentTimer);label.textContent='OA '+({'KESTREL':'01','VANTAGE':'02','VERDANT':'03','MIRAGE':'04','TEMPEST':'05','ARCTIC':'06'}[oa]||'--')+' // '+(oa==='ARCTIC'?'POLARIS':oa);if(copy)copy.textContent=destination==='planning'?'DESCENDING TO COLLECTION PLANNING LAYER':'DESCENDING THROUGH COLLECTION LAYER';earth.style.backgroundImage="url('"+GLOBAL_DESCENT_IMAGE[oa]+"')";if(region)region.style.backgroundImage="linear-gradient(rgba(2,7,10,.05),rgba(2,7,10,.05)),url('"+GLOBAL_MAP_IMAGE[oa]+"')";layer.classList.remove('hidden','run');layer.classList.toggle('to-planning',destination==='planning');layer.setAttribute('aria-hidden','false');void layer.offsetWidth;layer.classList.add('run');globalDescentTimer=setTimeout(()=>{layer.classList.add('hidden');layer.classList.remove('run','to-planning');layer.setAttribute('aria-hidden','true');finish();},3000);}
function openSelectedGlobalOA(){if(!globalSelectedOA)return;enterSelectedGlobalOA(globalSelectedOA);}

const GLOBAL_NAI_KEY='ci-global-priority-nai-v2';
const GLOBAL_NAI_MAX_AREA=.04;
let globalPlanningPoints=[],globalPlanningCommitted=false,globalPlanningDrag=-1;
function readGlobalNAIs(){try{return JSON.parse(localStorage.getItem(GLOBAL_NAI_KEY)||'{}')||{}}catch(e){return {}}}
function polygonArea(pts){if(pts.length<3)return 0;let a=0;for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];a+=p.x*q.y-q.x*p.y;}return Math.abs(a)/2;}
function polygonCentroid(pts){if(!pts.length)return null;let x=0,y=0;pts.forEach(p=>{x+=p.x;y+=p.y});return{x:x/pts.length,y:y/pts.length};}
function planningAreaFraction(){return polygonArea(globalPlanningPoints);}
function orient(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);}
function onSeg(a,b,c){return Math.min(a.x,b.x)-1e-9<=c.x&&c.x<=Math.max(a.x,b.x)+1e-9&&Math.min(a.y,b.y)-1e-9<=c.y&&c.y<=Math.max(a.y,b.y)+1e-9;}
function segCross(a,b,c,d){const o1=orient(a,b,c),o2=orient(a,b,d),o3=orient(c,d,a),o4=orient(c,d,b),eps=1e-9;if(((o1>eps&&o2<-eps)||(o1<-eps&&o2>eps))&&((o3>eps&&o4<-eps)||(o3<-eps&&o4>eps)))return true;if(Math.abs(o1)<=eps&&onSeg(a,b,c))return true;if(Math.abs(o2)<=eps&&onSeg(a,b,d))return true;if(Math.abs(o3)<=eps&&onSeg(c,d,a))return true;if(Math.abs(o4)<=eps&&onSeg(c,d,b))return true;return false;}
function planningSelfIntersects(){const p=globalPlanningPoints,n=p.length;if(n<4)return false;for(let i=0;i<n;i++){const i2=(i+1)%n;for(let j=i+1;j<n;j++){const j2=(j+1)%n;if(i===j||i2===j||j2===i)continue;if(segCross(p[i],p[i2],p[j],p[j2]))return true;}}return false;}
function planningValid(){return globalPlanningPoints.length>=3&&globalPlanningPoints.length<=4&&!planningSelfIntersects()&&planningAreaFraction()>0.00005&&planningAreaFraction()<=GLOBAL_NAI_MAX_AREA;}
function refreshGlobalTaskingDetail(oa){const p=readGlobalNAIs()[oa];if(!p)return;$('#globalOADetail').textContent=globalOAIdentityRevealed(oa)?'NAI TASKED // '+(p.points?.length||0)+' CONTROL POINTS':'REGIONAL INTELLIGENCE // CLASSIFIED';}
function openGlobalPlanning(){if(!globalSelectedOA)return;openGlobalPlanningDirect();}
/* COLLECTION PLANNING // FIRST ACCESS ORIENTATION */
const CI_PLANNING_ORIENTATION_KEY='ci-planning-orientation-v1';
let ciPlanningOrientationCompleted=false;

function ciSetPlanningOrientation(show){
    $('#planningOrientation')?.classList.toggle('hidden',!show);
    $('#planningMap')?.classList.toggle('planning-orientation-focus',show);
}

function ciShowPlanningOrientation(){
    let completed=ciPlanningOrientationCompleted;
    try{
        completed=completed||localStorage.getItem(CI_PLANNING_ORIENTATION_KEY)==='1';
    }catch(_){}
    ciSetPlanningOrientation(!completed&&!globalPlanningCommitted&&globalPlanningPoints.length===0);
}

function ciCompletePlanningOrientation(){
    const guide=$('#planningOrientation');
    if(!guide||guide.classList.contains('hidden'))return;
    ciSetPlanningOrientation(false);
    if(devProgressionSimulationActive()||devProgressionBypassActive())return;
    ciPlanningOrientationCompleted=true;
    try{
        localStorage.setItem(CI_PLANNING_ORIENTATION_KEY,'1');
    }catch(_){}
}

function openGlobalPlanningDirect(){if(!globalSelectedOA||!globalPlanningUnlocked(globalSelectedOA))return;ciFirstVisitMark('planning:'+globalSelectedOA);refreshGlobalFeatureButtons();const oa=globalSelectedOA,saved=readGlobalNAIs()[oa];globalPlanningPoints=(saved?.points||[]).map(p=>({x:p.x,y:p.y}));globalPlanningCommitted=!!saved?.committed;globalPlanningDrag=-1;$('#planningOAName').textContent='OA '+({'KESTREL':'01','VANTAGE':'02','VERDANT':'03','MIRAGE':'04','TEMPEST':'05','ARCTIC':'06'}[oa])+' // '+(oa==='ARCTIC'?'POLARIS':oa);$('#planningMap').style.backgroundImage="linear-gradient(rgba(4,10,13,.08),rgba(4,10,13,.08)),url('"+GLOBAL_PLANNING_IMAGE[oa]+"')";$('#globalPlanning').classList.remove('hidden');renderGlobalPlanning();ciShowPlanningOrientation();}
function closeGlobalPlanning(){ciSetPlanningOrientation(false);$('#globalPlanning').classList.add('hidden');globalPlanningDrag=-1;}
function eventPlanningPoint(e){const r=$('#planningMap').getBoundingClientRect();return{x:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))};}
function placeGlobalNAI(e){if(!globalSelectedOA||globalPlanningCommitted||globalPlanningDrag>=0||globalPlanningPoints.length>=4||e.target.closest?.('.planning-vertex'))return;globalPlanningPoints.push(eventPlanningPoint(e));renderGlobalPlanning();ciCompletePlanningOrientation();}
function startPlanningDrag(e,i){if(globalPlanningCommitted)return;e.preventDefault();e.stopPropagation();globalPlanningDrag=i;e.currentTarget.setPointerCapture?.(e.pointerId);}
function movePlanningDrag(e){if(globalPlanningDrag<0||globalPlanningCommitted)return;globalPlanningPoints[globalPlanningDrag]=eventPlanningPoint(e);renderGlobalPlanning();}
function endPlanningDrag(){globalPlanningDrag=-1;}
function renderGlobalPlanning(){const poly=$('#planningNAIPolygon'),vg=$('#planningNAIVertices'),pts=globalPlanningPoints,area=planningAreaFraction(),cross=planningSelfIntersects(),valid=planningValid(),over=pts.length>=3&&area>GLOBAL_NAI_MAX_AREA;poly.setAttribute('points',pts.map(p=>`${p.x*900},${p.y*650}`).join(' '));poly.classList.toggle('hidden',pts.length<2);poly.classList.toggle('invalid',over||cross);poly.classList.toggle('committed',globalPlanningCommitted);vg.innerHTML='';pts.forEach((p,i)=>{const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g');g.setAttribute('class','planning-vertex'+(globalPlanningCommitted?' committed':''));g.setAttribute('transform',`translate(${p.x*900} ${p.y*650})`);g.innerHTML=`<circle r="18" class="planning-vertex-hit"></circle><circle r="7" class="planning-vertex-dot"></circle><text x="0" y="-13" text-anchor="middle">${i+1}</text>`;g.addEventListener('pointerdown',e=>startPlanningDrag(e,i));vg.appendChild(g);});const c=polygonCentroid(pts);$('#planningCoord').textContent=c?'CENTROID // '+String(Math.round(c.x*900)).padStart(3,'0')+' / '+String(Math.round(c.y*650)).padStart(3,'0'):'CENTROID // --- / ---';$('#planningVertexCount').textContent=pts.length+' / 4';$('#planningArea').textContent=(pts.length<3?'0':Math.round(area/GLOBAL_NAI_MAX_AREA*100))+'%';$('#planningArea').classList.toggle('planning-invalid',over||cross);$('#planningCommit').disabled=!valid||globalPlanningCommitted;$('#planningUndo').disabled=!pts.length||globalPlanningCommitted;$('#planningRevise').classList.toggle('hidden',!globalPlanningCommitted);if(globalPlanningCommitted){$('#planningStatus').textContent='COMMITTED';$('#planningPrompt').textContent='PRIORITY NAI // COLLECTION TASKED';}else if(cross){$('#planningStatus').textContent='INVALID GEOMETRY';$('#planningPrompt').textContent='INVALID GEOMETRY // EDGES MAY NOT CROSS';}else if(over){$('#planningStatus').textContent='AREA EXCEEDED';$('#planningPrompt').textContent='AUTHORIZED AREA EXCEEDED // REDUCE POLYGON';}else if(valid){$('#planningStatus').textContent='READY';$('#planningPrompt').textContent='COLLECTION AREA VALID // COMMIT WHEN READY';}else if(pts.length){const need=Math.max(0,3-pts.length);$('#planningStatus').textContent='DRAFT';$('#planningPrompt').textContent=need?'DEFINE AREA OF INTELLIGENCE INTEREST // '+need+' MORE POINT'+(need===1?'':'S')+' REQUIRED':'OPTIONAL FOURTH POINT // OR COMMIT';}else{$('#planningStatus').textContent='NOT TASKED';$('#planningPrompt').textContent='DEFINE AREA OF INTELLIGENCE INTEREST // 3-4 CONTROL POINTS';}}
function undoGlobalPlanningPoint(){if(globalPlanningCommitted||!globalPlanningPoints.length)return;globalPlanningPoints.pop();renderGlobalPlanning();}
function clearGlobalPlanning(){globalPlanningPoints=[];globalPlanningCommitted=false;if(globalSelectedOA){const all=readGlobalNAIs();delete all[globalSelectedOA];localStorage.setItem(GLOBAL_NAI_KEY,JSON.stringify(all));$('#globalOADetail').textContent='REGIONAL PICTURE AVAILABLE';if(activeOA===globalSelectedOA)cpRenderStrategicPriorityNAI();}renderGlobalPlanning();}
function reviseGlobalPlanning(){if(!globalSelectedOA)return;globalPlanningCommitted=false;renderGlobalPlanning();}
function commitGlobalPlanning(){if(!globalSelectedOA||!planningValid())return;globalPlanningCommitted=true;const all=readGlobalNAIs();all[globalSelectedOA]={points:globalPlanningPoints.map(p=>({x:p.x,y:p.y})),committed:true,updated:Date.now()};localStorage.setItem(GLOBAL_NAI_KEY,JSON.stringify(all));renderGlobalPlanning();refreshGlobalTaskingDetail(globalSelectedOA);if(activeOA===globalSelectedOA)cpRenderStrategicPriorityNAI();ciRadioEvent('isrCollectionPlan');}
let planningSuppressClick=false;
const planningMapEl=$('#planningMap');if(planningMapEl){planningMapEl.addEventListener('pointermove',e=>{if(globalPlanningDrag>=0){planningSuppressClick=true;movePlanningDrag(e);}});planningMapEl.addEventListener('click',e=>{if(planningSuppressClick){planningSuppressClick=false;return;}if(e.target.closest?.('.planning-vertex'))return;placeGlobalNAI(e);});}window.addEventListener('pointerup',()=>{endPlanningDrag();setTimeout(()=>{planningSuppressClick=false},0)});window.addEventListener('pointercancel',()=>{endPlanningDrag();planningSuppressClick=false});


async function refreshPrivacyChoicesEntry(){
  const button=$('#privacyChoicesBtn');
  const status=$('#privacyChoicesStatus');
  if(!button)return;

  const plugin=window.Capacitor?.Plugins?.PrivacyChoices;
  if(!plugin){
    button.hidden=true;
    if(status)status.textContent='PRIVACY OPTIONS AVAILABLE IN ANDROID APP';
    return;
  }

  button.hidden=true;
  try{
    const result=await plugin.getStatus();
    if(!result?.initialized){
      if(status)status.textContent='PRIVACY OPTIONS INITIALIZING - TRY AGAIN SHORTLY';
      return;
    }

    button.hidden=!result.required;
    if(!result.required&&status)status.textContent='NO ADDITIONAL PRIVACY OPTIONS REQUIRED';
  }catch(e){
    console.error('Privacy Choices status error',e);
    button.hidden=true;
    if(status)status.textContent='PRIVACY OPTIONS UNAVAILABLE';
  }
}
async function openPrivacyChoices(){
  const status=$('#privacyChoicesStatus');

  try{
    const capacitor=window.Capacitor;
    const plugin=capacitor?.Plugins?.PrivacyChoices;

    if(!plugin){
      if(status)status.textContent='PRIVACY OPTIONS AVAILABLE IN ANDROID APP';
      return;
    }

    if(status)status.textContent='CHECKING PRIVACY OPTIONS...';

    const result=await plugin.getStatus();

    if(!result?.initialized){
      if(status)status.textContent='PRIVACY OPTIONS INITIALIZING - TRY AGAIN SHORTLY';
      return;
    }

    if(!result?.required){
      $('#privacyChoicesBtn').hidden=true;
      if(status)status.textContent='NO ADDITIONAL PRIVACY OPTIONS REQUIRED';
      return;
    }

    $('#privacyChoicesBtn').hidden=false;
    if(status)status.textContent='OPENING PRIVACY OPTIONS...';

    await plugin.show();

    if(status)status.textContent='PRIVACY CHOICES UPDATED';
  }catch(e){
    console.error('Privacy Choices error',e);
    if(status)status.textContent='PRIVACY OPTIONS UNAVAILABLE';
  }
}

/* Controller configuration interface lifecycle */

let ciControllerConfigFrame = null;
let ciControllerConfigLast = 0;

const ciControllerConfigFields = {
    ciLeftDeadzone:'leftDeadzone',
    ciRightDeadzone:'rightDeadzone',
    ciLeftSensitivity:'leftSensitivity',
    ciRightSensitivity:'rightSensitivity'
};

function ciControllerConfigElement(id) {
    return document.getElementById(id);
}

function ciControllerConfigNotice(message) {
    ciControllerConfigElement(
        'ciControllerConfigNotice'
    ).textContent = message;
}

function ciControllerConfigProfile() {
    return ciControllerConfigElement(
        'ciControllerEditProfile'
    ).value;
}

/* .152 Controller Visual Map */

let ciControllerVisualProfile = null;
let ciControllerVisualSelected = null;

const ciControllerVisualLabels = {
    A:'SELECT / CONFIRM',
    B:'CANCEL / BACK',
    X:'COLLECT',
    Y:'CONTEXT ACTION',
    L1:'PREVIOUS TRACK',
    R1:'NEXT TRACK',
    L2:'CLEAR',
    R2:'INTERCEPT',
    SELECT:'MISSION INFO',
    START:'PAUSE',
    L3:'MANUAL FLIGHT TOGGLE',
    R3:'RECENTER CURSOR',
    UP:'PASSIVE ISR',
    DOWN:'SUPPLY',
    LEFT:'EWO',
    RIGHT:'MISSION ACTION'
};

function ciControllerVisualPhysicalLabel(name) {
    return {
        UP:'▲',
        DOWN:'▼',
        LEFT:'◀',
        RIGHT:'▶'
    }[name] || name;
}

function ciControllerVisualLayout(profile) {
    const handheld = profile !== 'standard';

    const common = {
        L2:[20,7],
        R2:[80,7],
        L1:[20,17],
        R1:[80,17],
        SELECT:[42,76],
        START:[58,76],
        L3:[20,37],
        R3:[80,69],
        UP:[20,59],
        DOWN:[20,83],
        LEFT:[13,71],
        RIGHT:[27,71]
    };

    const face = handheld
        ? {
            X:[80,29],
            A:[87,41],
            B:[80,53],
            Y:[73,41]
        }
        : {
            Y:[80,29],
            B:[87,41],
            A:[80,53],
            X:[73,41]
        };

    if (handheld) {
        return {
            L2:[15,7],
            R2:[85,7],
            L1:[15,15],
            R1:[85,15],
            L3:[14,35],
            R3:[85,60],
            X:[87,27],
            A:[91,35],
            B:[87,43],
            Y:[83,35],
            UP:[16,53],
            DOWN:[16,69],
            LEFT:[11.7,61],
            RIGHT:[20.3,61],
            SELECT:[83,80],
            START:[90,80]
        };
    }

    return {...common,...face};
}

function ciControllerVisualBuild(profile) {
    const host = ciControllerConfigElement(
        'ciControllerDiagram'
    );

    if (!host) return;

    const functionMap = ciControllerFunctionMap();

    if (functionMap) {
        functionMap.setAttribute('role','button');
        functionMap.setAttribute('tabindex','0');
        functionMap.setAttribute(
            'aria-label','Controller function map'
        );
        functionMap.setAttribute(
            'aria-expanded',
            String(ciControllerFunctionMapActive())
        );
    }

    host.replaceChildren();
    host.classList.toggle(
        'ci-visual-handheld',
        profile !== 'standard'
    );

    const body = document.createElement('div');
    body.className = 'ci-visual-controller-body';

    body.innerHTML = profile === 'standard'
        ? `<svg viewBox="0 0 600 320"
                aria-hidden="true">
            <path d="M110 68 Q60 78 45 145
                L22 245 Q12 298 58 300
                Q85 300 110 258 L160 218
                H440 L490 258 Q515 300 542 300
                Q588 298 578 245 L555 145
                Q540 78 490 68 Z"
                fill="#182b34" stroke="#78939e"
                stroke-width="2"/>
            <rect x="205" y="95" width="190"
                height="100" rx="12"
                fill="#0b1820" stroke="#354d56"/>
           </svg>`
        : `<svg viewBox="0 0 600 320"
        aria-hidden="true">

        <defs>
            <linearGradient id="ciRG556Shell"
                x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#34434a"/>
                <stop offset="55%" stop-color="#1e2c33"/>
                <stop offset="100%" stop-color="#111d24"/>
            </linearGradient>
        </defs>

        <g stroke="#78939e" stroke-width="1.5">

            <!-- Shoulder assemblies -->
            <path d="M42 46 Q42 8 83 7
                Q117 7 137 46Z"
                fill="#18272f"/>

            <path d="M463 46 Q483 7 517 7
                Q558 8 558 46Z"
                fill="#18272f"/>

            <!-- Contoured ergonomic housing -->
            <path d="M48 48
                Q80 33 142 36
                H458
                Q520 33 552 48
                Q570 60 577 101
                L591 220
                Q597 269 570 291
                Q542 313 516 288
                Q491 266 465 266
                H135
                Q109 266 84 288
                Q58 313 30 291
                Q3 269 9 220
                L23 101
                Q30 60 48 48Z"
                fill="url(#ciRG556Shell)"/>

            <!-- Screen bezel -->
            <rect x="150" y="54"
                width="300" height="185"
                rx="9" fill="#080f14"/>

            <!-- 16:9 active display -->
            <rect x="158" y="67.125"
                width="284" height="159.75"
                rx="3" fill="#09171e"
                stroke="#354d56"/>

            <!-- Left analog stick ring -->
            <circle cx="84" cy="112" r="30"
                fill="#101c23"/>
            <circle cx="84" cy="112" r="25"
                fill="none" stroke="#a4b7be"
                stroke-width="2.5"/>

            <!-- Right analog stick ring -->
            <circle cx="510" cy="192" r="30"
                fill="#101c23"/>
            <circle cx="510" cy="192" r="25"
                fill="none" stroke="#a4b7be"
                stroke-width="2.5"/>

            <!-- Connected physical D-pad -->
            <circle cx="96" cy="195.2" r="37"
                fill="#101c23" stroke="#354d56"/>

            <path d="M83 157
                H109 Q114 157 114 162
                V177 H129 Q134 177 134 182
                V208 Q134 213 129 213
                H114 V228 Q114 233 109 233
                H83 Q78 233 78 228
                V213 H63 Q58 213 58 208
                V182 Q58 177 63 177
                H78 V162 Q78 157 83 157Z"
                fill="#263d47"/>

            <!-- Non-remappable system controls -->
            <circle cx="73" cy="256" r="10"
                fill="#101c23"/>
            <circle cx="107" cy="256" r="10"
                fill="#101c23"/>

        </g>

        <g fill="#8ebfc7" font-size="8"
            text-anchor="middle">
            <text x="73" y="259">FN</text>
            <text x="107" y="259">BACK</text>
        </g>

        <g fill="#607d86" font-size="6"
            text-anchor="middle">
            <text x="90" y="274">SYSTEM CONTROLS</text>
        </g>

       </svg>`;

    host.appendChild(body);

    const center = document.createElement('div');
    center.className = 'ci-visual-center-label';
    if (profile === 'standard') {
        center.textContent = 'OPERATIONAL INPUT';
    } else {
        center.innerHTML = `
            <span class="ci-rg556-screen-brand">
                CONTACT IMMINENT
            </span>
            <span class="ci-rg556-screen-heading">
                CONTROLLER FUNCTION MAP
            </span>
            <strong class="ci-rg556-screen-control">
                SELECT
            </strong>
            <span class="ci-rg556-screen-action">
                SELECT A CONTROL
            </span>
            <span class="ci-rg556-screen-caption">
                SELECT CONTROL TO INSPECT
            </span>`;
    }
    host.appendChild(center);

    const factory = window.CIController.profiles[profile];
    const layout = ciControllerVisualLayout(profile);

    for (const [name,index] of Object.entries(factory)) {
        const position = layout[name];
        if (!position) continue;

        const button = document.createElement('button');

        button.type = 'button';
        button.id = 'ciVisualButton'+index;
        button.className = 'ci-visual-control';
        button.dataset.hardware = String(index);
        button.dataset.physical = name;

        button.style.left = position[0]+'%';
        button.style.top = position[1]+'%';

        if (['L1','L2','R1','R2'].includes(name)) {
            button.classList.add('ci-visual-shoulder');
        }

        if (['SELECT','START'].includes(name)) {
            button.classList.add('ci-visual-system');
        }

        if (['L3','R3'].includes(name)) {
            button.classList.add('ci-visual-stick');

            const dot = document.createElement('i');
            dot.className = 'ci-visual-stick-position';
            button.appendChild(dot);
        }

        const label = document.createElement('span');
        label.className = 'ci-visual-physical-label';
        label.textContent =
            ciControllerVisualPhysicalLabel(name);

        button.appendChild(label);

        button.addEventListener('click',()=>{
            ciControllerVisualSelect(index);
        });

        host.appendChild(button);
    }

    ciControllerVisualProfile = profile;
    ciControllerVisualSelected = null;
}

/* .152 Press-to-Bind Interface */

let ciCaptureSession = null;

function ciCaptureElement(id) {
    return document.getElementById(id);
}

function ciControllerCaptureOpen(profile,action,index) {
    const api = window.CIController;
    const dialog = ciCaptureElement(
        'ciControllerCaptureDialog'
    );

    if (ciCaptureSession || dialog.open) return;

    /* .152 Offline Assignment Management */

    const capturing = false;

    const physical = Object.keys(
        api.profiles[profile]
    ).find(name =>
        api.profiles[profile][name] === index
    );

    ciCaptureSession = {
        profile,
        action,
        index,
        capturing
    };

    /* .152 Individual Restoration Interface */

    const restore = ciCaptureElement('ciCaptureRestore');
    const factoryIndex = api.profiles[profile][action];
    const factoryLabel = ciControllerVisualPhysicalLabel(action);

    restore.disabled = index === factoryIndex;

    restore.textContent = restore.disabled
        ? 'FACTORY ASSIGNMENT ACTIVE // '+factoryLabel
        : 'RESTORE DEFAULT // '+factoryLabel;

    ciCaptureElement('ciCaptureAction').textContent =
        ciControllerVisualLabels[action] || action;

    ciCaptureElement('ciCaptureIcon').innerHTML =
        ciControllerAssignmentIcon(physical,profile);

    ciCaptureElement('ciCaptureChange').disabled = false;

    ciCaptureElement('ciCaptureStatus').textContent =
        'ASSIGNMENT MANAGEMENT';

    ciCaptureElement('ciCaptureInstruction').textContent =
        'Choose Change Assignment, Restore Default, or Cancel. A matching connected controller is required to change an assignment.';

    ciCaptureElement('ciCaptureCountdown').textContent =
        'PHYSICAL INPUT CAPTURE INACTIVE';

    ciCaptureElement('ciCaptureProgressFill').style.width =
        '0%';

    try {
        dialog.showModal();
    } catch (_) {
        api.cancelCapture();
        ciCaptureSession = null;

        ciControllerConfigNotice(
            'REMAPPING INTERFACE COULD NOT OPEN'
        );
    }
}

/* .154 Assignment Management */

function ciControllerCaptureStart() {
    const session = ciCaptureSession;
    const api = window.CIController;

    if (!session || session.capturing) return;

    if (!api.beginCapture(session.profile,session.action)) {
        ciCaptureElement('ciCaptureStatus').textContent =
            'CONNECT CONTROLLER TO REASSIGN';

        ciCaptureElement('ciCaptureInstruction').textContent =
            'Connect a controller matching the selected profile, then try Change Assignment again.';

        return;
    }

    session.capturing = true;

    ciCaptureElement('ciCaptureChange').disabled = true;
    ciCaptureElement('ciCaptureStatus').textContent =
        'RELEASE ALL BUTTONS';

    ciCaptureElement('ciCaptureInstruction').textContent =
        'Release all buttons before making an assignment.';

    ciCaptureElement('ciCaptureCountdown').textContent =
        '15 SECONDS REMAINING';

    ciCaptureElement('ciCaptureProgressFill').style.width =
        '100%';

    window.CIControllerMenu?.leave();
}

/* End .154 Assignment Management */

function ciControllerCaptureUpdate() {
    if (!ciCaptureSession) return;

    const api = window.CIController;
    const session = ciCaptureSession;

    if (!session.capturing) return;

    const capture = api.getCaptureState();

    if (capture.active) {
        const waiting = capture.phase === 'waiting';

        ciCaptureElement('ciCaptureStatus').textContent =
            waiting
                ? 'AWAITING INPUT...'
                : 'RELEASE ALL BUTTONS';

        ciCaptureElement('ciCaptureInstruction').textContent =
            waiting
                ? 'Press the physical button you wish to assign.'
                : 'Release all buttons before making an assignment.';

        const seconds = Math.ceil(
            capture.remaining / 1000
        );

        ciCaptureElement('ciCaptureCountdown').textContent =
            seconds+' SECONDS REMAINING';

        ciCaptureElement('ciCaptureProgressFill').style.width =
            Math.max(
                0,
                Math.min(100,capture.remaining/150)
            )+'%';

        return;
    }

    ciCaptureSession = null;

    const dialog = ciCaptureElement(
        'ciControllerCaptureDialog'
    );

    if (dialog.open) dialog.close();

    const result = capture.result;

    if (result?.status === 'restored') {
        ciControllerConfigElement(
            'ciControllerRemapAction'
        ).value = session.action;

        ciControllerConfigRefresh();

        ciControllerConfigNotice(
            (ciControllerVisualLabels[session.action] ||
                session.action) +
            ' RESTORED TO FACTORY DEFAULT // '+
            ciControllerVisualPhysicalLabel(session.action)
        );

        return;
    }

    if (result?.status === 'assigned') {
        const physical = Object.keys(
            api.profiles[session.profile]
        ).find(name =>
            api.profiles[session.profile][name] === result.index
        );

        ciControllerConfigElement(
            'ciControllerRemapAction'
        ).value = session.action;

        ciControllerConfigRefresh();

        ciControllerConfigNotice(
            (ciControllerVisualLabels[session.action] ||
                session.action) +
            ' ASSIGNED TO '+physical+
            (result.index !== session.index
                ? ' // CONFLICT SWAPPED'
                : ' // UNCHANGED')
        );

        return;
    }

    const messages = {
        cancelled:'ASSIGNMENT CANCELLED',
        timeout:'ASSIGNMENT TIMED OUT',
        disconnected:'CONTROLLER DISCONNECTED',
        interrupted:'ASSIGNMENT INTERRUPTED',
        'profile-changed':'CONTROLLER PROFILE CHANGED',
        'save-failed':'ASSIGNMENT COULD NOT BE SAVED'
    };

    ciControllerConfigNotice(
        messages[result?.status] ||
        'ASSIGNMENT CANCELLED'
    );
}

function ciControllerCaptureCancel() {
    if (!ciCaptureSession) return;

    if (!ciCaptureSession.capturing) {
        ciCaptureSession = null;

        const dialog = ciCaptureElement(
            'ciControllerCaptureDialog'
        );

        if (dialog.open) dialog.close();

        ciControllerConfigNotice(
            'ASSIGNMENT CONFIGURATION CLOSED'
        );

        return;
    }

    window.CIController.cancelCapture();
    ciControllerCaptureUpdate();
}

function ciControllerCaptureRestore() {
    if (!ciCaptureSession) return;

    const api = window.CIController;
    const session = ciCaptureSession;

    if (ciCaptureElement('ciCaptureRestore').disabled) {
        return;
    }

    if (session.capturing) {
        if (!api.getCaptureState().active) return;

        api.restoreCapturedButton();
        ciControllerCaptureUpdate();

        return;
    }

    const restored = api.restoreButton(
        session.profile,
        session.action
    );

    if (!restored) {
        ciCaptureElement('ciCaptureStatus').textContent =
            'RESTORATION COULD NOT BE SAVED';

        return;
    }

    ciCaptureSession = null;

    const dialog = ciCaptureElement(
        'ciControllerCaptureDialog'
    );

    if (dialog.open) dialog.close();

    ciControllerConfigElement(
        'ciControllerRemapAction'
    ).value = session.action;

    ciControllerConfigRefresh();

    ciControllerConfigNotice(
        (ciControllerVisualLabels[session.action] ||
            session.action) +
        ' RESTORED TO FACTORY DEFAULT // '+
        ciControllerVisualPhysicalLabel(session.action)
    );
}

function ciControllerCaptureBind() {
    ciCaptureElement('ciCaptureChange')
        .addEventListener(
            'click',
            ciControllerCaptureStart
        );

    const dialog = ciCaptureElement(
        'ciControllerCaptureDialog'
    );

    ciCaptureElement('ciCaptureRestore')
        .addEventListener(
            'click',
            ciControllerCaptureRestore
        );

    ciCaptureElement('ciCaptureCancel')
        .addEventListener(
            'click',
            ciControllerCaptureCancel
        );

    dialog.addEventListener('cancel',event=>{
        event.preventDefault();
        ciControllerCaptureCancel();
    });

    dialog.addEventListener('close',()=>{
        if (ciCaptureSession && !dialog.open) {
            ciControllerCaptureCancel();
        }
    });
}

/* End .152 Press-to-Bind Interface */

function ciControllerVisualSelect(index) {
    const profile = ciControllerConfigProfile();

    const mapping = window.CIController
        .getConfiguration().profiles[profile].buttons;

    const action = Object.keys(mapping).find(
        name=>mapping[name]===index
    );

    if (!action) return;

    ciControllerVisualSelected = index;

    ciControllerConfigElement(
        'ciControllerRemapAction'
    ).value = action;

    ciControllerConfigElement(
        'ciControllerRemapButton'
    ).value = String(index);

    ciControllerVisualRefresh();
    ciControllerCaptureOpen(profile,action,index);
}

/* .152 Graphical Assignment Directory */

function ciControllerAssignmentIcon(name,profile) {
    const handheld = profile !== 'standard';

    const colors = handheld
        ? {
            A:'#ff7676',
            B:'#f5d46b',
            X:'#79a7ff',
            Y:'#69db8b'
        }
        : {
            A:'#69db8b',
            B:'#ff7676',
            X:'#79a7ff',
            Y:'#f5d46b'
        };

    let shape = '';
    let label = ciControllerVisualPhysicalLabel(name);
    let color = colors[name] || '#b4cbd2';

    if (['A','B','X','Y'].includes(name)) {
        shape = `
            <circle cx="22" cy="20" r="16"
                fill="#101c23" stroke="#78939e"/>`;
    } else if (['L1','L2','R1','R2'].includes(name)) {
        shape = `
            <rect x="2" y="8" width="40"
                height="24" rx="6"
                fill="#243d47" stroke="#78939e"/>`;
    } else if (['L3','R3'].includes(name)) {
        shape = `
            <circle cx="22" cy="20" r="18"
                fill="#101c23" stroke="#78939e"/>
            <circle cx="22" cy="20" r="13"
                fill="#344c56" stroke="#a4b7be"/>`;
    } else if (['UP','DOWN','LEFT','RIGHT'].includes(name)) {
        shape = `
            <path d="M16 3H28V14H39V26H28V37
                H16V26H5V14H16Z"
                fill="#263d47" stroke="#78939e"/>`;
    } else {
        label = name === 'SELECT'
            ? (handheld ? 'SE' : 'VIEW')
            : (handheld ? 'ST' : 'MENU');

        shape = `
            <rect x="2" y="10" width="40"
                height="20" rx="10"
                fill="#101c23" stroke="#78939e"/>`;
    }

    /* .152 Directional Icon Refinement */

    const directions = {
        UP:    [22,9,0],
        DOWN:  [22,31,180],
        LEFT:  [11,20,270],
        RIGHT: [33,20,90]
    };

    if (directions[name]) {
        const [x,y,rotation] = directions[name];

        return `
            <svg viewBox="0 0 44 40" aria-hidden="true">
                <path d="M16 3H28V14H39V26H28V37
                    H16V26H5V14H16Z"
                    fill="#263d47"
                    stroke="#78939e"/>

                <rect x="${x-5.5}" y="${y-5.5}"
                    width="11" height="11" rx="1"
                    fill="#48636f"/>

                <path d="M-4 3L0 -3L4 3Z"
                    transform="translate(${x} ${y})
                        rotate(${rotation})"
                    fill="#e1edf0"/>
            </svg>`;
    }

    const fontSize = label.length > 3 ? 8 : 12;

    return `
        <svg viewBox="0 0 44 40" aria-hidden="true">
            ${shape}
            <text x="22" y="24"
                text-anchor="middle"
                font-size="${fontSize}"
                font-weight="700"
                fill="${color}">${label}</text>
        </svg>`;
}

function ciControllerAssignmentDirectory(profile,mapping) {
    const host = ciControllerConfigElement(
        'ciControllerMappingSummary'
    );

    if (!host) return;

    const factory = window.CIController.profiles[profile];

    const order = [
        'A','B','X','Y',
        'L1','R1','L2','R2',
        'L3','R3',
        'UP','DOWN','LEFT','RIGHT',
        'SELECT','START'
    ];

    const signature = JSON.stringify([
        profile,
        mapping
    ]);

    host.classList.add('ci-assignment-directory');

    if (host.dataset.assignmentSignature !== signature ||
        !host.querySelector('.ci-assignment-entry')) {

        host.replaceChildren();

        const heading = document.createElement('div');
        heading.className = 'ci-assignment-heading';
        heading.textContent = 'CURRENT GAMEPLAY ASSIGNMENTS';
        host.appendChild(heading);

        const grid = document.createElement('div');
        grid.className = 'ci-assignment-grid';

        for (const physical of order) {
            const index = factory[physical];

            const action = Object.keys(mapping).find(
                name => mapping[name] === index
            );

            const entry = document.createElement('button');
            entry.type = 'button';
            entry.id = 'ciAssignmentEntry'+index;
            entry.className = 'ci-assignment-entry';
            entry.dataset.hardware = String(index);

            const icon = document.createElement('span');
            icon.className = 'ci-assignment-icon';
            icon.innerHTML = ciControllerAssignmentIcon(
                physical,profile
            );

            const label = document.createElement('span');
            label.className = 'ci-assignment-function';
            label.textContent =
                ciControllerVisualLabels[action]
                || 'UNASSIGNED';

            entry.append(icon,label);

            entry.setAttribute(
                'aria-label',
                physical+' : '+label.textContent
            );

            entry.addEventListener('click',()=>{
                ciControllerVisualSelect(index);
            });

            grid.appendChild(entry);
        }

        host.appendChild(grid);
        host.dataset.assignmentSignature = signature;
    }

    host.querySelectorAll(
        '.ci-assignment-entry'
    ).forEach(entry=>{
        const selected =
            Number(entry.dataset.hardware)
            === ciControllerVisualSelected;

        entry.classList.toggle('selected',selected);

        entry.setAttribute(
            'aria-pressed',
            String(selected)
        );
    });
}

/* End .152 Graphical Assignment Directory */

function ciControllerVisualRefresh() {
    const host = ciControllerConfigElement(
        'ciControllerDiagram'
    );

    if (!host) return;

    const api = window.CIController;
    const profile = ciControllerConfigProfile();

    if (ciControllerVisualProfile !== profile) {
        ciControllerVisualBuild(profile);
    }

    const mapping = api.getConfiguration()
        .profiles[profile].buttons;

    const factory = api.profiles[profile];

    const actionSelect = ciControllerConfigElement(
        'ciControllerRemapAction'
    );

    const hardwareSelect = ciControllerConfigElement(
        'ciControllerRemapButton'
    );

    for (const option of hardwareSelect.options) {
        const index = Number(option.value);

        const physical = Object.keys(factory).find(
            name=>factory[name]===index
        );

        option.textContent =
            (physical || 'UNKNOWN')+' // B'+index;
    }

    ciControllerVisualSelected =
        mapping[actionSelect.value];

    const summary = [];

    host.querySelectorAll(
        '.ci-visual-control'
    ).forEach(button=>{
        const index = Number(button.dataset.hardware);

        const action = Object.keys(mapping).find(
            name=>mapping[name]===index
        );

        const physical = button.dataset.physical;
        const label = ciControllerVisualLabels[action];

        button.classList.toggle(
            'selected',
            index===ciControllerVisualSelected
        );

        button.setAttribute(
            'aria-pressed',
            String(index===ciControllerVisualSelected)
        );

        button.setAttribute(
            'aria-label',
            physical+' : '+label
        );

        button.title = physical+' // '+label;

        summary.push(physical+' = '+label);
    });

    ciControllerAssignmentDirectory(profile,mapping);

    const selected = host.querySelector(
        '.ci-visual-control.selected'
    );

    const detail = ciControllerConfigElement(
        'ciControllerVisualDetail'
    );

    const screenControl = host.querySelector(
        '.ci-rg556-screen-control'
    );

    const screenAction = host.querySelector(
        '.ci-rg556-screen-action'
    );

    if (selected && screenControl && screenAction) {
        screenControl.textContent =
            selected.dataset.physical;

        screenAction.textContent =
            ciControllerVisualLabels[actionSelect.value]
            || 'UNASSIGNED';
    }

    if (selected && detail) {
        detail.querySelector('span').textContent =
            selected.dataset.physical+' // CONTROL';

        detail.querySelector('strong').textContent =
            ciControllerVisualLabels[actionSelect.value];
    }
}

function ciControllerVisualLive(d) {
    const host = ciControllerConfigElement(
        'ciControllerDiagram'
    );

    if (!host) return;

    const matches = d &&
        d.profile===ciControllerVisualProfile;

    host.querySelectorAll(
        '.ci-visual-control'
    ).forEach(button=>{
        const index = Number(button.dataset.hardware);
        const raw = matches ? d.buttons[index] : null;

        button.classList.toggle(
            'active',
            Boolean(raw?.pressed || raw?.value>=.5)
        );

        const dot = button.querySelector(
            '.ci-visual-stick-position'
        );

        if (dot) {
            const axis =
                button.dataset.physical==='L3' ? 0 : 2;

            const x = matches
                ? Math.max(-1,Math.min(1,d.axes[axis]||0))
                : 0;

            const y = matches
                ? Math.max(-1,Math.min(1,d.axes[axis+1]||0))
                : 0;

            dot.style.left = (50+x*30)+'%';
            dot.style.top = (50+y*30)+'%';
        }
    });
}

/* End .152 Controller Visual Map */

/* .152 Display Assistance Preferences */
const ciDisplayPreferenceKey = 'ci.display.preferences.v1';

const ciDisplayPreferenceDefaults = Object.freeze({
    controllerPrompts: true,
    contextualHints: true,
    fpsCounter: false,
    environmentalGraphics: 'FULL'
});

function ciDisplayNormalizePreferences(value) {
    const source = value && typeof value === 'object'
        ? value
        : {};

    return {
        controllerPrompts:
            typeof source.controllerPrompts === 'boolean'
                ? source.controllerPrompts
                : ciDisplayPreferenceDefaults.controllerPrompts,
        contextualHints:
            typeof source.contextualHints === 'boolean'
                ? source.contextualHints
                : ciDisplayPreferenceDefaults.contextualHints,
        fpsCounter:
            typeof source.fpsCounter === 'boolean'
                ? source.fpsCounter
                : ciDisplayPreferenceDefaults.fpsCounter,
        environmentalGraphics:
            ['OFF', 'REDUCED', 'FULL'].includes(
                source.environmentalGraphics
            )
                ? source.environmentalGraphics
                : ciDisplayPreferenceDefaults.environmentalGraphics
    };
}

function ciDisplayLoadPreferences() {
    try {
        return ciDisplayNormalizePreferences(
            JSON.parse(
                localStorage.getItem(ciDisplayPreferenceKey)
            )
        );
    } catch (_) {
        return ciDisplayNormalizePreferences(null);
    }
}

let ciDisplayPreferences = ciDisplayLoadPreferences();

function ciDisplayGetPreferences() {
    return { ...ciDisplayPreferences };
}

function ciDisplaySetPreference(name, value) {
    if (!Object.prototype.hasOwnProperty.call(
        ciDisplayPreferenceDefaults, name
    )) {
        return false;
    }

    /* CI157 ENV005 // GRAPHICS PREFERENCE VALIDATION */
    if (name === 'environmentalGraphics') {
        if (!['OFF', 'REDUCED', 'FULL'].includes(value)) {
            return false;
        }
    } else if (typeof value !== 'boolean') {
        return false;
    }

    const next = {
        ...ciDisplayPreferences,
        [name]: value
    };

    try {
        localStorage.setItem(
            ciDisplayPreferenceKey,
            JSON.stringify(next)
        );
    } catch (_) {
        return false;
    }

    ciDisplayPreferences = next;
    return true;
}

/* .152 Physical Controller Prompt Resolution */
function ciControllerPromptResolve(
    profile,
    action,
    factoryNavigation = false
) {
    const api = window.CIController;

    if (!api || !api.profiles ||
        !Object.prototype.hasOwnProperty.call(
            api.profiles, profile
        )) {
        return null;
    }

    const factory = api.profiles[profile];

    if (!Object.prototype.hasOwnProperty.call(
        factory, action
    )) {
        return null;
    }

    const mapping = factoryNavigation
        ? factory
        : api.getConfiguration()?.profiles?.[profile]?.buttons;

    if (!mapping) return null;

    const index = mapping[action];

    if (!Number.isInteger(index)) return null;

    const physical = Object.keys(factory).find(
        name => factory[name] === index
    );

    if (!physical) return null;

    return {
        profile,
        action,
        index,
        physical,
        label: ciControllerVisualPhysicalLabel(physical)
    };
}

function ciDisplayPreferenceBind() {
    const controls = {
        controllerPrompts: 'ciDisplayControllerPrompts',
        contextualHints: 'ciDisplayContextualHints',
        fpsCounter: 'ciDisplayFpsCounter',
        environmentalGraphics: 'ciDisplayEnvironmentalGraphics'
    };

    Object.entries(controls).forEach(([name, id]) => {
        const el = document.getElementById(id);

        if (!el || el.dataset.ciDisplayBound) return;

        el.dataset.ciDisplayBound = '1';

        const graphics = name === 'environmentalGraphics';

        const syncValue = () => {
            el.value = graphics
                ? ciDisplayPreferences[name]
                : (ciDisplayPreferences[name] ? 'ON' : 'OFF');
        };

        syncValue();

        el.addEventListener('change', () => {
            ciDisplaySetPreference(
                name,
                graphics ? el.value : el.value === 'ON'
            );

            syncValue();
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener(
        'DOMContentLoaded',
        ciDisplayPreferenceBind,
        { once: true }
    );
} else {
    ciDisplayPreferenceBind();
}

/* .152 Dynamic Gameplay Prompt Presentation */

const ciGameplayPromptTargets = Object.freeze({
    collect: 'X',
    clear: 'L2',
    intercept: 'R2',
    passiveDeploy: 'UP',
    ewoSweep: 'LEFT',
    supplyUse: 'DOWN',
    tempestPriority: 'RIGHT',
    mirageReopenAssessment: 'RIGHT'
});

let ciGameplayPromptLast = -Infinity;
let ciGameplayPromptSignature = null;

function ciGameplayPromptClear() {
    Object.keys(ciGameplayPromptTargets).forEach(id => {
        const el = document.getElementById(id);

        if (!el) return;

        el.removeAttribute('data-ci-controller-prompt');
        el.removeAttribute('data-ci-controller-physical');
        el.removeAttribute('data-ci-controller-profile');
    });

    ciGameplayPromptSignature = null;
}

/* .152 Gameplay Prompt Context Isolation */

function ciGameplayPromptContext() {
    if (ciControllerVisible('mirageAssessmentOverlay')) {
        return 'assessment';
    }

    if (intelDropActive &&
        ciControllerVisible('intelDrop') &&
        ciControllerIntelIndex >= 0) {

        const options = [
            {id:'intelMitigate',kind:'MITIGATE'},
            {id:'intelExploit',kind:'EXPLOIT'},
            {id:'intelSupply',kind:'SUPPLY'}
        ].filter(o =>
            ciControllerButtonAvailable(o.id) &&
            !(campaignMission === 'TUTORIAL' &&
              tutorialIntelSeen.has(o.kind))
        );

        if (ciControllerIntelIndex < options.length) {
            return 'intelligence';
        }
    }

    if (supplyRepairMode) return 'supply';
    if (ewoTargetMode) return 'ewo';
    if (passiveDeployMode) return 'passive';

    return 'normal';
}

function ciGameplayPromptAllowed(id,context) {
    switch (context) {
        case 'assessment':
        case 'intelligence':
            return false;

        case 'supply':
            return id === 'supplyUse';

        case 'ewo':
            return id === 'ewoSweep';

        case 'passive':
            return id === 'passiveDeploy';

        case 'normal':
            return true;

        default:
            return false;
    }
}

function ciGameplayPromptRefresh(now) {
    if (now - ciGameplayPromptLast < 200) return;

    ciGameplayPromptLast = now;

    const api = window.CIController;
    const input = api?.state;

    const active = Boolean(
        ciDisplayPreferences.controllerPrompts &&
        running &&
        !window.CP_MENU &&
        !window.CP_PAUSED &&
        !document.hidden &&
        document.hasFocus() &&
        input?.connected &&
        input?.profile &&
        api?.settings?.enabled
    );

    if (!active) {
        if (ciGameplayPromptSignature !== null) {
            ciGameplayPromptClear();
        }

        return;
    }

    const profile = input.profile;

    const mapping =
        api.getConfiguration()?.profiles?.[profile]?.buttons;

    if (!mapping) {
        ciGameplayPromptClear();
        return;
    }

    const context = ciGameplayPromptContext();

    const signature = JSON.stringify([
        profile,
        mapping,
        context
    ]);

    if (signature === ciGameplayPromptSignature) return;

    Object.entries(ciGameplayPromptTargets).forEach(
        ([id, action]) => {
            const el = document.getElementById(id);

            if (!el) return;

            const prompt = ciGameplayPromptAllowed(
                id,context
            )
                ? ciControllerPromptResolve(profile,action)
                : null;

            if (!prompt) {
                el.removeAttribute('data-ci-controller-prompt');
                el.removeAttribute('data-ci-controller-physical');
                el.removeAttribute('data-ci-controller-profile');
                return;
            }

            el.setAttribute(
                'data-ci-controller-prompt',
                prompt.label
            );

            el.setAttribute(
                'data-ci-controller-physical',
                prompt.physical
            );

            el.setAttribute(
                'data-ci-controller-profile',
                profile
            );
        }
    );

    ciGameplayPromptSignature = signature;
}

function ciGameplayPromptBind() {
    window.addEventListener('blur',ciMenuHintClear);
    window.addEventListener(
        'gamepaddisconnected',ciMenuHintClear
    );
    window.addEventListener('pagehide',ciMenuHintClear);
    document.addEventListener('visibilitychange',()=>{
        if (document.hidden) ciMenuHintClear();
    });

    window.addEventListener('blur',ciContextHintClear);
    window.addEventListener('gamepaddisconnected',ciContextHintClear);
    document.addEventListener('visibilitychange',()=>{
        if (document.hidden) ciContextHintClear();
    });

    window.addEventListener(
        'blur',
        ciGameplayPromptClear
    );

    window.addEventListener(
        'gamepaddisconnected',
        ciGameplayPromptClear
    );

    document.addEventListener(
        'visibilitychange',
        () => {
            if (document.hidden) {
                ciGameplayPromptClear();
            }
        }
    );
}

if (document.readyState === 'loading') {
    document.addEventListener(
        'DOMContentLoaded',
        ciGameplayPromptBind,
        { once: true }
    );
} else {
    ciGameplayPromptBind();
}

/* .152 Contextual Gameplay Guidance */

let ciContextHintElement = null;
let ciContextHintLast = -Infinity;
let ciContextHintSignature = '';

/* .155 Mission-Specific Contextual Assistance */

let ciMissionAssistSignature = '';
let ciMissionAssistAt = 0;
let ciMissionAssistText = '';

function ciMissionAssistReset() {
    ciMissionAssistSignature = '';
    ciMissionAssistAt = 0;
    ciMissionAssistText = '';
}

function ciMissionAssistContent(now) {
    if (!/^0[1-6]-0[1-5]$/.test(campaignMission || '') ||
        campaignFinished) {
        ciMissionAssistReset();
        return null;
    }

    const values = [
        'objResolved',
        'objInterrupted',
        'objIntegrity',
        'ciVantageIntegrityObjective',
        'ciMirageAssessmentObjective',
        'tempestObjectiveExtra'
    ].map(id => {
        const el = document.getElementById(id);
        return el && el.getClientRects().length
            ? el.textContent.trim()
            : '';
    });

    const signature = [
        campaignMission,
        ...values
    ].join('|');

    if (signature !== ciMissionAssistSignature) {
        ciMissionAssistSignature = signature;
        ciMissionAssistAt = now;
        ciMissionAssistText = '';
        return null;
    }

    if (now - ciMissionAssistAt < 35000) {
        return null;
    }

    if (!ciMissionAssistText) {
        const hints = {
            '01-01':'Move within sensor range and collect unknown contacts.',
            '01-02':'Collect stationary contacts before resolving them.',
            '01-03':'Collect contacts near blue friendly sites.',
            '01-04':'Identify hostile collection activity near friendly sites.',
            '01-05':'Protect friendly sites and resolve contacts correctly.',

            '02-01':'Leave sensor coverage and return to observe contacts again.',
            '02-02':'Revisit known contacts around activity areas.',
            '02-03':'Observe affiliated contacts together before resolving them.',
            '02-04':'Develop three supported relationships before removing contacts.',
            '02-05':'Establish the network, resolve contacts and keep OE below 50%.',

            '03-01':'Follow road traffic and revisit known moving contacts.',
            '03-02':'Compare repeated movement along the roads.',
            '03-03':'Observe repeated movement between locations.',
            '03-04':'Gather additional evidence on unusual traffic.',
            '03-05':'Use collected evidence to distinguish legitimate and actionable traffic.',

            '04-01':'Collect infrastructure sites and identify nearby traffic.',
            '04-02':'Observe identified traffic near assessed infrastructure.',
            '04-03':'Re-observe known traffic to gather supporting evidence.',
            '04-04':'Revisit known contacts and investigate unusual activity.',
            '04-05':'Gather supporting evidence and complete the intelligence assessment.',

            '05-01':'Collect unknown vessels before deciding how to resolve them.',
            '05-02':'Revisit vessels to build movement history.',
            '05-03':'Observe vessels together to develop supported relationships.',
            '05-04':'Gather evidence and prioritize eligible high-interest vessels.',
            '05-05':'Develop relationships and maintain required priority coverage.',

            '06-01':'Collect unknown contacts and resolve them correctly.',
            '06-02':'Leave sensor coverage and return to revisit known contacts.',
            '06-03':'Revisit contacts near the same relay site.',
            '06-04':'Collect evidence during the clear window.',
            '06-05':'Collect contacts and develop relay relationships.'
        };

        ciMissionAssistText = hints[campaignMission] || '';
    }

    if (!ciMissionAssistText) return null;

    return [
        'MISSION ASSISTANCE',
        ciMissionAssistText,
        'PAUSE > OPERATIONAL REFERENCE'
    ];
}

/* END .155 Mission-Specific Contextual Assistance */

function ciContextHintClear() {
    if (ciContextHintElement) {
        ciContextHintElement.hidden = true;
    }

    ciContextHintSignature = '';
}

function ciContextHintContent(profile,missionAssist) {
    const label = action =>
        ciControllerPromptResolve(profile,action)?.label || '';

    const pair = (first,second) =>
        label(first) + ' / ' + label(second);

    if (ciControllerVisible('mirageAssessmentOverlay')) {
        return [
            'MIRAGE ASSESSMENT',
            'D-PAD / LS  NAVIGATE  /  RS  SCROLL',
            label('A') + '  SELECT  /  ' +
            label('B') + '  RETURN'
        ];
    }

    if (intelDropActive &&
        ciControllerVisible('intelDrop') &&
        ciControllerIntelIndex >= 0) {
        return [
            'INTELLIGENCE SELECTION',
            pair('L1','R1') + '  CYCLE OPTIONS',
            label('A') + '  CONFIRM  /  ' +
            label('B') + '  CANCEL'
        ];
    }

    if (supplyRepairMode) {
        return [
            'SUPPLY TARGETING',
            'RS  MOVE CURSOR',
            label('A') + '  CONFIRM  /  ' +
            label('B') + '  CANCEL'
        ];
    }

    if (ewoTargetMode) {
        return [
            'EWO TARGETING',
            'RS  MOVE CURSOR',
            label('A') + '  CONFIRM  /  ' +
            label('B') + '  CANCEL'
        ];
    }

    if (passiveDeployMode) {
        return [
            'PASSIVE ISR PLACEMENT',
            'RS  MOVE CURSOR',
            label('A') + '  PLACE NODE  /  ' +
            label('B') + '  CANCEL'
        ];
    }

    if (intelDropActive &&
        ciControllerVisible('intelDrop') &&
        ['intelMitigate','intelExploit','intelSupply']
            .some(ciControllerButtonAvailable)) {
        return [
            'INTELLIGENCE AVAILABLE',
            label('Y') + '  SELECT INTELLIGENCE',
            label('START') + '  PAUSE'
        ];
    }

    if (ciControllerButtonAvailable('tempestPriority')) {
        return [
            'MISSION ACTION AVAILABLE',
            label('RIGHT') + '  PRIORITIZE',
            label('SELECT') + '  MISSION INFO'
        ];
    }

    if (ciControllerButtonAvailable('mirageReopenAssessment')) {
        return [
            'ASSESSMENT AVAILABLE',
            pair('Y','RIGHT') + '  OPEN ASSESSMENT',
            label('SELECT') + '  MISSION INFO'
        ];
    }

    if (missionAssist) return missionAssist;

    return [
        'CONTROLLER GUIDANCE',
        pair('L1','R1') + '  CYCLE TRACKS',
        'RS  CURSOR  /  ' +
        label('L3') + '  FLIGHT MODE'
    ];
}

function ciContextHintRefresh(now) {
    if (now - ciContextHintLast < 250) return;

    ciContextHintLast = now;

    const api = window.CIController;
    const input = api?.state;

    if (!ciDisplayPreferences.contextualHints ||
        !running ||
        window.CP_MENU ||
        window.CP_PAUSED ||
        document.hidden ||
        !document.hasFocus() ||
        campaignMission === 'TUTORIAL') {
        ciMissionAssistReset();
        ciContextHintClear();
        return;
    }

    const host = document.querySelector(
        '#mapWrap .tactical-hud-stack'
    );

    if (!host) {
        ciContextHintClear();
        return;
    }

    const missionAssist = ciMissionAssistContent(now);

    const controllerReady =
        api?.settings?.enabled &&
        input?.connected &&
        input?.profile;

    const content = controllerReady
        ? ciContextHintContent(input.profile,missionAssist)
        : missionAssist;

    if (!content) {
        ciContextHintClear();
        return;
    }
    const signature = JSON.stringify(content);

    if (!ciContextHintElement) {
        const element = document.createElement('div');

        element.id = 'ciContextualGameplayHint';
        element.className = 'ci-contextual-gameplay-hint';
        element.hidden = true;

        for (let i = 0; i < 3; i++) {
            element.appendChild(
                document.createElement(i === 0 ? 'b' : 'span')
            );
        }

        ciContextHintElement = element;
    }

    if (ciContextHintElement.parentElement !== host) {
        host.appendChild(ciContextHintElement);
    }

    if (signature !== ciContextHintSignature) {
        content.forEach((text,index) => {
            ciContextHintElement.children[index].textContent = text;
        });

        ciContextHintSignature = signature;
    }

    ciContextHintElement.hidden = false;
}

/* .152 Factory Menu Guidance */

let ciMenuHintElement = null;
let ciMenuHintSignature = '';
let ciMenuHintLast = -Infinity;

function ciMenuHintClear() {
    if (ciMenuHintElement &&
        !ciMenuHintElement.hidden) {
        ciMenuHintElement.hidden = true;
    }

    ciMenuHintSignature = '';
}

/* .154 Context-Aware Menu Guidance */

function ciMenuHintContent(root,profile) {
    const menu = window.CIControllerMenu;

    const label = action =>
        ciControllerPromptResolve(
            profile,action,true
        )?.label || '';

    const hint = (action,description) =>
        [label(action),description];

    const pair = (first,second,description) =>
        [label(first)+' / '+label(second),description];

    const navigate = ['D-PAD / LS','NAVIGATE'];

    const scroll = result => {
        if (ciControllerMenuScrollTarget(root,menu.selected)) {
            result.push(['RS','SCROLL']);
        }
        return result;
    };

    if (root.id === 'operationalReferenceMenu') {
        return scroll([
            hint('A','BACK TO PAUSE'),
            hint('B','BACK TO PAUSE')
        ]);
    }

    if (root.id === 'ciControllerCaptureDialog') {
        if (ciCaptureSession?.capturing) return [];

        return [
            navigate,
            hint('A','SELECT'),
            hint('B','CANCEL')
        ];
    }

    if (menu.editing) {
        const result = [
            pair('LEFT','RIGHT','ADJUST'),
            hint('A','DONE'),
            hint('B','EXIT EDIT')
        ];

        if (root.id === 'settingsMenu') {
            result.push(pair('L1','R1','SWITCH TAB'));
        }

        return result;
    }

    if (root.id === 'globalMenu') {
        if (ciControllerGlobeCursor.active) {
            return [
                ['LS','ROTATE'],
                ['RS','CURSOR'],
                pair('L2','R2','ZOOM'),
                pair('L1','R1','CYCLE OA'),
                hint('A','SELECT OA'),
                hint('B','EXIT CURSOR')
            ];
        }

        if (ciControllerGlobalMode === 'activity') {
            return [
                ['D-PAD','CYCLE ACTIVITIES'],
                hint('A','SELECT'),
                hint('B','RETURN TO OA'),
                pair('L1','R1','CYCLE OA'),
                ['RS','GLOBE CURSOR']
            ];
        }

        return [
            ['LS','ROTATE'],
            ['RS','CURSOR'],
            pair('L2','R2','ZOOM'),
            ['D-PAD','CYCLE OA'],
            pair('L1','R1','CYCLE OA'),
            hint('A','SELECT ACTIVITIES'),
            hint('X','SYSTEM ACTIVITIES'),
            hint('B','BACK')
        ];
    }

    if (root.id === 'globalPlanning') {
        const result = [
            ['D-PAD','NAVIGATE'],
            ['RS','CURSOR']
        ];

        if (ciControllerPlanningCursor.active) {
            if (!globalPlanningCommitted &&
                globalPlanningDrag < 0 &&
                globalPlanningPoints.length < 4 &&
                globalSelectedOA) {
                result.push(hint('A','PLACE NAI'));
            }

            result.push(hint('B','EXIT CURSOR'));
        } else {
            result.push(hint('A','SELECT'));
            result.push(hint('B','BACK'));
        }

        if (menu.available(
            document.getElementById('planningUndo')
        )) {
            result.push(hint('X','UNDO'));
        }

        if (menu.available(
            document.getElementById('planningRevise')
        )) {
            result.push(hint('Y','REVISE'));
        }

        return result;
    }

    if (root.id === 'settingsMenu') {
        return scroll([
            navigate,
            pair('L1','R1','SWITCH TAB'),
            hint('A','SELECT'),
            hint('B','BACK')
        ]);
    }

    if (root.id === 'controllerConfigMenu') {
        if (ciControllerFunctionMapActive()) {
            return [
                navigate,
                pair('L1','R1','CYCLE CONTROLS'),
                hint('A','MANAGE ASSIGNMENT'),
                hint('B','EXIT FUNCTION MAP')
            ];
        }

        return scroll([
            navigate,
            hint('A',
                menu.selected === ciControllerFunctionMap()
                    ? 'ENGAGE FUNCTION MAP'
                    : 'SELECT'
            ),
            hint('B','BACK')
        ]);
    }

    if (root.id === 'abortConfirmation' ||
        root.id === 'ciControllerConfirmation') {
        return [
            navigate,
            hint('A','SELECT'),
            hint('B','CANCEL')
        ];
    }

    const result = [
        navigate,
        hint('A','SELECT')
    ];

    if (root.id !== 'mainMenu' &&
        root.id !== 'startScreen') {
        result.push(hint('B',
            root.id === 'pauseMenu' ? 'RESUME' : 'BACK'
        ));
    }

    if (root.id === 'pauseMenu') {
        result.push(hint('START','RESUME'));
    }

    return scroll(result);
}

/* End .154 Context-Aware Menu Guidance */

function ciMenuHintRefresh(root,input,now) {
    if (!root ||
        !input?.connected ||
        !input?.profile ||
        !ciDisplayPreferences.contextualHints ||
        !window.CIController?.settings?.enabled ||
        document.hidden ||
        !document.hasFocus() ||
        (root.id === 'ciControllerCaptureDialog' && ciCaptureSession?.capturing)) {
        ciMenuHintClear();
        return;
    }

    if (now-ciMenuHintLast < 200 &&
        ciMenuHintElement &&
        !ciMenuHintElement.hidden &&
        ciMenuHintElement.parentElement === root) {
        return;
    }

    ciMenuHintLast = now;

    const content = ciMenuHintContent(
        root,input.profile
    );

    const signature = JSON.stringify([
        root.id,input.profile,content
    ]);

    if (!ciMenuHintElement) {
        const element = document.createElement('div');

        element.id = 'ciFactoryMenuGuidance';
        element.className = 'ci-factory-menu-guidance';
        element.hidden = true;

        ciMenuHintElement = element;
    }

    if (ciMenuHintElement.parentElement !== root) {
        root.appendChild(ciMenuHintElement);
    }

    if (signature !== ciMenuHintSignature) {
        const fragment = document.createDocumentFragment();

        content.forEach(([key,description]) => {
            if (!key) return;

            const item = document.createElement('span');
            const badge = document.createElement('b');
            const text = document.createElement('span');

            item.className = 'ci-menu-hint-item';
            badge.textContent = key;
            text.textContent = description;

            item.append(badge,text);
            fragment.appendChild(item);
        });

        ciMenuHintElement.replaceChildren(fragment);
        ciMenuHintSignature = signature;
    }

    ciMenuHintElement.hidden = false;
}

/* .152 Performance Telemetry */

let ciFpsElement = null;
let ciFpsMode = '';
let ciFpsSampleAt = null;
let ciFpsSampleFrames = 0;
let ciFpsLastDisplay = '';

function ciFpsClear() {
    if (ciFpsElement) {
        ciFpsElement.hidden = true;
    }

    ciFpsMode = '';
    ciFpsSampleAt = null;
    ciFpsSampleFrames = 0;
    ciFpsLastDisplay = '';
}

function ciFpsEnabled() {
    return ciDisplayPreferences.fpsCounter === true &&
        !document.hidden &&
        document.hasFocus();
}

function ciFpsRender(host,mode,value) {
    if (!host) return;

    if (!ciFpsElement) {
        ciFpsElement = document.createElement('div');
        ciFpsElement.id = 'ciFpsCounter';
        ciFpsElement.className = 'ci-fps-counter';
        ciFpsElement.setAttribute('aria-hidden','true');
        ciFpsElement.hidden = true;
    }

    if (ciFpsElement.parentElement !== host) {
        host.appendChild(ciFpsElement);
    }

    ciFpsElement.dataset.mode = mode;

    const label = Number.isFinite(value) && value > 0
        ? Math.round(value) + ' FPS'
        : '-- FPS';

    if (label !== ciFpsLastDisplay) {
        ciFpsElement.textContent = label;
        ciFpsLastDisplay = label;
    }

    ciFpsElement.hidden = false;
}

function ciFpsMenuTick(root,now) {
    if (!ciFpsEnabled()) {
        if (ciFpsMode) ciFpsClear();
        return;
    }

    if (!window.CP_MENU ||
        window.CP_PAUSED ||
        root?.id !== 'mainMenu' ||
        document.body.classList.contains(
            'studio-boot-pending'
        )) {

        if (ciFpsMode === 'title' ||
            window.CP_MENU ||
            window.CP_PAUSED) {
            ciFpsClear();
        }

        return;
    }

    if (ciFpsMode !== 'title') {
        ciFpsClear();
        ciFpsMode = 'title';
        ciFpsSampleAt = now;
        ciFpsRender(root,'title',null);
        return;
    }

    ciFpsSampleFrames++;

    const elapsed = now - ciFpsSampleAt;

    if (elapsed >= 1000) {
        const fps = ciFpsSampleFrames * 1000 / elapsed;

        ciFpsSampleAt = now;
        ciFpsSampleFrames = 0;

        ciFpsRender(root,'title',fps);
    }
}

function ciFpsGameplayTick(now) {
    if (!ciFpsEnabled() ||
        !running ||
        window.CP_MENU ||
        window.CP_PAUSED) {

        if (ciFpsMode === 'gameplay') ciFpsClear();
        return;
    }

    const supported =
        campaignMission === 'ARCADE' ||
        campaignMission === 'RETRO' ||
        /^0[1-6]-0[1-5]$/.test(
            campaignMission || ''
        );

    if (!supported) {
        if (ciFpsMode === 'gameplay') ciFpsClear();
        return;
    }

    if (ciFpsMode !== 'gameplay') {
        ciFpsClear();
        ciFpsMode = 'gameplay';
        ciFpsSampleAt = now;

        ciFpsRender(
            document.getElementById('mapWrap'),
            'gameplay',
            null
        );

        return;
    }

    if (now - ciFpsSampleAt < 1000) return;

    ciFpsSampleAt = now;

    ciFpsRender(
        document.getElementById('mapWrap'),
        'gameplay',
        C.fps
    );
}

window.addEventListener('blur',ciFpsClear);
window.addEventListener('pagehide',ciFpsClear);

document.addEventListener('visibilitychange',()=>{
    if (document.hidden) ciFpsClear();
});

/* End .152 Performance Telemetry */

function ciControllerConfigRefresh() {
    const api=window.CIController;
    const all=api.getConfiguration();
    const profile=ciControllerConfigProfile();
    const config=all.profiles[profile];

    ciControllerConfigElement(
        'ciControllerActiveProfile'
    ).value=all.profile;

    for(const [id,key] of Object.entries(ciControllerConfigFields)) {
        const value=Math.round(config[key]*100);

        ciControllerConfigElement(id).value=value;
        ciControllerConfigElement(id+'Value').textContent=value+'%';
    }

    for(const [side,key] of [
        ['Left','leftDeadzone'],
        ['Right','rightDeadzone']
    ]) {
        const ring=ciControllerConfigElement(
            'ci'+side+'DeadzoneRing'
        );

        ring.style.width=config[key]*100+'%';
        ring.style.height=config[key]*100+'%';
    }

    const action=ciControllerConfigElement(
        'ciControllerRemapAction'
    ).value;

    ciControllerConfigElement(
        'ciControllerRemapButton'
    ).value=String(config.buttons[action]);

    /* Mapping summary rendered by graphical directory. */

    ciControllerVisualRefresh();
}

function ciControllerConfigDiagnostics(now) {
    ciControllerConfigFrame=null;

    const panel=ciControllerConfigElement('controllerConfigMenu');

    if(!panel || panel.classList.contains('hidden')) {
        ciControllerCaptureCancel();
        return;
    }

    ciControllerCaptureUpdate();

    if(now-ciControllerConfigLast>=80) {
        ciControllerConfigLast=now;

        const d=window.CIController.diagnostics();
        ciControllerVisualLive(d);
        const status=ciControllerConfigElement('ciControllerConnection');

        status.classList.toggle('connected',Boolean(d));

        status.textContent=d
            ? 'CONNECTED // '+d.id+' // '+(d.profile||'UNSUPPORTED')
            : 'NO CONTROLLER DETECTED';

        ciControllerConfigElement('ciControllerAxes').textContent=d
            ? d.axes.map((v,i)=>'AX'+i+': '+Number(v).toFixed(2)).join('  //  ')
            : 'AWAITING CONTROLLER INPUT';

        for(const [side,index] of [['Left',0],['Right',2]]) {
            const dot=ciControllerConfigElement('ci'+side+'StickDot');

            const x=Math.max(-1,Math.min(1,d?.axes[index]||0));
            const y=Math.max(-1,Math.min(1,d?.axes[index+1]||0));

            dot.style.left=(50+x*45)+'%';
            dot.style.top=(50+y*45)+'%';
        }

        const host=ciControllerConfigElement('ciControllerButtons');
        const count=d?.buttons.length||16;

        if(host.children.length!==count) {
            host.replaceChildren();

            for(let i=0;i<count;i++) {
                const el=document.createElement('div');
                el.className='ci-controller-button-indicator';
                el.textContent='B'+i;
                host.appendChild(el);
            }
        }

        Array.from(host.children).forEach((el,i)=>{
            el.classList.toggle(
                'active',
                Boolean(d?.buttons[i]?.pressed ||
                    d?.buttons[i]?.value>=.5)
            );
        });
    }

    ciControllerConfigFrame=requestAnimationFrame(
        ciControllerConfigDiagnostics
    );
}

/* .152 Collapsible Advanced Diagnostics */
function ciControllerDiagnosticsExpanded(expanded) {
    const body=ciControllerConfigElement(
        'ciControllerDiagnosticsBody'
    );

    const toggle=ciControllerConfigElement(
        'ciControllerDiagnosticsToggle'
    );

    const indicator=ciControllerConfigElement(
        'ciControllerDiagnosticsIndicator'
    );

    body.hidden=!expanded;

    toggle.setAttribute(
        'aria-expanded',
        String(Boolean(expanded))
    );

    indicator.textContent=expanded
        ? 'COLLAPSE -'
        : 'EXPAND +';
}

function ciControllerConfigOpen() {
    ciControllerDiagnosticsExpanded(false);
    const api=window.CIController;
    const saved=api.getConfiguration();
    const detected=api.diagnostics()?.profile;

    ciControllerConfigElement(
        'ciControllerEditProfile'
    ).value=saved.profile==='auto'
        ? (detected||'rg556Xbox')
        : saved.profile;

    ciControllerConfigElement(
        'settingsMenu'
    ).classList.add('hidden');

    ciControllerConfigElement(
        'controllerConfigMenu'
    ).classList.remove('hidden');

    api.reset();
    ciControllerConfigRefresh();
    ciControllerConfigNotice('SELECT A PROFILE TO CONFIGURE');

    if(ciControllerConfigFrame===null) {
        ciControllerConfigFrame=requestAnimationFrame(
            ciControllerConfigDiagnostics
        );
    }
}

function ciControllerConfigClose() {
    ciControllerCaptureCancel();
    if(ciControllerConfigFrame!==null) {
        cancelAnimationFrame(ciControllerConfigFrame);
        ciControllerConfigFrame=null;
    }

    ciControllerConfigElement(
        'controllerConfigMenu'
    ).classList.add('hidden');

    ciControllerConfigElement(
        'settingsMenu'
    ).classList.remove('hidden');

    window.CIController.reset();
}

function ciControllerConfigBind() {
    ciControllerConfigElement(
        'ciControllerDiagnosticsToggle'
    ).addEventListener('click',()=>{
        const body=ciControllerConfigElement(
            'ciControllerDiagnosticsBody'
        );

        ciControllerDiagnosticsExpanded(body.hidden);
    });

    const api=window.CIController;

    const actions=ciControllerConfigElement(
        'ciControllerRemapAction'
    );

    const hardware=ciControllerConfigElement(
        'ciControllerRemapButton'
    );

    const labels={
        A:'SELECT / CONFIRM',
        B:'CANCEL / BACK',
        X:'COLLECT',
        Y:'CONTEXT ACTION',
        L1:'PREVIOUS TRACK',
        R1:'NEXT TRACK',
        L2:'CLEAR',
        R2:'INTERCEPT',
        SELECT:'MISSION INFO',
        START:'PAUSE',
        L3:'MANUAL FLIGHT TOGGLE',
        R3:'RECENTER CURSOR',
        UP:'PASSIVE ISR',
        DOWN:'SUPPLY',
        LEFT:'EWO',
        RIGHT:'MISSION ACTION'
    };

    Object.keys(api.profiles.standard).forEach(name=>{
        const option=document.createElement('option');
        option.value=name;
        option.textContent=name+' // '+labels[name];
        actions.appendChild(option);
    });

    for(let i=0;i<16;i++) {
        const option=document.createElement('option');
        option.value=String(i);
        option.textContent='HARDWARE BUTTON B'+i;
        hardware.appendChild(option);
    }

    ciControllerConfigElement(
        'controllerConfigOpen'
    ).addEventListener('click',ciControllerConfigOpen);

    ciControllerConfigElement(
        'controllerConfigBack'
    ).addEventListener('click',ciControllerConfigClose);

    ciControllerConfigElement(
        'ciControllerActiveProfile'
    ).addEventListener('change',e=>{
        const ok=api.setProfile(e.target.value);
        ciControllerConfigNotice(ok
            ? 'ACTIVE PROFILE SAVED'
            : 'PROFILE STORAGE UNAVAILABLE');
        ciControllerConfigRefresh();
    });

    ciControllerConfigElement(
        'ciControllerEditProfile'
    ).addEventListener('change',ciControllerConfigRefresh);

    actions.addEventListener('change',ciControllerConfigRefresh);

    for(const [id,key] of Object.entries(ciControllerConfigFields)) {
        ciControllerConfigElement(id).addEventListener('input',e=>{
            const ok=api.configureProfile(
                ciControllerConfigProfile(),
                {[key]:Number(e.target.value)/100}
            );

            ciControllerConfigRefresh();
            ciControllerConfigNotice(ok
                ? 'CONFIGURATION SAVED'
                : 'CONFIGURATION STORAGE UNAVAILABLE');
        });
    }

    ciControllerConfigElement(
        'ciControllerApplyRemap'
    ).addEventListener('click',()=>{
        const ok=api.remapButton(
            ciControllerConfigProfile(),
            actions.value,
            Number(hardware.value)
        );

        ciControllerConfigRefresh();
        ciControllerConfigNotice(ok
            ? 'ASSIGNMENT SAVED // CONFLICTING BUTTON SWAPPED'
            : 'ASSIGNMENT COULD NOT BE SAVED');
    });

    ciControllerConfigElement(
        'ciControllerRestoreProfile'
    ).addEventListener('click',()=>{
        const ok=api.restoreDefaults(
            ciControllerConfigProfile()
        );

        ciControllerConfigRefresh();
        ciControllerConfigNotice(ok
            ? 'SELECTED PROFILE RESTORED'
            : 'PROFILE STORAGE UNAVAILABLE');
    });

    ciControllerConfigElement(
        'ciControllerRestoreAll'
    ).addEventListener('click',()=>{
        const ok=api.restoreDefaults('all');

        ciControllerConfigRefresh();
        ciControllerConfigNotice(ok
            ? 'ALL CONTROLLER DEFAULTS RESTORED'
            : 'PROFILE STORAGE UNAVAILABLE');
    });
}

ciControllerConfigBind();
/* .152 Deferred Capture Interface Initialization */
if (document.readyState === 'loading') {
    document.addEventListener(
        'DOMContentLoaded',
        ciControllerCaptureBind,
        {once:true}
    );
} else {
    ciControllerCaptureBind();
}

/* End controller configuration interface lifecycle */

let settingsReturn='main';function openSettings(from){settingsReturn=from||'main';ciSettingsSelectTab('general');$('#settingsMenu').classList.remove('hidden');if(settingsReturn==='pause')$('#pauseMenu').classList.add('hidden');else $('#mainMenu').classList.add('hidden');applyAudioSettings();refreshDevAccessUI();refreshPrivacyChoicesEntry();ciNarrativeRefreshSettings()}function closeSettings(){$('#settingsMenu').classList.add('hidden');if(settingsReturn==='pause')$('#pauseMenu').classList.remove('hidden');else $('#mainMenu').classList.remove('hidden')}ciBindRadioSettings();[['musicSlider','music'],['uiSlider','ui'],['sfxSlider','sfx'],['environmentSlider','environment']].forEach(([id,k])=>{const el=$('#'+id);if(el)el.addEventListener('input',e=>setAudioLevel(k,e.target.value))});[['gridOpacitySlider','gridOpacity'],['gridWeightSlider','gridWeight']].forEach(([id,k])=>$('#'+id)?.addEventListener('input',e=>saveVisualSetting(k,e.target.value)));$('#gridColorSelect')?.addEventListener('change',e=>saveVisualSetting('gridColor',e.target.value));$('#isrColorSelect')?.addEventListener('change',e=>saveVisualSetting('isrColor',e.target.value));$('#isrSymbolSelect')?.addEventListener('change',e=>saveVisualSetting('isrSymbol',e.target.value));$('#privacyChoicesBtn')?.addEventListener('click',openPrivacyChoices);$('#settingsBtn').addEventListener('click',()=>openSettings('main'));$('#hangarBtn')?.addEventListener('click',openHangar);$('#hangarBack')?.addEventListener('click',closeHangar);$('#commandProfileBtn')?.addEventListener('click',openCommandProfile);

/* CI158 NARRATIVE ARCHIVE MENU */
function ciNarrativeOpenArchive(){
    const home=document.getElementById('mainMenu');

    if(!home || home.classList.contains('hidden')){
        return false;
    }

    if(running || ciNarrativeDeploymentPending){
        return false;
    }

    if(!ciNarrativeRuntimeAdapter){
        return false;
    }

    return ciNarrativeRuntimeAdapter.openArchive({});
}

document.getElementById('ciNarrativeArchiveBtn')
    ?.addEventListener('click',ciNarrativeOpenArchive);
/* END CI158 NARRATIVE ARCHIVE MENU */

/* CI158 NARRATIVE COMMUNICATIONS SETTINGS */
function ciNarrativeRefreshSettings(){
    const control=document.getElementById('ciNarrativeCommunications');

    if(!control) return false;

    const runtime=ciNarrativeRuntimeAdapter;

    if(!runtime){
        control.disabled=true;
        return false;
    }

    try{
        control.value=runtime.communicationsEnabled()?'ON':'OFF';
        control.disabled=false;
        return true;
    }catch(error){
        control.disabled=true;
        console.error('Narrative settings refresh',error);
        return false;
    }
}

function ciNarrativeChangeCommunications(value){
    const runtime=ciNarrativeRuntimeAdapter;

    if(!runtime || (value!=='ON' && value!=='OFF')){
        ciNarrativeRefreshSettings();
        return false;
    }

    let saved=false;

    try{
        saved=runtime.setCommunications(value==='ON')===true;
    }catch(error){
        console.error('Narrative communications preference',error);
    }

    ciNarrativeRefreshSettings();

    return saved;
}

function ciNarrativeBindSettings(){
    const control=document.getElementById('ciNarrativeCommunications');

    if(!control) return false;

    if(control.dataset.ciNarrativeBound!=='1'){
        control.addEventListener('change',event=>{
            ciNarrativeChangeCommunications(event.target.value);
        });

        control.dataset.ciNarrativeBound='1';
    }

    ciNarrativeRefreshSettings();

    return true;
}

ciNarrativeBindSettings();
/* END CI158 NARRATIVE COMMUNICATIONS SETTINGS */

/* CI158 NARRATIVE STARTUP ACTIVATION */
(function ciNarrativeStartup(){
    ciNarrativeInitialize();
    ciNarrativeRefreshSettings();
})();
/* END CI158 NARRATIVE STARTUP ACTIVATION */


$('#profileRecordTab')?.addEventListener('click',()=>ciSelectCommandProfileView('record'));
$('#profileCommendationTab')?.addEventListener('click',()=>ciSelectCommandProfileView('commendations'));$('#commandProfileBack')?.addEventListener('click',closeCommandProfile);$('#pauseSettingsBtn').addEventListener('click',()=>openSettings('pause'));$('#settingsBack').addEventListener('click',closeSettings);
$('#devAccessUnlock')?.addEventListener('click',unlockDevAccess);
$('#devAccessCode')?.addEventListener('keydown',e=>{if(e.key==='Enter')unlockDevAccess()});
 $('#devCampaignResetButton')?.addEventListener('click',resetSelectedDevCampaign);
$('#devModeOn')?.addEventListener('click',()=>setDevMode(true));
$('#devModeOff')?.addEventListener('click',()=>setDevMode(false));applyAudioSettings();installMenuButtonAudio();
$( '#devProgressionSelect' )?.addEventListener('change',e=>setDevProgressionStage(e.target.value));
document.querySelectorAll('[data-campaign-oa]').forEach(b=>b.addEventListener('click',()=>selectCampaignOA(b.dataset.campaignOa)));document.querySelectorAll('[data-intel-assist]').forEach(b=>b.addEventListener('click',()=>setArcadeIntelAssist(b.dataset.intelAssist)));refreshArcadeIntelAssist();
$('#tutorialBtn').addEventListener('click',tutorialMenu);$('#tutorialBegin').addEventListener('click',tutorialBegin);$('#tutorialBack').addEventListener('click',()=>{$('#tutorialBriefing').classList.add('hidden');$('#mainMenu').classList.remove('hidden')});$('#tutorialNext').addEventListener('click',tutorialSupportNext);$('#campaignBtn').addEventListener('click',cpCampaignMenu);$('#mission0301').addEventListener('click',cpBrief0301);$('#mission0302').addEventListener('click',cpBrief0302);$('#mission0303').addEventListener('click',cpBrief0303);$('#mission0304').addEventListener('click',cpBrief0304);$('#mission0305').addEventListener('click',cpBrief0305);$('#briefBack0301').addEventListener('click',()=>{$('#briefing0301').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#briefBack0302').addEventListener('click',()=>{$('#briefing0302').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#briefBack0303').addEventListener('click',()=>{$('#briefing0303').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#briefBack0304').addEventListener('click',()=>{$('#briefing0304').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#briefBack0305').addEventListener('click',()=>{$('#briefing0305').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#begin0301').addEventListener('click',cpBegin0301);$('#begin0302').addEventListener('click',cpBegin0302);$('#begin0303').addEventListener('click',cpBegin0303);$('#begin0304').addEventListener('click',cpBegin0304);$('#begin0305').addEventListener('click',cpBegin0305);$('#mission0401').addEventListener('click',cpBrief0401);$('#mission0402').addEventListener('click',cpBrief0402);$('#mission0403').addEventListener('click',cpBrief0403);$('#mission0404').addEventListener('click',cpBrief0404);$('#mission0405').addEventListener('click',cpBrief0405);$('#mission0501Dev').addEventListener('click',()=>cpTempestBrief('05-01'));$('#briefBack0401').addEventListener('click',()=>{$('#briefing0401').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#begin0401').addEventListener('click',cpBegin0401);$('#briefBack0402').addEventListener('click',()=>{$('#briefing0402').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#begin0402').addEventListener('click',cpBegin0402);$('#briefBack0403').addEventListener('click',()=>{$('#briefing0403').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#begin0403').addEventListener('click',cpBegin0403);$('#briefBack0404').addEventListener('click',()=>{$('#briefing0404').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#begin0404').addEventListener('click',cpBegin0404);$('#briefBack0405').addEventListener('click',()=>{$('#briefing0405').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#begin0405').addEventListener('click',cpBegin0405);$('#arcadeBtn').addEventListener('click',arcadeMenu);$('#arcadeBegin').addEventListener('click',arcadeBegin);$('#arcadeBack').addEventListener('click',()=>{$('#arcadeBriefing').classList.add('hidden');if(globalActivityContext){document.body.classList.remove('global-context-arcade');globalActivityContext=false;openGlobal();if(globalSelectedOA)selectGlobalOA(globalSelectedOA);}else $('#mainMenu').classList.remove('hidden')});$('#arcadeRedeploy').addEventListener('click',arcadeBegin);$('#arcadeMenuBtn').addEventListener('click',()=>ciInterstitialThen(()=>{arcadeHide();cpShowMenu()}));$('#mission0101').addEventListener('click',cpBrief0101);$('#mission0102').addEventListener('click',cpBrief0102);$('#mission0103').addEventListener('click',cpBrief0103);$('#mission0104').addEventListener('click',cpBrief0104);$('#mission0105').addEventListener('click',cpBrief0105);$('#campaignBack').addEventListener('click',()=>{$('#campaignMenu').classList.add('hidden');if(globalActivityContext){document.body.classList.remove('global-context-campaign');globalActivityContext=false;openGlobal();if(globalSelectedOA)selectGlobalOA(globalSelectedOA);}else $('#mainMenu').classList.remove('hidden')});$('#briefBack').addEventListener('click',()=>{$('#briefing0101').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#briefBack0102').addEventListener('click',()=>{$('#briefing0102').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#briefBack0103').addEventListener('click',()=>{$('#briefing0103').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#briefBack0104').addEventListener('click',()=>{$('#briefing0104').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#briefBack0105').addEventListener('click',()=>{$('#briefing0105').classList.add('hidden');$('#campaignMenu').classList.remove('hidden')});$('#begin0101').addEventListener('click',cpBegin0101);$('#begin0102').addEventListener('click',cpBegin0102);$('#begin0103').addEventListener('click',cpBegin0103);$('#begin0104').addEventListener('click',cpBegin0104);$('#begin0105').addEventListener('click',cpBegin0105);$('#intelMitigate').addEventListener('click',()=>cpIntelDropChoose('MITIGATE'));$('#intelExploit').addEventListener('click',()=>cpIntelDropChoose('EXPLOIT'));$('#intelSupply').addEventListener('click',()=>cpIntelDropChoose('SUPPLY'));$('#resultRetry').addEventListener('click',()=>campaignMission==='04-05'?cpBegin0405():campaignMission==='04-04'?cpBegin0404():campaignMission==='04-03'?cpBegin0403():campaignMission==='04-02'?cpBegin0402():campaignMission==='04-01'?cpBegin0401():/^02-/.test(campaignMission||'')?cpBegin02(campaignMission):(/^05-0[1-5]$/.test(campaignMission||'')?cpBeginTempest(campaignMission):(campaignMission==='01-05'?cpBegin0105():(campaignMission==='01-04'?cpBegin0104():(campaignMission==='01-03'?cpBegin0103():(campaignMission==='01-02'?cpBegin0102():cpBegin0101()))))));$('#resultContinue').addEventListener('click',()=>ciInterstitialThen(cpCampaignMenu));$('#resultReturnCommand').addEventListener('click',()=>ciInterstitialThen(cpCampaignMenu));
$('#pauseBtn').addEventListener('click',()=>cpSetPause(!window.CP_PAUSED));$('#muteBtn').addEventListener('click',ciCycleAudioMode);$('#homeAudioBtn')?.addEventListener('click',ciCycleAudioMode);
$('#pauseReferenceBtn')?.addEventListener('click',ciOperationalReferenceOpen);
$('#operationalReferenceBack')?.addEventListener('click',ciOperationalReferenceClose);
$('#resumeBtn').addEventListener('click',()=>cpSetPause(false));
$('#restartBtn').addEventListener('click',async()=>{
    if(ciEclipseActive()){
        return ciEclipseCommandHoldRestart();
    }if(!await ciControllerConfirm('Restart this mission? Current mission progress will be reset.'))return;ciCommendationAbandonOperation();window.CP_PAUSED=false;$('#pauseMenu').classList.add('hidden');if(campaignMission==='ARCADE')arcadeBegin();else{deploy();last=performance.now()}});$('#pauseUtilitiesBtn')?.addEventListener('click',()=>{$('#pauseMenu').classList.add('hidden');$('#utilityMenu').classList.remove('hidden')});$('#utilityBack')?.addEventListener('click',()=>{$('#utilityMenu').classList.add('hidden');$('#pauseMenu').classList.remove('hidden')});
function ciSetAbortConfirmation(show){
    const menu=$('#pauseMenu');
    const panel=$('#abortConfirmation');
    if(!menu||!panel)return;
    menu.classList.toggle('abort-confirming',show);
    panel.classList.toggle('hidden',!show);
}
$('#abortBtn').addEventListener('click',()=>{
    if(ciEclipseActive()){
        if(ciEclipseCommandHoldActive()){
            ciSetAbortConfirmation(true);
        }
        return;
    }
    if(window.CP_PAUSED)ciSetAbortConfirmation(true);
});
$('#abortCancelBtn').addEventListener('click',()=>{
    ciSetAbortConfirmation(false);
});
$('#abortConfirmBtn').addEventListener('click',()=>{
    if(ciEclipseActive()){
        return ciEclipseCommandHoldAbort();
    }
    ciRadioMissionAbort();
    if(!window.CP_PAUSED)return;
    ciSetAbortConfirmation(false);
    ciCommendationAbandonOperation();campaignMission==='RETRO'?cpRetroExit():(campaignMission==='ARCADE'?cpShowMenu():(campaignMission?cpCampaignMenu():cpShowMenu()));
});
document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!window.CP_MENU&&running){
        e.preventDefault();

        const reference=$('#operationalReferenceMenu');

        if(reference&&!reference.classList.contains('hidden')){
            ciOperationalReferenceClose();
            return;
        }

        cpSetPause(!window.CP_PAUSED);
    }
});

document.querySelectorAll('[data-arcade-oa]').forEach(b=>b.addEventListener('click',()=>setArcadeOA(b.dataset.arcadeOa)));
['0201','0202','0203','0204','0205'].forEach(n=>{let b=$('#mission'+n);if(b)b.addEventListener('click',()=>cpBrief02('02-'+n.slice(-2)))});
$('#briefing02Back')?.addEventListener('click',()=>{$('#briefing02').classList.add('hidden');cpCampaignMenu()});
$('#briefing02Begin')?.addEventListener('click',e=>cpBegin02(e.currentTarget.dataset.mission));

const eventPanel=$('#eventPanel'),devPanel=$('#devPanel');if(eventPanel){eventPanel.open=true;$('#utilityEventHost')?.appendChild(eventPanel)}if(devPanel){devPanel.open=false;$('#utilityDevHost')?.appendChild(devPanel)}applyVisualSettings();applyAudioSettings();refreshDevAccessUI();cpRefreshCampaign();cpRefreshCampaign02();setArcadeOA(arcadeOA);cpShowMenu();window.CI_showStudioReveal=function(){
 const el=$('#studioReveal'),lockup=el?.querySelector('.studio-type-lockup'),copy=el?.querySelector('.studio-type-copy'),primary=$('#studioTypedPrimary'),secondary=$('#studioTypedSecondary'),primaryLine=el?.querySelector('.studio-type-primary'),secondaryLine=el?.querySelector('.studio-type-secondary'),caret=$('#studioDomCaret');if(!el)return;
 const first='INACTIVE',second='STUDIOS';let finished=false,timers=[],typeTimer=null,blinkTimer=null,caretTarget=primaryLine;
 const later=(fn,ms)=>{const t=setTimeout(fn,ms);timers.push(t);return t};
 const stopBlink=()=>{if(blinkTimer){clearInterval(blinkTimer);blinkTimer=null}};
 const setCaret=(on)=>{if(caret)caret.style.opacity=on?'1':'0'};
 const placeCaret=(line=caretTarget)=>{if(!caret||!copy||!line)return;caretTarget=line;requestAnimationFrame(()=>{const cr=copy.getBoundingClientRect(),lr=line.getBoundingClientRect();const textNode=line.querySelector('span');const tr=textNode?.getBoundingClientRect();const fs=parseFloat(getComputedStyle(line).fontSize)||32;const x=(tr&&tr.width>0?tr.right:lr.left+lr.width/2)-cr.left;const y=lr.top-cr.top+lr.height/2;caret.style.left=`${Math.min(cr.width-8,Math.max(8,x+Math.max(3,fs*.09)))}px`;caret.style.top=`${y}px`;caret.style.height=`${Math.max(14,Math.min(92,fs*.94))}px`;});};
 const startBlink=(line,ms=430)=>{stopBlink();placeCaret(line);let on=true;setCaret(true);blinkTimer=setInterval(()=>{on=!on;setCaret(on)},ms)};
 const cleanup=()=>{timers.forEach(clearTimeout);timers=[];if(typeTimer){clearInterval(typeTimer);typeTimer=null}stopBlink()};
 const revealTitle=()=>{document.body.classList.remove('studio-boot-pending');document.body.classList.add('studio-title-reveal')};
 const finish=()=>{if(finished)return;finished=true;if(typeTimer){clearInterval(typeTimer);typeTimer=null}el.classList.remove('hero');later(()=>{stopBlink();setCaret(false);revealTitle();later(()=>{el.classList.add('exit');later(()=>{el.classList.remove('show','exit');el.setAttribute('aria-hidden','true')},1450)},420)},1100)};
 const typeString=(node,line,text,ms,offset,done)=>{let i=0;node.textContent='';placeCaret(line);typeTimer=setInterval(()=>{node.textContent=text.slice(0,++i);studioTypeClack(offset+i,'key');placeCaret(line);if(i>=text.length){clearInterval(typeTimer);typeTimer=null;done?.()}},ms)};
 const typeLogo=()=>{if(!primary||!secondary)return;stopBlink();setCaret(true);primary.textContent='';secondary.textContent='';lockup?.classList.remove('typing-secondary','typing-complete');placeCaret(primaryLine);typeString(primary,primaryLine,first,165,0,()=>{later(()=>{studioTypeClack(first.length+1,'enter');lockup?.classList.add('typing-secondary');placeCaret(secondaryLine);setCaret(true);later(()=>typeString(secondary,secondaryLine,second,155,first.length+1,()=>{lockup?.classList.remove('typing-secondary');lockup?.classList.add('typing-complete');startBlink(secondaryLine,430);later(()=>{if(finished)return;finished=true;stopBlink();setCaret(false);studioFinalGlitch(lockup);sound('intel')},1650)}),120)},300)})};
 el.setAttribute('aria-hidden','false');el.classList.add('show');
 later(()=>{el.classList.add('hero');if(primary)primary.textContent='';if(secondary)secondary.textContent='';lockup?.classList.remove('typing-secondary','typing-complete');startBlink(primaryLine,430);later(()=>studioPreTypeGlitch(el,lockup),1750);later(()=>{stopBlink();setCaret(true);typeLogo()},2850)},2400);
 const skip=()=>{if(finished)return;cleanup();if(primary)primary.textContent=first;if(secondary)secondary.textContent=second;lockup?.classList.remove('typing-secondary');lockup?.classList.add('typing-complete');el.classList.add('hero');placeCaret(secondaryLine);startBlink(secondaryLine,430);later(finish,500)};
 el.addEventListener('pointerdown',skip,{once:true});document.addEventListener('keydown',skip,{once:true});
 const reposition=()=>placeCaret(caretTarget);window.addEventListener('resize',reposition,{passive:true,once:true});
};;;(function bootSequence(){const splash=$('#bootSplash'),bar=$('#bootLoadBar'),pct=$('#bootPct'),minBoot=1800,t0=performance.now();ciPrimeBootAudio();const bootUnlock=()=>{audioUnlock();splash?.classList.add('audio-armed');const hint=$('#bootAudioHint');if(hint)hint.textContent='AUDIO LINK // ACTIVE'};splash?.addEventListener('pointerdown',bootUnlock,{once:true,capture:true});document.addEventListener('keydown',bootUnlock,{once:true,capture:true});const critical=[GLOBAL_EARTH_TEXTURE_SRC,'assets/maps/global-deep-space.webp'];let complete=0,total=critical.length+1;function paint(){const n=Math.min(99,Math.round(complete/total*100));if(bar){bar.style.width=n+'%';bar.style.backgroundColor=n<50?'#ff4b45':n<80?'#e0b23d':'#55d67a'}if(pct){pct.textContent=n+'%';pct.style.color=n<50?'#ff6b65':n<80?'#e0b23d':'#55d67a'}}function preload(src){return new Promise(resolve=>{const img=new Image();let done=false;const finish=()=>{if(done)return;done=true;complete++;paint();resolve()};img.onload=()=>{const d=img.decode?.();if(d&&d.then)d.then(finish).catch(finish);else finish()};img.onerror=finish;img.src=src;if(img.complete&&img.naturalWidth)img.onload()})}async function warm(){paint();await Promise.all(critical.map(preload));try{const gl=initGlobalSurfaceGL();const limit=performance.now()+2200;while(gl&&!gl.ready&&performance.now()<limit)await new Promise(r=>setTimeout(r,32));if(gl){drawGlobalSurfaceGL(8,8,3);try{gl.gl.finish()}catch(e){}}}catch(e){}complete++;paint();const wait=Math.max(0,minBoot-(performance.now()-t0));if(wait)await new Promise(r=>setTimeout(r,wait));if(bar){bar.style.width='100%';bar.style.backgroundColor='#55d67a'}if(pct){pct.textContent='100%';pct.style.color='#55d67a'}requestAnimationFrame(()=>requestAnimationFrame(()=>{splash?.classList.add('done');window.CI_showStudioReveal?.()}))}warm();setTimeout(()=>ciPreloadInterstitial(),5000)})();
ciCommendationInitialize();refreshProgressionBadges();ciGameplayInstallLifecycle()})();


/* CI campaign briefing layout: pinned headings/actions, internally scrolling details */
(function () {
  const selector = '.gameoverlay[id^="briefing"] > .briefingpanel:not(.briefingpanel-tempest):not(.briefingpanel-polaris):not(.ci-operational-popup)';
  function prepare(panel) {
    if (panel.classList.contains('ci-operational-popup') || panel.querySelector(':scope > .ci-briefing-scroll')) return;
    const heading=document.createElement('div'),body=document.createElement('div'),actions=document.createElement('div');
    heading.className='ci-briefing-heading';body.className='ci-briefing-scroll';actions.className='ci-briefing-actions';
    [...panel.children].forEach(child=>{if(child.matches('.menu-kicker,.menu-title'))heading.appendChild(child);else if(child.matches('button'))actions.appendChild(child);else body.appendChild(child)});
    panel.append(heading,body,actions);
  }
  function fit(panel) {
    const overlay=panel.parentElement;if(!overlay||overlay.classList.contains('hidden'))return;prepare(panel);
    const bounds=overlay.getBoundingClientRect(),width=Math.max(1,bounds.width-24),height=Math.max(1,bounds.height-24);
    [['box-sizing','border-box'],['width',Math.min(760,width)+'px'],['max-width',width+'px'],['height','auto'],['max-height',height+'px'],['min-height','0'],['display','flex'],['flex-direction','column'],['overflow','hidden']].forEach(([k,v])=>panel.style.setProperty(k,v,'important'));
    const body=panel.querySelector(':scope > .ci-briefing-scroll');if(body)[['flex','1 1 auto'],['min-height','0'],['overflow-x','hidden'],['overflow-y','auto'],['overscroll-behavior','contain']].forEach(([k,v])=>body.style.setProperty(k,v,'important'));
    const actions=panel.querySelector(':scope > .ci-briefing-actions');if(actions)actions.style.setProperty('flex','0 0 auto','important');
  }
  function fitVisible(){document.querySelectorAll(selector).forEach(fit)}
  const observer=new MutationObserver(ms=>{if(ms.some(m=>m.type==='attributes'&&m.attributeName==='class'&&m.target.matches?.('.gameoverlay[id^="briefing"]')))requestAnimationFrame(fitVisible)});
  function initialize(){document.querySelectorAll('.gameoverlay[id^="briefing"]').forEach(overlay=>{const panel=overlay.querySelector(':scope > .briefingpanel');if(panel&&!panel.classList.contains('briefingpanel-tempest')&&!panel.classList.contains('briefingpanel-polaris'))prepare(panel);observer.observe(overlay,{attributes:true,attributeFilter:['class']})});window.addEventListener('resize',()=>requestAnimationFrame(fitVisible));window.visualViewport?.addEventListener('resize',()=>requestAnimationFrame(fitVisible));fitVisible()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialize);else initialize();
})();
/* CI adaptive gameplay sidebar controller v1 */
(() => {
    function initializeAdaptiveSidebar() {
        const sidebar = document.querySelector('aside');

        if (!sidebar) return;

        let scheduled = false;

        function updateSidebar() {
            scheduled = false;

            if (!sidebar.isConnected) return;

            // Measure the natural layout before deciding whether
            // the compact layout is necessary.
            sidebar.classList.remove('ci-sidebar-compact');

            const available = sidebar.clientHeight;
            const required = sidebar.scrollHeight;

            sidebar.classList.toggle(
                'ci-sidebar-compact',
                required > available + 1
            );
        }

        function scheduleUpdate() {
            if (scheduled) return;

            scheduled = true;
            requestAnimationFrame(updateSidebar);
        }

        // Observe the sidebar's available dimensions.
        const observer = new ResizeObserver(scheduleUpdate);
        observer.observe(sidebar);

        window.addEventListener('resize', scheduleUpdate, {
            passive: true
        });

        window.visualViewport?.addEventListener(
            'resize',
            scheduleUpdate,
            { passive: true }
        );

        scheduleUpdate();
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            initializeAdaptiveSidebar,
            { once: true }
        );
    } else {
        initializeAdaptiveSidebar();
    }
})();
async function resetSelectedDevCampaign(){
 const state=$('#devCampaignResetState');
 const campaign=$('#devCampaignResetSelect')?.value;
 if(!devAccessActive()){
  if(state)state.textContent='DEV ACCESS REQUIRED';
  return;
 }
 if(!/^0[1-6]$/.test(campaign||'')){
  if(state)state.textContent='SELECT A VALID CAMPAIGN';
  return;
 }
 if(running||window.CP_PAUSED){
  if(state)state.textContent='RETURN TO THE COMMAND MENU BEFORE RESETTING';
  return;
 }
 const names={
  '01':'KESTREL','02':'VANTAGE','03':'VERDANT',
  '04':'MIRAGE','05':'TEMPEST','06':'POLARIS'
 };
 const name=names[campaign];
 if(!await window.CIControllerConfirm('Reset saved progress for Campaign '+campaign+' // '+name+' on this device?'))return;
 const prefix='ci-c'+campaign+'-';
 let removed=0;
 for(const store of [localStorage,sessionStorage]){
  for(let i=store.length-1;i>=0;i--){
   const key=store.key(i);
   if(key&&key.startsWith(prefix)){
    store.removeItem(key);
    removed++;
   }
  }
 }
 devProgressionStage='NONE';
 normalizeISRCapability();
 ciDeveloperISRSelection=null;localStorage.setItem(ISR_CAPABILITY_KEY,ciSavedISRCapability());normalizeISRCapability();
 refreshDevProgressionUI();
 cpRefreshCampaign();
 cpRefreshCampaign02();
 cpRefreshVerdant();
 cpRefreshMirage();
 refreshCommandProfile();
 refreshGlobalOAStatus();
 refreshProgressionBadges();
 if(globalSelectedOA&&document.querySelector('#globalMenu:not(.hidden)'))selectGlobalOA(globalSelectedOA);
 if(state)state.textContent=name+' PROGRESS RESET // '+removed+' SAVED KEYS CLEARED';
}

/* .154 Responsive Popup Framework */

(function ciPopupPlatformInit() {
    const mobile =
        /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' &&
            navigator.maxTouchPoints > 1) ||
        window.matchMedia('(pointer: coarse)').matches;

    document.documentElement.dataset.ciPopupPlatform =
        mobile ? 'mobile' : 'desktop';
})();

/* End .154 Responsive Popup Framework */

/* .154 Tabbed Settings */

const ciSettingsTabs = [
    'general',
    'display',
    'audio',
    'controller',
    'developer'
];

let ciSettingsActiveTab = 'general';

function ciSettingsSelectTab(name) {
    if (!ciSettingsTabs.includes(name)) return false;

    const root = document.getElementById('settingsMenu');
    if (!root) return false;

    ciSettingsActiveTab = name;

    root.querySelectorAll('[data-ci-settings-tab]').forEach(button => {
        const active = button.dataset.ciSettingsTab === name;

        button.setAttribute('aria-selected', String(active));
        button.classList.toggle('selected', active);
    });

    root.querySelectorAll('[data-ci-settings-pane]').forEach(pane => {
        const active = pane.dataset.ciSettingsPane === name;

        pane.hidden = !active;
        pane.classList.toggle('hidden', !active);
    });

    const body = root.querySelector('.ci-settings-body');
    if (body) body.scrollTop = 0;

    const menu = window.CIControllerMenu;

    if (menu && menu.root === root &&
        menu.selected && !menu.available(menu.selected)) {

        const pane = root.querySelector(
            '[data-ci-settings-pane="' + name + '"]'
        );

        const controls = pane ? menu.controls(pane) : [];

        const target = controls[0] || root.querySelector(
            '[data-ci-settings-tab="' + name + '"]'
        );

        if (target) menu.focus(target);
    }

    return true;
}

function ciSettingsCycleTab(delta) {
    const index = ciSettingsTabs.indexOf(ciSettingsActiveTab);

    const next = (
        index + delta + ciSettingsTabs.length
    ) % ciSettingsTabs.length;

    return ciSettingsSelectTab(ciSettingsTabs[next]);
}

/* .154 Settings Controller Navigation */

function ciSettingsControllerCycle(delta) {
    const menu = window.CIControllerMenu;
    const root = document.getElementById('settingsMenu');

    if (!menu || !root || menu.root !== root) return false;

    if (menu.editing) {
        menu.stopEditing();
    }

    if (!ciSettingsCycleTab(delta)) return false;

    const pane = root.querySelector(
        '[data-ci-settings-pane="' + ciSettingsActiveTab + '"]'
    );

    const controls = pane ? menu.controls(pane) : [];

    const target = controls[0] || root.querySelector(
        '[data-ci-settings-tab="' + ciSettingsActiveTab + '"]'
    );

    if (target) menu.focus(target);

    return true;
}

/* End .154 Settings Controller Navigation */
(function ciSettingsBindTabs() {
    const root = document.getElementById('settingsMenu');
    if (!root) return;

    root.querySelectorAll('[data-ci-settings-tab]').forEach(button => {
        button.addEventListener('click', () => {
            ciSettingsSelectTab(button.dataset.ciSettingsTab);
        });
    });


    ciSettingsSelectTab('general');
})();

/* End .154 Tabbed Settings */


/* CI157 // Campaign AAR direct touch scrolling */
(() => {
    function bindCampaignAARTouchScroll() {
        const root = document.getElementById('campaignResult');
        const scroller = root?.querySelector('.ci-results-body');

        if (!scroller || scroller.dataset.ci157TouchBound === '1') {
            return;
        }

        scroller.dataset.ci157TouchBound = '1';

        let activeTouch = null;
        let lastY = null;

        const resetGesture = () => {
            activeTouch = null;
            lastY = null;
        };

        const available = () =>
            !root.classList.contains('hidden') &&
            !root.hidden &&
            scroller.clientHeight > 0 &&
            scroller.scrollHeight > scroller.clientHeight;

        scroller.addEventListener('touchstart', e => {
            resetGesture();

            if (!available() || e.touches.length !== 1) {
                return;
            }

            const touch = e.touches[0];

            activeTouch = touch.identifier;
            lastY = touch.clientY;
        }, { passive: true });

        scroller.addEventListener('touchmove', e => {
            if (activeTouch === null ||
                lastY === null ||
                e.touches.length !== 1 ||
                !available()) {
                resetGesture();
                return;
            }

            const touch = e.touches[0];

            if (touch.identifier !== activeTouch) {
                resetGesture();
                return;
            }

            const delta = lastY - touch.clientY;

            if (!Number.isFinite(delta)) {
                resetGesture();
                return;
            }

            if (e.cancelable) {
                e.preventDefault();
            }

            scroller.scrollTop += delta;
            lastY = touch.clientY;

        }, { passive: false });

        scroller.addEventListener(
            'touchend', resetGesture, { passive: true }
        );

        scroller.addEventListener(
            'touchcancel', resetGesture, { passive: true }
        );
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            bindCampaignAARTouchScroll,
            { once: true }
        );
    } else {
        bindCampaignAARTouchScroll();
    }
})();
/* END CI157 Campaign AAR direct touch scrolling */



