import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

// Exercise the same script and default inputs that the standalone page ships.
function page() {
  const fields = { form: {}, result: {} };
  for (const [tag, id] of html.matchAll(/<input [^>]*id="(\w+)"[^>]*>/g)) {
    fields[id] = {
      value: tag.match(/value="(\d+)"/)?.[1],
      checked: /\bchecked\b/.test(tag),
    };
  }
  const context = { document: { getElementById: id => fields[id] } };
  runInNewContext(script, context);
  return { ...fields, count: context.count };
}

test('1,050 pairs packed separately have two 50-piece partial cartons', () => {
  const { result } = page();
  assert.match(result.innerHTML, /id="total">22</);
  assert.equal(result.innerHTML.match(/尾箱 50 只/g).length, 2);
});

test('allowing mixed cartons reduces the total to 21', () => {
  const { separate, result } = page();
  separate.checked = false;
  separate.onchange();
  assert.match(result.innerHTML, /id="total">21</);
  assert.match(result.innerHTML, /请确认客户是否允许混装/);
});

test('1,000 pairs leave no partial cartons', () => {
  const { pairs, result, form } = page();
  pairs.value = '1000';
  let prevented = false;
  form.onsubmit({ preventDefault() { prevented = true; } });
  assert.ok(prevented);
  assert.match(result.innerHTML, /id="total">20</);
  assert.doesNotMatch(result.innerHTML, /尾箱/);
});

test('handles a single pair, odd capacity and the largest valid input', () => {
  const { count } = page();
  assert.equal(count(1, 100, true), 2);
  assert.equal(count(1, 100, false), 1);
  assert.equal(count(4, 3, true), 4);
  assert.equal(count(4, 3, false), 3);
  assert.equal(count(999999999, 1, true), 1999999998);
});

test('invalid counts and zero capacity prompt for positive integers', () => {
  for (const value of ['', '0', '-1', '1.5', '1000000000', 'abc']) {
    for (const field of ['limit', 'pairs']) {
      const app = page();
      app[field].value = value;
      app[field].oninput();
      assert.match(app.result.textContent, /请在两栏分别填写/);
    }
  }
});
