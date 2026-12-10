const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');

const html = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(match => match[1]);
for (const script of scripts) new vm.Script(script);
const core = vm.runInNewContext(scripts[0] + '\n;({cases, owners, snapshot, decide, visibleCases, deadline})');
const {cases, owners, snapshot, decide, visibleCases, deadline} = core;
const [bag,polo] = cases;
const timestamp = '2026-12-10T08:00:00Z';
const note = 'Warehouse check requested.';
const saved = decide(bag,null,'Request evidence',note,timestamp);
test('R1 · starts with six distinct open cases and two overdue', () => {
  assert.equal(new Set(cases.map(c=>c.id)).size,6);
  assert.equal(visibleCases('Awaiting review','',{}).length,6);
  assert.equal(cases.filter(c=>c.due<snapshot).length,2);
});
test('R1 · earliest deadline precedes a higher-value item', () => {
  assert.deepEqual(Array.from(visibleCases('All cases','',{}),c=>c.id), ['RD-1042','RD-1047','RD-1051','RD-1053','RD-1056','RD-1060']);
});
test('R1 · due-now boundary differs from an overdue case', () => {
  assert.equal(deadline({...bag,due:snapshot}),'Due now');
  assert.equal(deadline(bag),'3h overdue');
});
test('R2 · search works across every supported field', () => {
  for(const q of [' RD-1042 ','weekEnder','CONDITION']) assert.equal(visibleCases('All cases',q,{})[0].id,bag.id);
  assert.equal(visibleCases('All cases','unmatched',{}).length,0);
});
test('R2/R5 · decided case leaves the open view and remains searchable', () => {
  const map = {[bag.id]:saved};
  assert.equal(visibleCases('Awaiting review','1042',map).length,0);
  assert.equal(visibleCases('Awaiting review','',map).length,5);
  assert.equal(visibleCases('Decided','1042',map).length,1);
});
for(const receipt of ['Received','In transit']){
  for(const inspection of ['Passed','Pending','Failed']){
    test('R3 · refund gate for '+receipt+' / '+inspection, () => {
      const route = () => decide({...bag,receipt,inspection},null,'Recommend refund',note,timestamp);
      if(receipt==='Received' && inspection==='Passed') assert.equal(route().action,'Recommend refund');
      else assert.throws(route,/required/);
    });
  }
}
test('R4 · three actions map to their specified destinations', () => {
  for(const [action,owner] of [['Request evidence','Warehouse operations'],['Escalate','Operations lead'],['Recommend refund','Finance review']]){
    assert.equal(owners[decide(polo,null,action,note,timestamp).action],owner);
  }
});
test('R4 · validates trimmed reason at both boundaries', () => {
  for(const n of [9,241]) assert.throws(()=>decide(bag,null,'Escalate',' '.repeat(4)+'x'.repeat(n),timestamp),/10 to 240/);
  for(const n of [10,240]) assert.equal(decide(bag,null,'Escalate',' '+'x'.repeat(n),timestamp).reason.length,n);
});
test('R4 · rejects unknown actions and preserves the decision time', () => {
  assert.throws(()=>decide(bag,null,'Refund now',note,timestamp),/routing decision/);
  assert.equal(saved.time,timestamp);
});
test('R5 · rejects a second routing decision', () => {
  assert.throws(()=>decide(bag,saved,'Escalate',note,timestamp),/already/);
});

function storedCase(raw,options={}){
  const warning={textContent:''};
  const localStorage={getItem(){if(options.blocked)throw Error('Access denied');return raw}};
  const sandbox={URLSearchParams,location:{search:''},document:{getElementById(){return warning}},localStorage};
  const prefix=scripts[1].split('let selected=')[0];
  const api=vm.runInNewContext(scripts[0]+'\n'+prefix+'\n;({read,memory,cases})',sandbox);
  if(options.saved)api.memory[bag.id]=saved;
  return {record:api.read(api.cases[0]),warning:warning.textContent};
}
test('R5 · accepted record round-trips through serialized storage',()=>{
  const {record}=storedCase(JSON.stringify(saved));
  assert.equal(record.action,saved.action);
  assert.equal(record.reason,saved.reason);
  assert.equal(record.time,saved.time);
});
test('R5 · incompatible saved action is excluded from counts',()=>{
  const {record,warning}=storedCase(JSON.stringify({...saved,action:'Recommend refund'}));
  assert.equal(record,undefined);
  assert.match(warning,/could not be read/);
});
test('R5 · malformed storage produces an actionable warning',()=>{
  const {record,warning}=storedCase('{');
  assert.equal(record,undefined);
  assert.match(warning,/Reset the demo/);
});
test('R6 · blocked storage and session fallback are supported',()=>{
  assert.match(storedCase(null,{blocked:true}).warning,/session only/);
  assert.equal(storedCase(null,{blocked:true,saved:true}).record,saved);
});

test('Blank routing decision cannot be committed',()=>{
  assert.throws(()=>decide(bag,null,'',note,timestamp),/Select a routing/);
});
test('Receipt retains historical owner and evidence across reloads',()=>{
  const record={...saved,owner:'Warehouse shift lead',evidence:'Original intake evidence.'};
  const restored=storedCase(JSON.stringify(record)).record;
  assert.equal(restored.owner,record.owner);
  assert.equal(restored.evidence,record.evidence);
  assert.equal(restored.policy,record.policy);
});
test('Prior release decisions remain readable without invented snapshots',()=>{
  const legacy={action:saved.action,reason:saved.reason,time:saved.time};
  const restored=storedCase(JSON.stringify(legacy)).record;
  assert.equal(restored.owner,'Warehouse operations');
  assert.equal(restored.evidence,undefined);
});
