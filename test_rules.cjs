'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const els = {};
const fake = id => els[id] ??= {
  value: '', innerHTML: '', textContent: '',
  classList: {toggle(){}, add(){}, remove(){}}, addEventListener(){}
};
const ctx = vm.createContext({
  document: {getElementById: fake, querySelectorAll: () => [], createElement: () => ({}), body: {}},
  console, setTimeout: fn => fn(), navigator: {}
});
vm.runInContext(code, ctx);
const run = expr => vm.runInContext(expr, ctx);
const input = value => {
  fake('logs').value = value;
  run('render()');
};
let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log('PASS:', name);
}
for (const [name, status, count] of [['dns',48,2],['socket',25,3],['space',129,3]]) {
  test(name+' synthetic scenario', () => {
    assert.equal(run(`evaluate(scenarios.${name})[0].code`), status);
    assert.equal(run(`evaluate(scenarios.${name})[0].matches.length`), count);
    run(`choose('${name}'); render()`);
    assert.equal(fake('resultTag').textContent, 'MATCH FOUND');
    assert.ok(fake('result').innerHTML.includes('Recommended verification'));
    assert.ok(run('lastReport').includes('STATUS: '+status));
  });
}
test('unsupported evidence is not diagnosed', () => {
  input('arbitrary line');
  assert.equal(fake('resultTag').textContent, 'REVIEW REQUIRED');
  assert.ok(fake('result').innerHTML.includes('No single cause established'));
});
test('DNS_OK alone does not indicate a socket error', () => {
  input('result: DNS_OK');
  assert.ok(fake('result').innerHTML.includes('No single cause established'));
});
test('single failure signal stays a hypothesis', () => {
  input('status=25\nresult: DNS_OK');
  assert.equal(fake('resultTag').textContent, 'REVIEW REQUIRED');
  assert.ok(run('lastReport').includes('Single failure signal'));
});
test('mixed incident evidence requires separation even with unequal counts', () => {
  input('status=48\nresult: NAME_NOT_RESOLVED\nstatus=25');
  assert.equal(fake('resultTag').textContent, 'REVIEW REQUIRED');
  assert.ok(fake('result').innerHTML.includes('No single cause established'));
});
test('log text is escaped before HTML rendering', () => {
  input('status=48 <img src=x onerror=alert(1)>');
  assert.ok(!fake('result').innerHTML.includes('<img'));
  assert.ok(fake('result').innerHTML.includes('&lt;img'));
});
test('synthetic samples are included and match the public fixtures', () => {
  const samples=JSON.parse(fs.readFileSync(path.join(__dirname,'scenarios.json'),'utf8'));
  for(const sample of samples) {
    assert.equal(run('scenarios.'+sample.id),sample.log);
    input(sample.log);
    assert.equal(run('evaluate($("logs").value)[0].code'),sample.expected_status);
  }
});
console.log(passed+' tests passed.');
