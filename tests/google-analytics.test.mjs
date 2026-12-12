import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const compile=file=>ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const source=compile('lib/google-analytics.ts'), helpers=compile('lib/insights.ts');
function browser(origin='https://politicalverse.se') {
 const scripts=[],window={},document={referrer:'https://www.reddit.com/r/sweden/?private=secret',title:'PRIVATE CANDIDATE NAME',getElementById:id=>scripts.find(s=>s.id===id),createElement:()=>({}),head:{appendChild:script=>scripts.push(script)}};
 const helper={exports:{},URL};vm.runInNewContext(helpers,helper);
 const context={exports:{},window,document,location:{origin,pathname:'/people/',search:'?person=PRIVATE&party=M'},Date,Reflect,require:()=>helper.exports};vm.runInNewContext(source,context);
 return {api:context.exports,window,scripts};
}
test('Google creates no script or identifiers without consent, a valid stream and production origin',()=>{
 for(const origin of ['https://politicalverse.se','http://127.0.0.1:4317','https://willrydh.github.io']) {
  const b=browser(origin);assert.equal(b.api.startGoogleAnalytics('G-TEST123',()=>false),null);
  assert.equal(b.api.startGoogleAnalytics('invalid',()=>true),null);
  if(origin!=='https://politicalverse.se')assert.equal(b.api.startGoogleAnalytics('G-TEST123',()=>true),null);
  assert.equal(b.scripts.length,0);assert.equal(b.window.dataLayer,undefined);
 }
});
test('manual Google events contain only closed route and event values, never queries, page titles or entered labels',()=>{
 const b=browser(),ga=b.api.startGoogleAnalytics('G-TEST123',()=>true);
 ga.page('/people/?person=PRIVATE&party=M');ga.event('search','PRIVATE SEARCH',0);ga.event('filter_change','PRIVATE FILTER',0);ga.event('source_open','PRIVATE SOURCE',0);
 ga.page('/en/rankings/?county=14');ga.event('pocketpolitics','PRIVATE',0);ga.event('scroll','90',0);
 const commands=JSON.parse(JSON.stringify(b.window.dataLayer.map(command => Array.from(command))));
 assert.equal(b.scripts.length,1);assert.equal(b.scripts[0].referrerPolicy,'no-referrer');
 const config=commands.find(c=>c[0]==='config')[2];assert.equal(config.send_page_view,false);assert.equal(config.allow_google_signals,false);assert.equal(config.allow_ad_personalization_signals,false);
 assert.equal(config.page_location,'https://politicalverse.se/people/');assert.equal(config.page_referrer,'https://reddit.com/');
 const pages=commands.filter(c=>c[0]==='event'&&c[1]==='page_view');assert.equal(pages.length,2);assert.equal(pages[1][2].page_referrer,'https://politicalverse.se/people/');
 assert.ok(commands.some(c=>c[1]==='pocketpolitics_click'));assert.ok(commands.some(c=>c[2]?.percent_scrolled===90));
 assert.ok(!JSON.stringify(commands).includes('PRIVATE'));assert.ok(!JSON.stringify(commands).includes('?'));
 assert.equal(commands[0][2].ad_user_data,'denied');assert.equal(commands[1][2].analytics_storage,'granted');
});
test('withdrawal blocks subsequent and queued events, while reinitialisation never inserts another Google script',()=>{
 const b=browser();let allowed=true;const ga=b.api.startGoogleAnalytics('G-TEST123',()=>allowed);
 ga.page('/rankings/');allowed=false;ga.stop();assert.equal(b.window['ga-disable-G-TEST123'],true);assert.equal(b.window.dataLayer.length,0);
 ga.page('/people/');ga.event('search','',0);assert.equal(b.window.dataLayer.length,0);
 allowed=true;b.api.startGoogleAnalytics('G-TEST123',()=>allowed).page('/maps/');assert.equal(b.scripts.length,1);assert.equal(b.window['ga-disable-G-TEST123'],false);
});
