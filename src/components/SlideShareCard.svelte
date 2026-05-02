<script>
  import { onMount } from "svelte";
  import { exportSlideAsImage } from "../lib/export.js";
  let { stats } = $props();

  let loaded = $state(false);
  let cardEl = $state(null);
  onMount(() => setTimeout(() => (loaded = true), 60));

  async function exportCard() {
    if (cardEl)
      await exportSlideAsImage(
        cardEl,
        `github-wrapped-${stats.profile.login}-${stats.year}.png`,
      );
  }
</script>

<div class="slide">
  <div class="glow"></div>

  <div class="content" class:loaded>
    <div class="card" bind:this={cardEl}>
      <div class="card-head">
        <img
          class="avatar"
          src={stats.profile.avatar}
          alt={stats.profile.login}
          crossorigin="anonymous"
        />
        <div>
          <p class="card-name">{stats.profile.name}</p>
          <p class="card-handle">@{stats.profile.login} · {stats.year}</p>
        </div>
      </div>

      <div class="grid">
        <div class="cell">
          <span class="val">{stats.contributions.commits.toLocaleString()}</span
          >
          <span class="key">commits</span>
        </div>
        <div class="cell">
          <span class="val">{stats.contributions.total.toLocaleString()}</span>
          <span class="key">contributions</span>
        </div>
        <div class="cell">
          <span class="val">{stats.streak.longest}</span>
          <span class="key">day streak</span>
        </div>
        <div class="cell">
          <span class="val">{stats.repos.totalStars.toLocaleString()}</span>
          <span class="key">stars</span>
        </div>
        <div class="cell">
          <span class="val">{stats.contributions.pullRequests}</span>
          <span class="key">pull requests</span>
        </div>
        <div class="cell">
          <span class="val">{stats.peakHour.label}</span>
          <span class="key">peak hour</span>
        </div>
      </div>

      {#if stats.languages.length}
        <div class="lang-bar">
          {#each stats.languages as lang, i}
            <div
              class="seg"
              style="width:{lang.percent}%; background:{lang.color}; animation-delay: {200 +
                i * 60}ms"
              title={lang.name}
            ></div>
          {/each}
        </div>
        <div class="lang-names">
          {#each stats.languages.slice(0, 4) as lang}
            <span style="color:{lang.color}">{lang.name}</span>
          {/each}
        </div>
      {/if}

      <p class="footer">github-wrapped</p>
    </div>

    <button class="dl-btn" onclick={exportCard}>↓ Download card</button>
  </div>
</div>

<style>
  .slide {
    width: 100%;
    height: 100%;
    background: #080d16;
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
        ellipse at 20% 20%,
        rgba(88, 166, 255, 0.2) 0%,
        transparent 50%
      ),
      radial-gradient(
        ellipse at 80% 80%,
        rgba(163, 113, 247, 0.2) 0%,
        transparent 50%
      );
    filter: blur(60px);
    pointer-events: none;
  }

  .content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.5rem;
    gap: 0.85rem;
    width: 100%;
    opacity: 0;
    transform: translateY(12px);
    transition:
      opacity 0.5s ease,
      transform 0.5s ease;
  }
  .content.loaded {
    opacity: 1;
    transform: none;
  }

  .card {
    width: 100%;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    position: relative;
    overflow: hidden;
  }
  .card::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 16px;
    background: linear-gradient(
      135deg,
      rgba(88, 166, 255, 0.04) 0%,
      rgba(163, 113, 247, 0.04) 100%
    );
    pointer-events: none;
  }

  .card-head {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  .avatar {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.12);
  }
  .card-name {
    font-size: 0.92rem;
    font-weight: 600;
    color: #f0f6fc;
  }
  .card-handle {
    font-size: 0.68rem;
    color: #8b949e;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
  }
  .cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.15rem;
    background: rgba(0, 0, 0, 0.22);
    border-radius: 8px;
    padding: 0.6rem 0.4rem;
  }
  .val {
    font-size: 1rem;
    font-weight: 700;
    color: #58a6ff;
  }
  .key {
    font-size: 0.56rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #8b949e;
    text-align: center;
  }

  .lang-bar {
    display: flex;
    height: 5px;
    border-radius: 3px;
    overflow: hidden;
    gap: 2px;
  }
  .seg {
    height: 100%;
    border-radius: 2px;
    transform-origin: left center;
    transform: scaleX(0);
    animation: growSeg 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }
  @keyframes growSeg {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }

  .lang-names {
    display: flex;
    gap: 0.7rem;
    font-size: 0.7rem;
  }

  .footer {
    font-size: 0.58rem;
    color: #484f58;
    text-align: right;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .dl-btn {
    background: rgba(35, 134, 54, 0.14);
    border: 1px solid rgba(63, 185, 80, 0.28);
    color: #3fb950;
    padding: 0.52rem 1.5rem;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.8rem;
    font-family: inherit;
    transition:
      background 0.2s,
      border-color 0.2s;
  }
  .dl-btn:hover {
    background: rgba(35, 134, 54, 0.24);
    border-color: rgba(63, 185, 80, 0.45);
  }
</style>
