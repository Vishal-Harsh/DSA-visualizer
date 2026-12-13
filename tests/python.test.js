'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {compile} = require('../compiler/chapters.js');
const {translate} = require('../compiler/python.js');
const Workshop = require('../src/workshop.js');
const Language = require('../src/language.js');

const problems = compile();
const snippets = translate(problems);
const total = problems.reduce((n,p) => n + p.tests.length, 0);
const label = p => p.vm.owner + ' ' + p.row.title;
const describe = x => JSON.stringify(x);

function same(actual, expected) {
  if (Array.isArray(expected)) {
    return Array.isArray(actual) && expected.length === actual.length &&
      expected.every((x,i) => same(actual[i],x));
  }
  if (typeof expected === 'number' && typeof actual === 'number') {
    return Math.abs(expected - actual) < 1e-6;
  }
  // In particular, true and 1 must remain distinguishable.
  return actual === expected;
}

test('All 451 workshop lessons have Python source and a highlight map', () => {
  assert.equal(problems.length,451);
  assert.equal(snippets.length,problems.length);
  problems.forEach((p,i) => {
    assert.match(snippets[i].source,/^def solve\s*\(/m,label(p));
    assert.ok(Array.isArray(snippets[i].map),label(p));
  });
});

test('Python 3, the visualizer and the expected results agree on ' + total + ' cases', t => {
  Language.set('python');
  const inputs = problems.map((p,i) => ({
    id: p.vm.owner,
    source: snippets[i].source,
    types: p.params.map(([,type]) => type),
    doubly: Boolean(p.doubly),
    output: p.code.match(/static\s+(\S+)\s+solve\s*\(/)[1],
    cases: p.tests.map(([args]) => args)
  }));
  const results = JSON.parse(execFileSync('python', [
    '-I', '-B', path.join(__dirname,'check-python.py')
  ], {
    encoding: 'utf8', input: describe(inputs), timeout: 30000, maxBuffer: 8*1024*1024
  }));
  assert.equal(results.length,problems.length);

  const failures = [], missing = new Set();
  let frames = 0;
  problems.forEach((p,i) => {
    const {source,map} = snippets[i];
    const lines = source.split(/\r?\n/);
    const lab = Workshop.make({...p,python:snippets[i]});
    const method = lab.methods[0];
    assert.equal(results[i].length,p.tests.length,label(p));
    const issues = new Set();
    p.tests.forEach(([args,expected],j) => {
      const values = Object.fromEntries(p.params.map(([key],k) => [key,args[k]]));
      const trace = method.trace(values);
      const animated = trace.at(-1).result;
      const {answer,lines:visited,error} = results[i][j];
      if (error || !same(answer,expected) || !same(answer,animated)) {
        issues.add('case ' + (j+1) + ' ' + describe(args) + ' ' +
          (error || 'expected ' + describe(expected) + ', visualizer ' + describe(animated) +
           ', Python ' + describe(answer)));
      }
      frames += trace.length;
      for (const frame of trace) {
        const {line} = frame;
        const target = Language.frame(lab,method,frame).line;
        const code = lines[target-1]?.trim();
        if (!Number.isInteger(target) || !code || code.startsWith('#')) {
          issues.add('Java line ' + line + ' highlights invalid Python line ' + target);
        } else if (visited && !visited.includes(target)) {
          // CPython can omit "else", implicit returns or a continuation of
          // a multi-line expression. Keep these useful for debugging maps.
          missing.add(p.vm.owner + ' Java ' + line + ' -> Python ' + target + ' ' + code);
        }
      }
    });
    if (issues.size) failures.push(label(p) + ' | ' + [...issues].join(' | '));
  });
  t.diagnostic(frames + ' animation frames checked against Python source locations.');
  assert.equal(missing.size,0,'Highlights that CPython did not visit\n'+[...missing].join('\n'));
  if (failures.length) assert.fail(failures.length + ' lessons failed\n' + failures.join('\n'));
});
