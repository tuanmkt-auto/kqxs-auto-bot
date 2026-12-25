const fs = require('node:fs');
const vm = require('node:vm');
const { draws, windows } = JSON.parse(fs.readFileSync(0, 'utf8'));
const ctx = {
  RAW_DRAWS_3M: draws,
  document: { getElementById: () => ({ classList: { remove() {} } }) },
  showToast() {}, renderAll() {}
};
vm.runInNewContext(fs.readFileSync('js/scoring.js', 'utf8'), ctx);
const results = {};
for (const region of ['mb', 'mn', 'mt']) {
  ctx.state = { region, windowDays: windows[region] };
  results[region] = ctx.runWalkForwardAutoTune();
  if (!results[region]) throw Error(region);
}
console.log(JSON.stringify(results));
