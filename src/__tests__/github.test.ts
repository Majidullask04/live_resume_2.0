import assert from 'node:assert/strict';
import { test } from 'node:test';
import { selectRecentRepositories } from '../github';

function repository(
  id: number,
  name: string,
  updatedAt: string,
  fork = false,
  htmlUrl = `https://github.com/Majidullask04/${name}`,
) {
  return {
    id,
    name,
    html_url: htmlUrl,
    description: null,
    language: 'TypeScript',
    stargazers_count: 2,
    fork,
    updated_at: updatedAt,
    homepage: null,
  };
}

test('recent repositories are sorted, limited, and exclude forks and unsafe links', () => {
  const result = selectRecentRepositories([
    repository(1, 'older', '2025-01-01T00:00:00Z'),
    repository(2, 'newest', '2026-01-01T00:00:00Z'),
    repository(3, 'forked', '2026-02-01T00:00:00Z', true),
    repository(4, 'unsafe', '2026-03-01T00:00:00Z', false, 'javascript:alert(1)'),
  ], 2);

  assert.deepEqual(result.map((item) => item.name), ['newest', 'older']);
});

test('unexpected repositories response reports an error', () => {
  assert.throws(
    () => selectRecentRepositories({ repositories: [] }),
    /unexpected repositories response/,
  );
});
