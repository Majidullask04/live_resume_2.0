export interface GitHubProfile {
  login: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  url: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  fork: boolean;
  updatedAt: string;
  url: string;
  homepage: string | null;
}

export interface GitHubUpdates {
  profile: GitHubProfile;
  repositories: GitHubRepository[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === 'string';
}

function getHttpsUrl(value: unknown, hostname?: string): string | null {
  if (typeof value !== 'string') return null;

  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || (hostname && url.hostname !== hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function parseProfile(value: unknown): GitHubProfile {
  if (
    !isRecord(value)
    || typeof value.login !== 'string'
    || !isNullableString(value.bio)
    || typeof value.public_repos !== 'number'
    || typeof value.followers !== 'number'
    || typeof value.following !== 'number'
  ) {
    throw new Error('GitHub returned an unexpected profile response. Try refreshing.');
  }

  const url = getHttpsUrl(value.html_url, 'github.com');
  if (!url) throw new Error('GitHub returned an invalid profile link.');

  return {
    login: value.login,
    bio: value.bio,
    publicRepos: value.public_repos,
    followers: value.followers,
    following: value.following,
    url,
  };
}

function parseRepository(value: unknown): GitHubRepository | null {
  if (
    !isRecord(value)
    || typeof value.id !== 'number'
    || typeof value.name !== 'string'
    || !isNullableString(value.description)
    || !isNullableString(value.language)
    || typeof value.stargazers_count !== 'number'
    || typeof value.fork !== 'boolean'
    || typeof value.updated_at !== 'string'
    || !Number.isFinite(Date.parse(value.updated_at))
  ) {
    return null;
  }

  const url = getHttpsUrl(value.html_url, 'github.com');
  if (!url) return null;

  return {
    id: value.id,
    name: value.name,
    description: value.description,
    language: value.language,
    stars: value.stargazers_count,
    fork: value.fork,
    updatedAt: value.updated_at,
    url,
    homepage: getHttpsUrl(value.homepage),
  };
}

export function selectRecentRepositories(value: unknown, limit = 6): GitHubRepository[] {
  if (!Array.isArray(value)) {
    throw new Error('GitHub returned an unexpected repositories response. Try refreshing.');
  }

  return value
    .map(parseRepository)
    .filter((repository): repository is GitHubRepository => repository !== null && !repository.fork)
    .sort((left, right) => Date.parse(right.updatedAt) - Date.parse(left.updatedAt))
    .slice(0, limit);
}

function getApiError(status: number): Error {
  if (status === 403 || status === 429) {
    return new Error('GitHub’s public API rate limit was reached. Please try again in a few minutes.');
  }
  if (status === 404) return new Error('The GitHub profile could not be found.');
  return new Error(`GitHub returned an error (${status}). Please try again.`);
}

export async function fetchGitHubUpdates(
  username: string,
  signal: AbortSignal,
  forceRefresh = false,
): Promise<GitHubUpdates> {
  const apiRoot = `https://api.github.com/users/${encodeURIComponent(username)}`;
  const requestOptions: RequestInit = {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
    cache: forceRefresh ? 'reload' : 'default',
  };
  const [profileResponse, repositoriesResponse] = await Promise.all([
    fetch(apiRoot, requestOptions),
    fetch(`${apiRoot}/repos?sort=updated&per_page=100`, requestOptions),
  ]);
  const failedResponse = [profileResponse, repositoriesResponse].find((response) => !response.ok);
  if (failedResponse) throw getApiError(failedResponse.status);

  const [profilePayload, repositoriesPayload]: [unknown, unknown] = await Promise.all([
    profileResponse.json(),
    repositoriesResponse.json(),
  ]);

  return {
    profile: parseProfile(profilePayload),
    repositories: selectRecentRepositories(repositoriesPayload),
  };
}
