<script lang="ts">
	import { base } from '$app/paths';
	import { reveal } from '$lib/reveal';
	import { GITHUB_URL } from '$lib/config';

	const year = new Date().getFullYear();
</script>

<footer class="footer" use:reveal>
	<div class="wrap inner">
		<a class="brand" href="#top">
			<img class="mark" src="{base}/plants/logo.png" alt="" width="12" height="25" /> PlantPal
		</a>
		<nav aria-label="Footer">
			<a href="#features">Features</a>
			<a href="#showcase">The app</a>
			<a href="#install">Install</a>
			<a href={GITHUB_URL} target="_blank" rel="noopener">GitHub</a>
		</nav>
		<span class="fine">© {year} PlantPal · Open source · Made for plant people</span>
	</div>
	<p class="word" aria-hidden="true" data-reveal>
		{#each 'PlantPal'.split('') as ch, i (i)}
			<span style="--d:{i * 0.05}s">{ch}</span>
		{/each}
	</p>
</footer>

<style>
	.footer {
		overflow: hidden;
		padding-top: 40px;
		background: var(--bone);
	}
	.inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 20px;
	}
	.brand {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-family: var(--display);
		font-weight: 700;
		font-size: 20px;
		letter-spacing: 0.01em;
	}
	.mark {
		width: 14px;
		height: auto;
		display: block;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 18px;
		font-size: 16px;
		color: var(--ink-55);
	}
	nav a:hover {
		color: var(--ink);
	}
	.fine {
		margin-left: auto;
		font-size: 14.5px;
		color: var(--ink-40);
	}
	/* Oversized wordmark that rises letter by letter. */
	.word {
		margin: 24px 0 -0.2em;
		text-align: center;
		font-family: var(--display);
		font-weight: 700;
		font-size: 15.5vw;
		line-height: 0.95;
		letter-spacing: 0;
		color: var(--forest);
		white-space: nowrap;
		user-select: none;
	}
	/* The letters trail the word's own fade, each a beat after the last. */
	.word span {
		display: inline-block;
		transform: translateY(0.6em);
		transition: transform 1s var(--ease-out) calc(0.1s + var(--d));
	}
	.word:global(.in) span {
		transform: none;
	}
	@media (max-width: 640px) {
		.fine {
			margin-left: 0;
		}
	}
</style>
