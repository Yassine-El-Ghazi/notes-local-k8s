import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeNotePayload, validateNotePayload } from '../src/validation.js';

test('validateNotePayload accepts a valid note', () => {
  const result = validateNotePayload({
    title: 'My first note',
    content: 'hello',
    tags: ['blue', 'todo']
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, []);
});

test('validateNotePayload rejects short titles', () => {
  const result = validateNotePayload({
    title: 'Hi',
    content: 'hello'
  });

  assert.equal(result.valid, false);
  assert.match(result.errors[0], /title/);
});

test('normalizeNotePayload trims strings and filters empty tags', () => {
  const note = normalizeNotePayload({
    title: '  Title  ',
    content: '  Content  ',
    tags: ['  red ', '', ' blue']
  });

  assert.deepEqual(note, {
    title: 'Title',
    content: 'Content',
    tags: ['red', 'blue']
  });
});
