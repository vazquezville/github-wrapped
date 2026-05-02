<script>
  import { onMount } from "svelte";
  let { stats } = $props();
  let loaded = $state(false);
  onMount(() => setTimeout(() => (loaded = true), 80));

  let peak = $derived(stats.peakHour);
  let maxCount = $derived(Math.max(...peak.data.map((d) => d.count)));

  function peakLabel(hour) {
    if (hour >= 5 && hour < 12) return "you're an early bird 🌅";
    if (hour >= 12 && hour < 17) return "you code during office hours 💼";
    if (hour >= 17 && hour < 21) return "after-work is your coding time 🌆";
    return "you're a night owl coder 🌙";
  }
</script>

<div class="slide">
  <div class="glow"></div>

  <div class="content" class:loaded>
    <p class="label">Peak hour</p>
    <div class="time-hero">{peak.label}</div>
    <p class="desc">{peakLabel(peak.hour)}</p>

    <div class="chart">
      {#each peak.data as d}
        <div class="col">
          <div
            class="bar"
            class:isPeak={d.hour === peak.hour}
            style="--h: {maxCount
              ? (d.count / maxCount) * 100
              : 0}%; animation-delay: {120 + d.hour * 14}ms"
          ></div>
          {#if d.hour % 6 === 0}
            <span class="tick">{d.hour}h</span>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .slide {
    width: 100%;
    height: 100%;
    background: #0c0814;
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
        ellipse at 60% 30%,
        rgba(163, 113, 247, 0.32) 0%,
        transparent 55%
      ),
      radial-gradient(
        ellipse at 30% 70%,
        rgba(124, 58, 237, 0.18) 0%,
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
    padding: 2rem;
    gap: 0.9rem;
    width: 100%;
    opacity: 0;
    transform: translateY(14px);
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
    color: #a371f7;
  }

  .time-hero {
    font-size: 4.2rem;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
    color: #a371f7;
    text-shadow:
      0 0 22px rgba(163, 113, 247, 0.55),
      0 0 55px rgba(163, 113, 247, 0.2);
  }

  .desc {
    font-size: 0.87rem;
    color: #8b949e;
    text-align: center;
  }

  .chart {
    display: flex;
    align-items: flex-end;
    gap: 2px;
    height: 90px;
    width: 100%;
  }

  .col {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    gap: 3px;
    height: 100%;
  }

  .bar {
    width: 100%;
    min-height: 2px;
    border-radius: 2px 2px 0 0;
    background: rgba(163, 113, 247, 0.18);
    height: 0;
    animation: growBar 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }
  .bar.isPeak {
    background: linear-gradient(to top, #7c3aed, #a371f7);
    box-shadow: 0 -2px 14px rgba(163, 113, 247, 0.45);
  }

  .tick {
    font-size: 0.54rem;
    color: #484f58;
    white-space: nowrap;
  }

  @keyframes growBar {
    from {
      height: 0;
    }
    to {
      height: var(--h);
    }
  }
</style>
