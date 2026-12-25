const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
for (const [, code] of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(code);
const ctx = { state: {} };
for (const [, file] of html.matchAll(/src="\.\/(js\/[^"]+)"/g)) {
  const code = fs.readFileSync(__dirname + '/../' + file, 'utf8');
  new vm.Script(code);
  if (file === 'js/scoring.js') vm.runInNewContext(code, ctx);
}
const draws = [['12'], ['77', '13', '77'], ['12']];
const args = [draws, draws.map(x => new Set(x)), ['12', '13', '12']];
const weights = { wf: .3, wg: .25, wc: .25, wr: .2 };
const scores = ctx.score2DSlice(...args, weights);
assert.equal(scores.find(x => x.num === '77').condPct, 33);
const features = [];
ctx.score2DSlice(...args, null, null, null, features);
assert.equal(features.length, 100);
for (const x of scores) {
  const feature = features[Number(x.num)];
  assert.equal(x.score, ctx.weightedScore(weights, ...feature.parts));
}
console.log('Frontend scoring OK');
