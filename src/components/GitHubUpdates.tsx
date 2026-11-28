import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RefreshCw, Star } from 'lucide-react';
import { DATA } from '../data';
import { fetchGitHubUpdates, type GitHubUpdates as GitHubUpdatesData } from '../github';

const githubUsername = new URL(DATA.links.github).pathname.slice(1);
const refreshInterval = 15 * 60 * 1000;

function formatUpdatedDate(value: string) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(value));
}

export function GitHubUpdates() {
  const [updates, setUpdates] = useState<GitHubUpdatesData | null>(null);
  const [isLoading, setLoading] = useState(true);
  const [isRefreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const activeRequest = useRef<AbortController | null>(null);

  const loadUpdates = useCallback(async (forceRefresh = false, background = false) => {
    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;

    if (!background) {
      setLoading(true);
      setRefreshing(forceRefresh);
    }
    setError(null);

    try {
      const result = await fetchGitHubUpdates(githubUsername, controller.signal, forceRefresh);
      if (!controller.signal.aborted) setUpdates(result);
    } catch (caughtError) {
      if (controller.signal.aborted) return;
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to load GitHub updates.');
    } finally {
      if (!controller.signal.aborted && !background) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadUpdates();
    const intervalId = window.setInterval(() => void loadUpdates(false, true), refreshInterval);
    return () => {
      window.clearInterval(intervalId);
      activeRequest.current?.abort();
    };
  }, [loadUpdates]);

  return (
    <section className="github-updates" id="github-updates" aria-labelledby="github-updates-title">
      <div className="github-updates__heading">
        <div>
          <p className="github-updates__eyebrow">Live from GitHub</p>
          <h3 id="github-updates-title">Fresh from the workshop</h3>
          <p className="github-updates__hint">Recent public repositories, synced automatically.</p>
        </div>
        <button
          className="button button--secondary github-updates__refresh"
          type="button"
          onClick={() => void loadUpdates(true)}
          disabled={isLoading || isRefreshing}
          aria-label="Refresh GitHub updates"
        >
          <RefreshCw size={15} aria-hidden="true" className={isRefreshing ? 'is-spinning' : undefined} />
          {isRefreshing ? 'Refreshing' : 'Refresh'}
        </button>
      </div>

      {updates && (
        <div className="github-profile">
          <div className="github-profile__bio">
            <a href={updates.profile.url} target="_blank" rel="noopener noreferrer">
              @{updates.profile.login} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <p>{updates.profile.bio || 'No public GitHub bio added yet.'}</p>
          </div>
          <div className="github-profile__stats" aria-label="GitHub profile statistics">
            <span><strong>{updates.profile.publicRepos}</strong> public repos</span>
            <span><strong>{updates.profile.followers}</strong> followers</span>
            <span><strong>{updates.profile.following}</strong> following</span>
          </div>
        </div>
      )}

      {error && (
        <div className="github-updates__error" role="alert">
          <span>{error}</span>
          <button type="button" className="text-link" onClick={() => void loadUpdates(true)}>
            Try again <RefreshCw size={14} aria-hidden="true" />
          </button>
        </div>
      )}

      {isLoading && !updates && <p className="github-updates__status" role="status">Loading GitHub projects…</p>}

      {updates && updates.repositories.length > 0 && (
        <div className="github-repo-grid">
          {updates.repositories.map((repository) => (
            <article className="github-repo" key={repository.id}>
              <div className="github-repo__top">
                <h4>{repository.name}</h4>
                <span className="github-repo__stars" aria-label={`${repository.stars} stars`}>
                  <Star size={14} aria-hidden="true" /> {repository.stars}
                </span>
              </div>
              <p>{repository.description || 'A new project in progress.'}</p>
              <div className="github-repo__meta">
                {repository.language && <span>{repository.language}</span>}
                <time dateTime={repository.updatedAt}>Updated {formatUpdatedDate(repository.updatedAt)}</time>
              </div>
              <div className="github-repo__links">
                <a href={repository.url} target="_blank" rel="noopener noreferrer">
                  Source <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                {repository.homepage && (
                  <a href={repository.homepage} target="_blank" rel="noopener noreferrer">
                    Live site <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {updates && updates.repositories.length === 0 && (
        <p className="github-updates__status">No public repositories are available yet.</p>
      )}

      <p className="github-updates__sync-note">Updates on page load and every 15 minutes while you’re here.</p>
    </section>
  );
}
