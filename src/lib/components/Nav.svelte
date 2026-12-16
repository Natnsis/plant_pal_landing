<script lang="ts">
	// Compact bar that slides in once the hero (which has its own top bar)
	// has scrolled away.
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';
	import { base } from '$app/paths';
	import { APK_URL, APK_FILENAME, GITHUB_URL } from '$lib/config';

	let shown = $state(false);

	onMount(() => {
		const onScroll = () => (shown = scrollY > innerHeight * 0.8);
		onScroll();
		addEventListener('scroll', onScroll, { passive: true });
		return () => removeEventListener('scroll', onScroll);
	});
</script>

<header class="nav" class:shown inert={!shown}>
	<div class="wrap inner">
		<a class="brand" href="#top">
			<img class="mark" src="{base}/plants/logo.png" alt="" width="12" height="25" />
			PlantPal
		</a>

		<nav class="links" aria-label="Sections">
			<a href="#features">Features</a>
			<a href="#showcase">The app</a>
			<a href="#install">Install</a>
			<a href="#open-source">Open source</a>
		</nav>

		<div class="cta">
			<a class="btn btn--ghost btn--sm gh" href={GITHUB_URL} target="_blank" rel="noopener">
				<Icon name="star" size={15} /> Star
			</a>
			<a class="btn btn--primary btn--sm" href={APK_URL} download={APK_FILENAME}>
				<Icon name="download" size={15} /> Download
			</a>
		</div>
	</div>
</header>

<style>
	.nav {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 50;
		background: color-mix(in srgb, var(--bone) 84%, transparent);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		border-bottom: 1px solid var(--ink-12);
		transform: translateY(-100%);
		visibility: hidden;
		transition:
			transform 0.45s var(--ease-out),
			visibility 0s 0.45s;
	}
	.nav.shown {
		transform: none;
		visibility: visible;
		transition: transform 0.45s var(--ease-out);
	}
	.inner {
		display: flex;
		align-items: center;
		gap: 24px;
		height: max(60px, calc(var(--u) * 76));
	}
	.brand {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-family: var(--display);
		font-weight: 700;
		font-size: max(18px, calc(var(--u) * 21));
		letter-spacing: 0.01em;
	}
	.mark {
		width: 14px;
		height: auto;
	}
	.links {
		display: flex;
		gap: 30px;
		margin-left: 24px;
		font-size: max(14.5px, calc(var(--u) * 16.4));
		color: var(--ink-55);
	}
	.links a {
		transition: color 0.2s;
	}
	.links a:hover {
		color: var(--ink);
	}
	.cta {
		margin-left: auto;
		display: flex;
		gap: 8px;
	}
	@media (max-width: 780px) {
		.links,
		.cta .gh {
			display: none;
		}
	}
</style>
