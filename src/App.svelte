<script>
  import { fly, fade } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { fetchAllData } from "./lib/github.js";
  import { processStats } from "./lib/stats.js";
  import { exportSlideAsImage } from "./lib/export.js";

  import SlideIntro from "./components/SlideIntro.svelte";
  import SlideCommits from "./components/SlideCommits.svelte";
  import SlideLanguages from "./components/SlideLanguages.svelte";
  import SlideStreak from "./components/SlideStreak.svelte";
  import SlideRepos from "./components/SlideRepos.svelte";
  import SlidePeakHour from "./components/SlidePeakHour.svelte";
  import SlideShareCard from "./components/SlideShareCard.svelte";

  const nowYear = new Date().getFullYear();
  const availableYears = Array.from(
    { length: nowYear - 2014 },
    (_, i) => nowYear - i,
  );

  let selectedYear = $state(nowYear);
  let stats = $state(null);
  let error = $state(null);
  let loading = $state(true);
  let currentSlide = $state(0);
  let direction = $state(1);
  let slideEl = $state(null);

  const slides = [
    { component: SlideIntro, label: "Intro" },
    { component: SlideCommits, label: "Commits" },
    { component: SlideLanguages, label: "Languages" },
    { component: SlideStreak, label: "Streak" },
    { component: SlideRepos, label: "Repos" },
    { component: SlidePeakHour, label: "Peak Hour" },
    { component: SlideShareCard, label: "Summary" },
  ];

  let CurrentSlide = $derived(slides[currentSlide].component);

  $effect(() => {
    const year = selectedYear;
    let cancelled = false;

    loading = true;
    error = null;
    stats = null;
    currentSlide = 0;

    fetchAllData(year)
      .then((raw) => {
        if (!cancelled) stats = processStats(raw);
      })
      .catch((e) => {
        if (!cancelled) error = e.message;
      })
      .finally(() => {
        if (!cancelled) loading = false;
      });

    return () => {
      cancelled = true;
    };
  });

  function next() {
    if (currentSlide < slides.length - 1) {
      direction = 1;
      currentSlide++;
    }
  }
  function prev() {
    if (currentSlide > 0) {
      direction = -1;
      currentSlide--;
    }
  }
  function goTo(i) {
    direction = i > currentSlide ? 1 : -1;
    currentSlide = i;
  }

  function handleKey(e) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
  }

  async function handleExport() {
    if (slideEl)
      await exportSlideAsImage(
        slideEl,
        `github-wrapped-${stats.profile.login}-${stats.year}.png`,
      );
  }

  let touchStartX = 0;
  function onTouchStart(e) {
    touchStartX = e.touches[0].clientX;
  }
  function onTouchEnd(e) {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (dx < -50) next();
    if (dx > 50) prev();
  }
</script>

<svelte:window onkeydown={handleKey} />

<main ontouchstart={onTouchStart} ontouchend={onTouchEnd}>
  {#if loading}
    <div class="load-screen" in:fade={{ duration: 180 }}>
      <div class="brand">
        <svg
          width="18"
          height="18"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
          />
        </svg>
        <span>Wrapped</span>
      </div>
      <div class="spinner-wrap">
        <div class="ring ring-a"></div>
        <div class="ring ring-b"></div>
      </div>
      <p class="state-text">Loading {selectedYear}…</p>
    </div>
  {:else if error}
    <div class="load-screen state-wrap error" in:fade={{ duration: 180 }}>
      <p class="error-msg">⚠️ {error}</p>
      <small>
        Check <code>VITE_GITHUB_TOKEN</code> and
        <code>VITE_GITHUB_USERNAME</code>
        in your .env with scopes: <code>read:user, repo, read:org</code>
      </small>
    </div>
  {:else}
    <header class="header">
      <div class="brand">
        <svg
          width="18"
          height="18"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
          />
        </svg>
        <span>Wrapped</span>
      </div>
      <div class="year-wrap">
        <span class="year-label">Year</span>
        <select class="year-select" bind:value={selectedYear}>
          {#each availableYears as y}
            <option value={y}>{y}</option>
          {/each}
        </select>
      </div>
    </header>

    <div class="card-shell" bind:this={slideEl}>
      {#key currentSlide}
        <div
          class="card-inner"
          in:fly={{ x: direction * 56, duration: 340, easing: cubicOut }}
          out:fly={{ x: -direction * 56, duration: 220 }}
        >
          <CurrentSlide {stats} />
        </div>
      {/key}
    </div>

    <nav class="nav">
      <button class="arrow" onclick={prev} disabled={currentSlide === 0}
        >‹</button
      >
      <div class="dots">
        {#each slides as slide, i}
          <button
            class="dot"
            class:active={i === currentSlide}
            onclick={() => goTo(i)}
            aria-label={slide.label}
          ></button>
        {/each}
      </div>
      <button
        class="arrow"
        onclick={next}
        disabled={currentSlide === slides.length - 1}>›</button
      >
    </nav>

    <button class="save-btn" onclick={handleExport}>↓ Save image</button>
  {/if}
</main>

<style>
  :global(*, *::before, *::after) {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  :global(body) {
    background: #080d16;
    color: #f0f6fc;
    font-family: "Berkeley Mono", "Fira Code", "Cascadia Code", monospace;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  main {
    width: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    padding: 2rem 1rem;
    position: relative;
  }

  main::before {
    content: "";
    position: fixed;
    inset: -80px;
    background:
      radial-gradient(
        ellipse 80% 40% at 50% 0%,
        rgba(88, 166, 255, 0.15) 0%,
        transparent 100%
      ),
      radial-gradient(
        ellipse 60% 35% at 50% 100%,
        rgba(63, 185, 80, 0.1) 0%,
        transparent 100%
      );
    filter: blur(60px);
    pointer-events: none;
    z-index: -1;
  }

  /* ── Header ── */
  .header {
    width: min(400px, 100%);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    color: #8b949e;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
  }

  .year-wrap {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .year-label {
    font-size: 0.68rem;
    color: #8b949e;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .year-select {
    appearance: none;
    background: rgba(255, 255, 255, 0.05)
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%238b949e'/%3E%3C/svg%3E")
      no-repeat right 0.6rem center;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    color: #f0f6fc;
    font-family: inherit;
    font-size: 0.82rem;
    padding: 0.3rem 1.8rem 0.3rem 0.7rem;
    cursor: pointer;
    transition:
      border-color 0.2s,
      background-color 0.2s;
  }
  .year-select:hover {
    border-color: rgba(255, 255, 255, 0.22);
    background-color: rgba(255, 255, 255, 0.09);
  }
  .year-select option {
    background: #161b22;
  }

  /* ── Card shell ── */
  .card-shell {
    width: min(400px, 100vw - 2rem);
    aspect-ratio: 9 / 16;
    border-radius: 24px;
    overflow: hidden;
    position: relative;
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.07),
      0 32px 80px rgba(0, 0, 0, 0.7),
      0 0 80px rgba(88, 166, 255, 0.05);
  }

  .card-inner {
    position: absolute;
    inset: 0;
  }

  /* ── Nav ── */
  .nav {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .arrow {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #f0f6fc;
    font-size: 1.25rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    transition:
      background 0.18s,
      border-color 0.18s,
      transform 0.15s;
  }
  .arrow:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.22);
    transform: scale(1.08);
  }
  .arrow:disabled {
    opacity: 0.2;
    cursor: default;
  }

  .dots {
    display: flex;
    gap: 5px;
    align-items: center;
  }
  .dot {
    height: 6px;
    width: 6px;
    border-radius: 3px;
    background: rgba(255, 255, 255, 0.18);
    border: none;
    cursor: pointer;
    transition:
      background 0.25s,
      width 0.25s;
  }
  .dot.active {
    width: 22px;
    background: #58a6ff;
    box-shadow: 0 0 8px rgba(88, 166, 255, 0.55);
  }
  .dot:hover:not(.active) {
    background: rgba(255, 255, 255, 0.35);
  }

  /* ── Save btn ── */
  .save-btn {
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #8b949e;
    padding: 0.42rem 1.2rem;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.76rem;
    font-family: inherit;
    letter-spacing: 0.04em;
    transition:
      color 0.18s,
      border-color 0.18s,
      background 0.18s;
  }
  .save-btn:hover {
    color: #f0f6fc;
    border-color: rgba(255, 255, 255, 0.22);
    background: rgba(255, 255, 255, 0.05);
  }

  /* ── Loading / Error ── */
  .load-screen {
    width: min(400px, 100vw - 2rem);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    text-align: center;
    color: #8b949e;
  }
  .state-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    text-align: center;
    color: #8b949e;
  }

  .spinner-wrap {
    position: relative;
    width: 44px;
    height: 44px;
  }
  .ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid transparent;
    animation: spin 1s linear infinite;
  }
  .ring-a {
    border-top-color: #58a6ff;
  }
  .ring-b {
    inset: 7px;
    border-top-color: #3fb950;
    animation-delay: -0.35s;
  }

  .state-text {
    font-size: 0.85rem;
  }

  .state-wrap.error {
    color: #f85149;
  }
  .error-msg {
    font-size: 0.9rem;
  }
  .state-wrap small {
    font-size: 0.76rem;
    line-height: 1.6;
    color: #8b949e;
  }
  .state-wrap code {
    background: rgba(255, 255, 255, 0.07);
    padding: 1px 5px;
    border-radius: 4px;
    color: #f0f6fc;
    font-size: 0.73rem;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
</style>
