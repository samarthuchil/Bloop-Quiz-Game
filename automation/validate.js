// Validates the ROUNDS board in ../index.html. Usage:
//   node automation/validate.js            check only (exit 1 on any failure)
//   node automation/validate.js --record   check, then record today's answers in history
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const htmlPath = path.join(root, 'index.html');
const historyPath = path.join(__dirname, 'history.json');
const HISTORY_DAYS = 14;
const EXPECTED_TOPICS = {
  'Indian History': 2, 'Bollywood Trivia': 2, 'Guess the Brand': 2, 'Guess the Movie': 2,
  'Indian Sports': 2, 'Hindi Music': 2, 'Indian Culture & Food': 2, 'Who is X': 2,
  'Indian Mythology': 2, 'Women of India': 2, 'Indian Geography & Monuments': 2,
  'Indian Science & Space': 2, 'Origins of English Words': 1
};

const STOPWORDS = new Set(['with', 'from', 'that', 'this', 'into', 'over', 'their', 'there']);
const errors = [];
const fail = (m) => errors.push(m);

const html = fs.readFileSync(htmlPath, 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*)<\/script>/);
if (!scriptMatch) { console.error('FAIL: no <script> block'); process.exit(1); }
try { new vm.Script(scriptMatch[1]); } catch (e) { console.error('FAIL: JS syntax error: ' + e.message); process.exit(1); }

const roundsMatch = html.match(/var ROUNDS = \[[\s\S]*?\n  \];/);
if (!roundsMatch) { console.error('FAIL: ROUNDS block not found'); process.exit(1); }
const ctx = {};
vm.runInNewContext(roundsMatch[0] + '\nthis.ROUNDS = ROUNDS;', ctx);
const ROUNDS = ctx.ROUNDS;

if (ROUNDS.length !== 5) fail('expected 5 rounds, got ' + ROUNDS.length);

const counts = {};
const answers = [];
ROUNDS.forEach((R, ri) => {
  const tag = 'Round ' + (ri + 1);
  if (R.topics.length !== 5) fail(tag + ': expected 5 topics');
  if (new Set(R.topics).size !== R.topics.length) fail(tag + ': repeated topic');
  if (R.questions.length !== R.topics.length) fail(tag + ': columns != topics');
  R.topics.forEach((t) => { counts[t] = (counts[t] || 0) + 1; });
  R.questions.forEach((col, ci) => {
    if (col.length !== 5) fail(tag + ' col ' + (ci + 1) + ': expected 5 rows');
    col.forEach((it, qi) => {
      const where = tag + ' [' + R.topics[ci] + ' ' + (qi + 1) * 10 + ']';
      if (!it.q || !it.a || !it.e) fail(where + ': missing q, a or e');
      if (it.img) fail(where + ': images are not used');
      if (/[—]/.test(it.q + it.a + it.e)) fail(where + ': contains an em dash');
      if (/^\s*\.{3}\s*$/.test(it.e)) fail(where + ': placeholder explanation');
      answers.push(it.a);
      const main = it.a.split('(')[0];
      main.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length >= 4 && !STOPWORDS.has(w.toLowerCase())).forEach((w) => {
        if (new RegExp('\\b' + w + '\\b', 'i').test(it.q)) fail(where + ': answer word "' + w + '" appears in the question');
      });
    });
  });
});

Object.keys(EXPECTED_TOPICS).forEach((t) => {
  if ((counts[t] || 0) !== EXPECTED_TOPICS[t]) fail('topic "' + t + '" appears ' + (counts[t] || 0) + 'x, expected ' + EXPECTED_TOPICS[t] + 'x');
});
Object.keys(counts).forEach((t) => { if (!(t in EXPECTED_TOPICS)) fail('unexpected topic "' + t + '"'); });
const seen = {};
answers.forEach((a) => { const k = a.toLowerCase().trim(); seen[k] = (seen[k] || 0) + 1; });
Object.keys(seen).forEach((k) => { if (seen[k] > 1) fail('duplicate answer: ' + k); });

const today = new Date().toISOString().slice(0, 10);
let history = {};
if (fs.existsSync(historyPath)) history = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
const recent = new Set();
Object.keys(history).filter((d) => d !== today).forEach((d) => history[d].forEach((a) => recent.add(a.toLowerCase().trim())));
answers.forEach((a) => { if (recent.has(a.toLowerCase().trim())) fail('answer used in the last ' + HISTORY_DAYS + ' days: ' + a); });

if (errors.length) {
  console.error('FAIL (' + errors.length + ' problems):');
  errors.forEach((e) => console.error(' - ' + e));
  process.exit(1);
}

console.log('OK: ' + answers.length + ' questions, no duplicates, no leaks, schedule correct.');

if (process.argv.includes('--record')) {
  history[today] = answers;
  const days = Object.keys(history).sort().slice(-HISTORY_DAYS);
  const trimmed = {};
  days.forEach((d) => { trimmed[d] = history[d]; });
  fs.writeFileSync(historyPath, JSON.stringify(trimmed, null, 1) + '\n');
  console.log('Recorded today (' + today + ') in history.json (' + days.length + ' days kept).');
}
