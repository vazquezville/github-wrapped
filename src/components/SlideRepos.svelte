<script>
  import { onMount } from "svelte";
  let { stats } = $props();
  let loaded = $state(false);
  onMount(() => setTimeout(() => (loaded = true), 50));
  let top = $derived(stats.repos.top);
  let totalStars = $derived(stats.repos.totalStars);
</script>

<div class="slide">
  <div class="glow"></div>

  <div class="content" class:loaded>
    <p class="label">Your top repos</p>
    <p class="star-total">⭐ {totalStars.toLocaleString()} total stars</p>

    <div class="repo-list">
      {#each top as repo, i}
        <div class="repo-card" style="--i: {i}">
          <div class="repo-top">
            <span class="repo-name">{repo.name}</span>
            <span class="stars">
              <svg
                width="12"
                height="12"
                viewBox="0 0 16 16"
                fill="#e3b341"
                aria-hidden="true"
              >
                <path
                  d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z"
                />
              </svg>
              {repo.stars.toLocaleString()}
            </span>
          </div>
          {#if repo.description}
            <p class="repo-desc">{repo.description}</p>
          {/if}
          <div class="repo-meta">
            {#if repo.language}
              <span class="lang-tag">{repo.language}</span>
            {/if}
            <span class="forks">🍴 {repo.forks}</span>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .slide {
    width: 100%;
    height: 100%;
    background: #0d0c08;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }

  .glow {
    position: absolute;
    inset: -80px;
    background: radial-gradient(
      ellipse at 40% 20%,
      rgba(227, 179, 65, 0.25) 0%,
      transparent 55%
    );
    filter: blur(60px);
    pointer-events: none;
  }

  .content {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 2rem 1.75rem;
    gap: 0.85rem;
    width: 100%;
    opacity: 0;
    transform: translateY(14px);
    transition:
      opacity 0.5s ease,
      transform 0.5s ease;
  }
  .content.loaded {
    opacity: 1;
    transform: none;
  }

  .label {
    font-size: 0.68rem;
    letter-spacing: 0.26em;
    text-transform: uppercase;
    color: #e3b341;
  }
  .star-total {
    font-size: 0.83rem;
    color: #8b949e;
    margin-top: -0.3rem;
  }

  .repo-list {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .repo-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 12px;
    padding: 0.85rem 1rem;
    opacity: 0;
    transform: translateX(-8px);
    animation: enterCard 0.35s ease calc(var(--i) * 80ms) forwards;
    transition: border-color 0.2s;
  }
  .repo-card:hover {
    border-color: rgba(227, 179, 65, 0.2);
  }

  .repo-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
  }
  .repo-name {
    font-size: 0.88rem;
    font-weight: 600;
    color: #58a6ff;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .stars {
    display: flex;
    align-items: center;
    gap: 0.28rem;
    font-size: 0.8rem;
    color: #e3b341;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .repo-desc {
    font-size: 0.73rem;
    color: #8b949e;
    margin-top: 0.35rem;
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .repo-meta {
    display: flex;
    gap: 0.7rem;
    margin-top: 0.5rem;
    align-items: center;
  }
  .lang-tag {
    font-size: 0.68rem;
    color: #3fb950;
    background: rgba(63, 185, 80, 0.1);
    border: 1px solid rgba(63, 185, 80, 0.2);
    border-radius: 10px;
    padding: 0.12rem 0.5rem;
  }
  .forks {
    font-size: 0.7rem;
    color: #8b949e;
  }

  @keyframes enterCard {
    to {
      opacity: 1;
      transform: none;
    }
  }
</style>
