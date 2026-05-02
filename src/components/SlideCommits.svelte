<script>
  import { onMount } from "svelte";
  let { stats } = $props();

  let displayed = $state(0);
  let loaded = $state(false);

  onMount(() => {
    loaded = true;
    const target = stats.contributions.commits;
    const duration = 1400;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      displayed = Math.min(displayed + increment, target);
      if (displayed >= target) {
        displayed = target;
        clearInterval(timer);
      }
    }, step);
    return () => clearInterval(timer);
  });

  let prs = $derived(stats.contributions.pullRequests);
  let issues = $derived(stats.contributions.issues);
  let repos = $derived(stats.contributions.reposContributedTo);
  let busiest = $derived(stats.busiestDay);
</script>

<div class="slide">
  <div class="glow"></div>

  <div class="content" class:loaded>
    <p class="label">Commits this year</p>

    <div class="hero">{Math.round(displayed).toLocaleString()}</div>
    <p class="sub">
      across {repos}
      {repos === 1 ? "repository" : "repositories"}
    </p>

    <div class="divider"></div>

    <div class="stat-row">
      <div class="stat-pill">
        <span class="stat-val">{prs}</span>
        <span class="stat-key">Pull Requests</span>
      </div>
      <div class="stat-pill">
        <span class="stat-val">{issues}</span>
        <span class="stat-key">Issues</span>
      </div>
    </div>

    <div class="busiest">
      <span class="busiest-key">Most active day</span>
      <span class="busiest-val">{busiest.label}</span>
      <span class="busiest-count">{busiest.count} commits</span>
    </div>
  </div>
</div>

<style>
  .slide {
    width: 100%;
    height: 100%;
    background: #070e09;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }

  .glow {
    position: absolute;
    inset: -80px;
    background:
      radial-gradient(
        ellipse at 30% 65%,
        rgba(63, 185, 80, 0.35) 0%,
        transparent 55%
      ),
      radial-gradient(
        ellipse at 70% 20%,
        rgba(57, 211, 83, 0.15) 0%,
        transparent 45%
      );
    filter: blur(60px);
    pointer-events: none;
  }

  .content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.9rem;
    padding: 2rem;
    text-align: center;
    opacity: 0;
    transform: translateY(16px);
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
    color: #3fb950;
    text-shadow: 0 0 14px rgba(63, 185, 80, 0.5);
  }

  .hero {
    font-size: 5rem;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.03em;
    color: #f0f6fc;
    text-shadow:
      0 0 30px rgba(63, 185, 80, 0.4),
      0 0 70px rgba(63, 185, 80, 0.15);
  }

  .sub {
    color: #8b949e;
    font-size: 0.83rem;
  }

  .divider {
    width: 40px;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.14),
      transparent
    );
    margin: 0.15rem 0;
  }

  .stat-row {
    display: flex;
    gap: 1.25rem;
  }
  .stat-pill {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 12px;
    padding: 0.8rem 1.6rem;
  }
  .stat-val {
    font-size: 1.75rem;
    font-weight: 600;
    color: #58a6ff;
  }
  .stat-key {
    font-size: 0.62rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #8b949e;
  }

  .busiest {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 12px;
    padding: 0.85rem 1.5rem;
    width: 100%;
  }
  .busiest-key {
    font-size: 0.62rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #8b949e;
  }
  .busiest-val {
    font-size: 1.05rem;
    font-weight: 600;
    color: #f0f6fc;
  }
  .busiest-count {
    font-size: 0.8rem;
    color: #3fb950;
  }
</style>
