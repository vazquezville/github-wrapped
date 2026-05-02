<script>
  import { onMount } from "svelte";
  let { stats } = $props();
  let loaded = $state(false);
  onMount(() => setTimeout(() => (loaded = true), 80));
</script>

<div class="slide">
  <div class="glow-top"></div>
  <div class="glow-bottom"></div>

  <div class="content" class:loaded>
    <div class="avatar-frame">
      <img
        class="avatar"
        src={stats.profile.avatar}
        alt={stats.profile.login}
        crossorigin="anonymous"
      />
    </div>

    <span class="year-tag">{stats.year}</span>
    <h1>{stats.profile.name}</h1>
    <p class="handle">@{stats.profile.login}</p>
    {#if stats.profile.bio}
      <p class="bio">{stats.profile.bio}</p>
    {/if}
    <p class="tagline">Your year in code</p>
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

  .glow-top {
    position: absolute;
    top: -160px;
    left: 50%;
    transform: translateX(-50%);
    width: 500px;
    height: 400px;
    background: radial-gradient(
      ellipse,
      rgba(88, 166, 255, 0.4) 0%,
      transparent 70%
    );
    filter: blur(60px);
    pointer-events: none;
  }

  .glow-bottom {
    position: absolute;
    bottom: -120px;
    right: -100px;
    width: 340px;
    height: 340px;
    background: radial-gradient(
      ellipse,
      rgba(63, 185, 80, 0.22) 0%,
      transparent 70%
    );
    filter: blur(50px);
    pointer-events: none;
  }

  .content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    text-align: center;
    padding: 2.5rem 2rem;
    opacity: 0;
    transform: translateY(20px);
    transition:
      opacity 0.65s ease,
      transform 0.65s ease;
  }
  .content.loaded {
    opacity: 1;
    transform: none;
  }

  /* rotating gradient ring */
  .avatar-frame {
    position: relative;
    width: 92px;
    height: 92px;
    margin-bottom: 0.75rem;
  }
  .avatar-frame::before {
    content: "";
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    background: conic-gradient(
      #58a6ff 0%,
      #3fb950 35%,
      #a371f7 65%,
      #58a6ff 100%
    );
    animation: spin 4s linear infinite;
  }
  .avatar-frame::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: #080d16;
    z-index: 1;
  }
  .avatar {
    position: absolute;
    inset: 3px;
    width: calc(100% - 6px);
    height: calc(100% - 6px);
    border-radius: 50%;
    object-fit: cover;
    z-index: 2;
  }

  .year-tag {
    font-size: 0.68rem;
    letter-spacing: 0.26em;
    text-transform: uppercase;
    color: #58a6ff;
    background: rgba(88, 166, 255, 0.1);
    border: 1px solid rgba(88, 166, 255, 0.22);
    border-radius: 20px;
    padding: 0.22rem 0.8rem;
    margin-bottom: 0.2rem;
  }

  h1 {
    font-size: 1.65rem;
    font-weight: 700;
    color: #f0f6fc;
    letter-spacing: -0.02em;
  }

  .handle {
    color: #8b949e;
    font-size: 0.88rem;
  }

  .bio {
    color: #8b949e;
    font-size: 0.78rem;
    max-width: 260px;
    line-height: 1.55;
    margin-top: 0.2rem;
  }

  .tagline {
    margin-top: 1.5rem;
    font-size: 0.68rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #3fb950;
    text-shadow: 0 0 14px rgba(63, 185, 80, 0.45);
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
</style>
