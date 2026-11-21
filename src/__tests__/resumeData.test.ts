import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { DATA } from '../data';

test('resume contains the recruiter-facing sections and contact details', () => {
  assert.ok(DATA.name.trim());
  assert.match(DATA.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.ok(DATA.experience.some((item) => item.role.startsWith('B.Tech')));
  assert.ok(DATA.experience.some((item) => item.role === 'CNCF Open Source Contributor'));
  assert.ok(DATA.recognition.length > 0);
  assert.ok(DATA.categorizedTechStack.length > 0);
});

test('project data is complete and uses valid secure links', () => {
  const projectIds = new Set(DATA.projects.map((project) => project.id));
  assert.equal(projectIds.size, DATA.projects.length, 'project identifiers must be unique');

  for (const project of DATA.projects) {
    assert.ok(project.title.trim(), `project ${project.id} needs a title`);
    assert.ok(project.description.trim(), `project ${project.id} needs a description`);
    assert.ok(project.tools.length > 0, `project ${project.id} needs technologies`);
    assert.equal(new URL(project.linkUrl).protocol, 'https:', `project ${project.id} source link must use HTTPS`);
    if (project.liveUrl) {
      assert.equal(new URL(project.liveUrl).protocol, 'https:', `project ${project.id} live link must use HTTPS`);
    }
  }
});

test('every technical stack group contains skills', () => {
  for (const group of DATA.categorizedTechStack) {
    assert.ok(group.category.trim());
    assert.ok(group.skills.length > 0, `${group.category} must contain at least one skill`);
  }
});

test('the production resume PDF is present', () => {
  assert.ok(existsSync(new URL('../../public/resume.pdf', import.meta.url)));
});
