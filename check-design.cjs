// Run from the repository root with node check-design.cjs
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8'),gb=html.includes('id="gb-fields"');
const scripts=Array.from(html.matchAll(/<script[^>]*>([^]*?)<\/script>/g),m=>m[1]);
scripts.forEach(code=>new Function(code));
assert(!/transition:\s*all\b/.test(html));
assert.equal((html.match(/data-mode="[0-5]"/g)||[]).length,6);
if(!gb)assert.equal((html.match(/<button type="button" aria-pressed="\$\{listenScope/g)||[]).length,4);
const code=scripts.find(s=>s.includes("key='studyPage65'"));
function element(){return {dataset:{},focus(){},addEventListener(k,f){this[k]=f},getAttribute(k){return this[k]},setAttribute(k,v){this[k]=v}}}
const els={},get=k=>els[k]??=element(),buttons=Array.from({length:6},element),root=element(),store=new Map();
root.dataset={theme:'light',palette:'terra'};
const fields=gb?['home','columns','icon','card','radius','space','motion','bg','color','guide'].map(key=>({dataset:{key},value:0})):
 Array.from(html.split('id="studio64"')[1].split('</section>')[0].matchAll(/<select name="(.*?)">([^]*?)<\/select>/g),m=>{
 const options=Array.from(m[2].matchAll(/value="(.*?)"/g),v=>({value:v[1]}));return {name:m[1],options,value:options[0].value,dispatchEvent(){root.dataset.palette=this.value}}});
assert.equal(fields.length,10);
get('looks65').parentElement=element();get('set65').querySelectorAll=()=>buttons;
get(gb?'gb-fields':'studio64').querySelectorAll=()=>fields;
get('answer65').hidden=true;
const state=[],ctx={activeProfile:true,document:{getElementById:get,documentElement:root,querySelector:()=>null},window:{...element(),scrollTo(){}},
history:{state:null,replaceState(v){this.state=v;state[0]=v},pushState(v){this.state=v;state.push(v)}},
localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},
MutationObserver:class{observe(){}},Event:class{},setTheme(t){root.dataset.theme=t},
gbStudio:{preset(data){for(let f of fields)f.value=data[f.dataset.key]??f.value}},
curTab:'progress',currentScreen:'tekrar',switchTab(t){ctx.curTab=t},showScreen(t){ctx.currentScreen=t}};
vm.runInNewContext(code,ctx);
const original=fields.map(f=>f.value);
for(let i=0;i<6;i++){buttons[i].click();assert.equal(buttons[i]['aria-pressed'],'true');assert.equal(root.dataset.theme,i===4?'dark':'light')}
get('reveal65').click();assert(!get('answer65').hidden);
get('undo65').click();assert.deepEqual(fields.map(f=>f.value),original);
const go=gb?ctx.switchTab:ctx.showScreen,read=()=>gb?ctx.curTab:ctx.currentScreen,page=gb?'study':'cards';
go(page);go('settings');ctx.window.popstate({state:state[1]});assert.equal(read(),page);
ctx.window.popstate({state:state[2]});assert.equal(read(),'settings');assert.equal(state.length,3);
console.log('PASS syntax, design rules, six profiles, night, preview, restore, back/forward (simulated DOM)');
