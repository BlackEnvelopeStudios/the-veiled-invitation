import { test } from 'node:test';
import assert from 'node:assert/strict';
import { updateLines, updateItems } from '../update-lines.mjs';

test('formats multiline updates and existing bullet entries without duplicate markers', () => {
  assert.deepEqual(updateLines({ text: 'First notice\r\n\n- Second notice\n• Third notice', bullets: ['* Existing bullet', '- - Already marked', 'Life-Tithe Emporium'] }),
    ['First notice', 'Second notice', 'Third notice', 'Existing bullet', 'Already marked', 'Life-Tithe Emporium']);
});

test('nests indented Blood Magic pages under their update and returns to main notices', () => {
  const items = updateItems({ text: '- First update\n- Blood Magic pages:\n     - Abdomen Crush\n     - Anemia\n- Next update' });
  assert.deepEqual(items.map(item => item.text), ['First update', 'Blood Magic pages:', 'Next update']);
  assert.deepEqual(items[1].children.map(item => item.text), ['Abdomen Crush', 'Anemia']);
  assert.equal(items[2].index, 4);
});

test('supports tabs, deeper lists and existing flat bullet notices', () => {
  const items = updateItems({ text: '- Parent\n\t• Child\n\t\t* Grandchild\n\t- Sibling', bullets: ['Older notice'] });
  assert.equal(items[0].children[0].children[0].text, 'Grandchild');
  assert.equal(items[0].children[1].text, 'Sibling');
  assert.equal(items[1].text, 'Older notice');
});
