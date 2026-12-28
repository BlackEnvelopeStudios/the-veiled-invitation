// Normalize notices and existing bullet entries into one consistently styled list.
export function updateLines(entry) {
  return [entry.text || '', ...(entry.bullets || [])]
    .flatMap(text => text.split(/\r?\n/))
    .map(line => line.trim().replace(/^(?:[-*•]\s+)+/, '').trim())
    .filter(Boolean);
}

// Preserve indentation for sublists while retaining flat indices for unmarked lines.
export function updateItems(entry) {
  const items = [];
  const stack = [];
  let index = 0;
  for (const raw of [entry.text || '', ...(entry.bullets || [])].flatMap(text => text.split(/\r?\n/))) {
    const text = raw.trim().replace(/^(?:[-*•]\s+)+/, '').trim();
    if (!text) continue;
    const indent = /^\s*[-*•]\s+/.test(raw)
      ? raw.match(/^\s*/)[0].replaceAll('\t', '    ').length : 0;
    while (stack.length && indent <= stack.at(-1).indent) stack.pop();
    const item = { text, index: index++, children: [] };
    (stack.at(-1)?.item.children || items).push(item);
    stack.push({ indent, item });
  }
  return items;
}
