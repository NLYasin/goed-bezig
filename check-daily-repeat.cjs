const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(process.argv[2]||'index.html','utf8');
const extract = name => {const i=html.indexOf('function '+name+'(');assert(i>=0);return html.slice(i,html.indexOf('\n}',i)+2);};
const names=['hasReviewedToday','smartKeys','smartRemaining','smartHeardRepeats','smartConfirmHeardRepeats','getUnmarkedHeardKeys','getUnmarkedListenKeys','refreshAfterRepeat'];
const run = new Function('assert','console',names.map(extract).join('\n') + `
let activeProfile='test',curTab='progress',smartListenLog={},learned=new Set(['a','b','c','d','e']),repData={a:{steps:[]},b:{steps:[]},c:{steps:[]},d:{steps:[]},e:{steps:[]}},listenHeard=['a','a','c','x'],listenQueue=['a','b','c','x'];
let saves=0,renders=0,confirmed=false;
const plan={kind:'repeat',due:['a','b','c','d','e','x']};
const dateKey=(d=new Date())=>d.toDateString(),getSmartPlan=()=>plan,phraseAvailable=k=>k!=='x',getRep=k=>({status:k==='c'?'up':k==='d'?'cm':'td'});
const initRep=()=>{},save=()=>saves++,keepScroll=fn=>fn(),renderRepeat=()=>{},refreshStudyIfVisible=()=>{},renderSmartPlan=()=>renders++;
const window={confirm:()=>confirmed};
smartListenLog[dateKey()]=['a','a','c','d','x'];
repData.e.steps.push(new Date().toISOString());
assert.deepEqual(smartHeardRepeats(plan),['a']);
assert.deepEqual(getUnmarkedListenKeys(),['a','c']);
smartConfirmHeardRepeats();assert.equal(saves,0);
confirmed=true;smartConfirmHeardRepeats();assert.equal(saves,1);assert.equal(renders,1);assert.equal(repData.a.steps.length,1);assert.equal(repData.b.steps.length,0);
smartConfirmHeardRepeats();assert.equal(saves,1);assert.equal(repData.a.steps.length,1);
assert.deepEqual(smartHeardRepeats(plan),[]);
assert.deepEqual(smartRemaining('repeat',plan),['b','c','d']);
console.log('PASS actual heard, no skipped items, due-only confirmation, cancel, no double count, immediate plan refresh');
`);
run(assert,console);
const checkHome = new Function('assert', 'return (async()=>{\n'+['ic','smartActual65','smartProgress65','smartKeys','smartRemaining','smartHeardRepeats','smartConfirmHeardRepeats','hasReviewedToday','refreshAfterRepeat','renderSmartPlan','noteListenHeard','smartRecordListen'].map(extract).join('\n') + '\nasync '+extract('runListenLoop') + `
 const activeProfile='test',phraseReady=true,curTab='progress',plan={kind:'repeat',due:['ok','skip','error'],listen:['ok'],transforms:[]};
 const noop=()=>{},dateKey=(d=new Date())=>d.toISOString().slice(0,10),today=()=>new Date(),addDays=(d,n)=>new Date(d.getTime()+n*86400000);
 const learned=new Set(plan.due),repData=Object.fromEntries(plan.due.map(k=>[k,{steps:[]}]));
 const smartListenLog={},prodLog={},tfData={},getSmartPlan=()=>plan,getRep=()=>({status:'td'}),phraseAvailable=()=>true,prodEligible=()=>true,tfVariant=()=>true,tfParse=id=>({key:id.split('_')[0]});
 const card={},document={getElementById:()=>card,hidden:false},window={confirm:()=>true},escHtml=x=>x;
 let next;
 const gbStudio={refresh:(...args)=>{next=args}};
 const initRep=noop,save=noop,keepScroll=fn=>fn(),renderRepeat=noop,refreshStudyIfVisible=noop;
 const listenQueue=plan.due,listenHeard=[],listenSettings={repeat:1,pauseMs:0},listenCustomQueue=true,listenPaused=false;
 const SMAP=Object.fromEntries(plan.due.map(nl=>[nl,{nl}]));
 const updateListenPlayerUI=noop,updateMediaSession=noop,setWaveActive=noop,prepareNextListenAudio=noop,updateHeardBtn=noop,saveSmartLocal=noop,scheduleCloudSync=noop,showListenFinish=noop,hardStopListenAudio=noop,EDGE_TTS_VOICE='test';
 let listenRunToken=1,listenIndex=0;
 async function speakQueued(key){
   if(key==='skip'){listenRunToken++;return false}
   if(key==='error')throw Error('audio unavailable');
   return true;
 }
 await runListenLoop(1);
 listenIndex=2;
 await runListenLoop(2);
 assert.deepEqual(listenHeard,['ok']);
 renderSmartPlan();
 assert.match(card.innerHTML,/gbGoTransform/);
 assert.match(card.innerHTML,/openListenConfig/);
 assert.match(card.innerHTML,/smartConfirmHeardRepeats/);
 assert.deepEqual(next,['repeat',false,'Hafıza tekrarı',3]);
 smartConfirmHeardRepeats();
 assert.equal(next[3],2);
 assert.doesNotMatch(card.innerHTML,/smartConfirmHeardRepeats/);
 assert.deepEqual(plan.due.map(k=>repData[k].steps.length),[1,0,0]);
 plan.due=['ok'];renderSmartPlan();assert.equal(next[1],true);
 plan.due=[];plan.listen=[];renderSmartPlan();
 assert.match(card.innerHTML,/gbGoTransform/);
 assert.match(card.innerHTML,/data-task="listen"/);
 assert.equal(next[1],false);
 // Work from outside the frozen plan counts towards the same goal.
 plan.listen=['planned1','planned2','planned3','ok'];
 plan.transforms=['planned_0','planned_1'];
 plan.speak=['planned1','planned2'];
 const day=dateKey();
 smartListenLog[day]=Array.from({length:40},(_,i)=>'heard'+i);
 smartListenLog[day].push('heard0');
 tfData.other_0={t:Date.now()};tfData.other_1={t:Date.now()};
 prodLog[day]={k:['free1','free2','free1']};
 assert.equal(smartActual65('listen'),40);
 assert.equal(smartActual65('tf'),2);
 assert.equal(smartActual65('speak'),2);
 assert.equal(smartProgress65('listen',plan).left,0);
 assert.equal(smartProgress65('speak',plan).left,0);
 assert.equal(smartProgress65('tf',plan).left,0);
 renderSmartPlan();assert.match(card.innerHTML,/Bugün 40 farklı kalıp/);assert.match(card.innerHTML,/Bugün 2 farklı alıştırma/);
 console.log('PASS home shortcuts, replay, skip, audio failure, confirmation, counter and empty plan');
})();
`);
checkHome(assert).catch(error=>{console.error(error);process.exitCode=1});

// Navigation regression: exercise and tab history, including a two-level listening flow.
const navStart=html.indexOf('(()=>{\n const tabs=');assert(navStart>=0);
const nav=html.slice(navStart,html.indexOf('</script>',navStart));
new Function('assert',"const map=new Map(),id=k=>{if(!map.has(k)){let c=new Set();map.set(k,{classList:{contains:x=>c.has(x),add:x=>c.add(x),remove:x=>c.delete(x)}})}return map.get(k)};\nlet activeProfile='A',curTab='progress',focusMode='home',focusKey=null,quickMode=false,todayDialog={open:false};\nconst document={getElementById:id,querySelector:()=>null};\nconst noop=()=>{},stopCurrentAudio=noop,renderProgress=()=>renderPhraseScreen();\nlet listener;const window={scrollY:0,scrollTo(opts){this.scrollY=opts.top},addEventListener(_,fn){listener=fn}};\nlet cursor=0,items=[{}];const history={get state(){return items[cursor]},replaceState(s){items[cursor]=s},pushState(s){items.splice(++cursor);items[cursor]=s},back(){if(cursor>0)listener({state:items[--cursor]})}};const setTimeout=noop;\nfunction switchTab(t){curTab=t;window.scrollY=0}\nconst open=k=>()=>id(k).classList.add('show'),close=k=>()=>id(k).classList.remove('show');\nlet openListenConfig=open('listen-config-overlay'),startListenMode=()=>{close('listen-config-overlay')();open('listen-player-overlay')()},closeListenConfig=close('listen-config-overlay'),finishListenMode=close('listen-player-overlay'),stopListenMode=()=>finishListenMode();\nlet startSpeak=open('sp-overlay'),closeSpeak=close('sp-overlay'),startTf=open('tf-overlay'),closeTf=close('tf-overlay'),openSaved=open('sv-overlay'),closeSaved=close('sv-overlay'),openToday=()=>todayDialog.open=true,closeToday=()=>todayDialog.open=false;\nlet renderPhraseScreen=noop,openPhrase=()=>{focusMode='work';switchTab('progress');renderPhraseScreen()},enterQuickMode=()=>{quickMode=true;switchTab('repeat')},exitQuickMode=()=>quickMode=false;\nlet showProfilePicker=()=>id('profile-picker').classList.remove('hide'),selectProfile=name=>{activeProfile=name;id('profile-picker').classList.add('hide');switchTab('progress')};\nid('profile-picker').classList.add('hide');\n"+nav+"\nfor(const [openView,overlay] of [[startSpeak,'sp-overlay'],[startTf,'tf-overlay'],[openSaved,'sv-overlay']]){openView();assert(id(overlay).classList.contains('show'));history.back();assert(!id(overlay).classList.contains('show'));assert.equal(curTab,'progress')}\nopenToday();history.back();assert(!todayDialog.open);\nopenListenConfig();startListenMode();history.back();assert(!id('listen-player-overlay').classList.contains('show'));assert(id('listen-config-overlay').classList.contains('show'));history.back();assert(!id('listen-config-overlay').classList.contains('show'));\nopenListenConfig();startListenMode();stopListenMode();assert(id('listen-config-overlay').classList.contains('show'));closeListenConfig();assert(!id('listen-config-overlay').classList.contains('show'));\nswitchTab('study');window.scrollY=400;openPhrase();assert.equal(curTab,'progress');history.back();assert.equal(curTab,'study');assert.equal(focusMode,'home');assert.equal(window.scrollY,400);\nenterQuickMode();history.back();assert.equal(curTab,'study');assert(!quickMode);\nshowProfilePicker();history.back();assert(id('profile-picker').classList.contains('hide'));\nhistory.back();assert.equal(curTab,'progress');\nconsole.log('PASS native back: tab, phrase, quick practice, speak, transform, saved, today, listen options/player, profile and explicit close')\n")(assert);
