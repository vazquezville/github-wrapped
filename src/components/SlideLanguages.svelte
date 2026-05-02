<script>
  import { onMount } from "svelte";
  let { stats } = $props();
  let loaded = $state(false);
  onMount(() => setTimeout(() => (loaded = true), 60));
  let langs = $derived(stats.languages);
</script>

<div class="slide">
  <div class="glow"></div>

  <div class="content" class:loaded>
    <p class="label">Your languages</p>
    <p class="year-text">{stats.year}</p>

    <div class="bar-strip">
      {#each langs as lang, i}
        <div
          class="bar-seg"
          style="width: {lang.percent}%; background: {lang.color}; animation-delay: {150 +
            i * 75}ms"
          title="{lang.name} · {lang.percent}%"
        ></div>
      {/each}
    </div>

    <div class="lang-list">
      {#each langs as lang, i}
        <div class="lang-row" style="--i: {i}">
          <span
            class="dot"
            style="background:{lang.color}; box-shadow:0 0 7px {lang.color}80"
          ></span>
          <span class="lang-name">{lang.name}</span>
          <div class="track">
            <div
              class="fill"
              style="width:{lang.percent}%; background:{lang.color}; animation-delay: {350 +
                i * 65}ms"
            ></div>
          </div>
          <span class="pct">{lang.percent}%</span>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .slide {
    width: 100%;
    height: 100%;
    background: #100a0a;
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
      ellipse at 65% 30%,
      rgba(247, 129, 102, 0.28) 0%,
      transparent 55%
    );
    filter: blur(60px);
    pointer-events: none;
  }

  .content {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 2.5rem 2rem;
    gap: 1.1rem;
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
    color: #f78166;
  }
  .year-text {
    font-size: 2.2rem;
    font-weight: 700;
    color: #f0f6fc;
    margin-top: -0.45rem;
    letter-spacing: -0.02em;
  }

  .bar-strip {
    display: flex;
    height: 10px;
    border-radius: 5px;
    overflow: hidden;
    gap: 2px;
    background: rgba(255, 255, 255, 0.04);
  }
  .bar-seg {
    height: 100%;
    border-radius: 2px;
    transform-origin: left center;
    transform: scaleX(0);
    animation: growSeg 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }

  .lang-list {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }

  .lang-row {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    opacity: 0;
    transform: translateX(-10px);
    animation: slideIn 0.35s ease calc(var(--i) * 65ms) forwards;
  }
  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .lang-name {
    font-size: 0.88rem;
    color: #e6edf3;
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .track {
    width: 80px;
    height: 4px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 2px;
    overflow: hidden;
    flex-shrink: 0;
  }
  .fill {
    height: 100%;
    border-radius: 2px;
    transform-origin: left center;
    transform: scaleX(0);
    animation: growSeg 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }
  .pct {
    font-size: 0.78rem;
    color: #8b949e;
    width: 2.5rem;
    text-align: right;
    flex-shrink: 0;
  }

  @keyframes slideIn {
    to {
      opacity: 1;
      transform: none;
    }
  }
  @keyframes growSeg {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }
</style>
