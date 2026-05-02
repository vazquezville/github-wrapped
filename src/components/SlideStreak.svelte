<script>
  import { onMount } from "svelte";
  let { stats } = $props();
  let loaded = $state(false);
  onMount(() => setTimeout(() => (loaded = true), 60));

  let days = $derived(stats.calendar);
  let streak = $derived(stats.streak);
  let total = $derived(stats.contributions.total);

  function intensity(count) {
    if (count === 0) return 0;
    if (count <= 2) return 1;
    if (count <= 5) return 2;
    if (count <= 9) return 3;
    return 4;
  }

  const colors = ["#0d1117", "#0e4429", "#006d32", "#26a641", "#39d353"];

  let weeks = $derived.by(() => {
    const result = [];
    for (let i = 0; i < days.length; i += 7) result.push(days.slice(i, i + 7));
    return result;
  });
</script>

<div class="slide">
  <div class="glow"></div>

  <div class="content" class:loaded>
    <p class="label">Contribution streak</p>

    <div class="hero">
      <span class="streak-n">{streak.longest}</span>
      <div class="streak-meta">
        <span class="streak-unit">days</span>
        <span class="streak-sub">in a row</span>
      </div>
    </div>

    <div class="heatmap">
      {#each weeks as week}
        <div class="col">
          {#each week as day}
            <div
              class="cell"
              style="background: {colors[intensity(day.contributionCount)]}"
              title="{day.date}: {day.contributionCount} contributions"
            ></div>
          {/each}
        </div>
      {/each}
    </div>

    <p class="total">{total.toLocaleString()} contributions in {stats.year}</p>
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
        ellipse at 50% 35%,
        rgba(57, 211, 83, 0.32) 0%,
        transparent 55%
      ),
      radial-gradient(
        ellipse at 80% 80%,
        rgba(38, 166, 65, 0.15) 0%,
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
    padding: 2rem 1.5rem;
    gap: 1.15rem;
    width: 100%;
    opacity: 0;
    transform: translateY(16px);
    transition:
      opacity 0.55s ease,
      transform 0.55s ease;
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
  }

  .hero {
    display: flex;
    align-items: flex-end;
    gap: 0.7rem;
    line-height: 1;
  }

  .streak-n {
    font-size: 6rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: #39d353;
    text-shadow:
      0 0 24px rgba(57, 211, 83, 0.55),
      0 0 60px rgba(57, 211, 83, 0.2);
  }

  .streak-meta {
    display: flex;
    flex-direction: column;
    padding-bottom: 0.9rem;
  }
  .streak-unit {
    font-size: 1.2rem;
    font-weight: 600;
    color: #f0f6fc;
  }
  .streak-sub {
    font-size: 0.78rem;
    color: #8b949e;
  }

  .heatmap {
    display: flex;
    gap: 2px;
    max-width: 100%;
    overflow: hidden;
  }
  .col {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .cell {
    width: 7px;
    height: 7px;
    border-radius: 1px;
  }

  .total {
    font-size: 0.76rem;
    color: #8b949e;
  }
</style>
