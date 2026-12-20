import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../src/data/projects.js';
import { skills } from '../src/data/skills.js';
import { site } from '../src/data/site.js';

test('projects have required fields and valid URLs', () => {
  const ids = new Set();
  for (const p of projects) {
    assert.ok(p.id && p.name && p.summary && p.stack.length, `${p.id} incomplete`);
    assert.ok(!ids.has(p.id), `duplicate id ${p.id}`);
    ids.add(p.id);
    assert.match(p.repo, /^https:\/\/github\.com\/ArhamNotSheikh\//);
    if (p.demo) assert.doesNotThrow(() => new URL(p.demo));
  }
});

test('skills are grouped and non-empty', () => {
  assert.ok(skills.length >= 5);
  for (const g of skills) assert.ok(g.category && g.items.length);
});

test('site links are valid when set', () => {
  assert.doesNotThrow(() => new URL(site.github));
  if (site.linkedin) assert.doesNotThrow(() => new URL(site.linkedin));
  if (site.email) assert.match(site.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/);
});
