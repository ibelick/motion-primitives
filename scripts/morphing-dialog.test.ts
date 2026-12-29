import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MorphingDialogBasicOne } from '../app/docs/morphing-dialog/morphing-dialog-basic-1';

test('the basic dialog example renders a single native button', () => {
  const html = renderToStaticMarkup(createElement(MorphingDialogBasicOne));
  assert.equal((html.match(/<button\b/g) || []).length, 1);
  assert.match(html, /<button\b[^>]*aria-haspopup="dialog"/);
  assert.match(html, /<span\b[^>]*aria-hidden="true"/);
});

test('the installable basic example matches the source', () => {
  const source = readFileSync(
    path.join(
      __dirname,
      '../app/docs/morphing-dialog/morphing-dialog-basic-1.tsx'
    ),
    'utf8'
  );
  const registry = JSON.parse(
    readFileSync(
      path.join(__dirname, '../public/e/morphing-dialog-basic-1.json'),
      'utf8'
    )
  );
  assert.equal(registry.files[0].content, source);
});
