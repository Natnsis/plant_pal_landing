<script lang="ts">
	import Icon from './Icon.svelte';
	import { base } from '$app/paths';
	import { reveal } from '$lib/reveal';
	import { GITHUB_URL, APK_URL, APK_FILENAME } from '$lib/config';
</script>

<section id="open-source" class="section">
	<div class="wrap">
		<div class="band" use:reveal>
			<img class="plant p-a" src="{base}/plants/monstera.webp" alt="" width="560" height="887" loading="lazy" />
			<img class="plant p-b" src="{base}/plants/pothos.webp" alt="" width="271" height="950" loading="lazy" />

			<div class="copy">
				<span class="eyebrow light" data-reveal><Icon name="github" size={14} /> Open source</span>
				<h2 data-reveal style="--d:.08s">Built in the open.<br />A star genuinely helps.</h2>
				<p data-reveal style="--d:.16s">
					PlantPal, both the Flutter app and the Go API, is free to use, read, fork and
					self-host. If it’s useful to you, starring the repo is the easiest way to help other
					plant people find it.
				</p>
				<div class="actions" data-reveal style="--d:.24s">
					<span class="ring">
						<a class="btn btn--lime" href={GITHUB_URL} target="_blank" rel="noopener">
							<Icon name="star" size={16} /> Star on GitHub
						</a>
						<svg viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true">
							<rect x="1.5" y="1.5" width="197" height="61" rx="13" pathLength="1" />
						</svg>
					</span>
					<a class="btn ghost-on-dark" href={APK_URL} download={APK_FILENAME}>
						<Icon name="download" size={16} /> Download the app
					</a>
				</div>
				<code class="repo" data-reveal style="--d:.32s">{GITHUB_URL.replace('https://', '')}</code>
			</div>
			<p class="note hand" data-reveal style="--d:.5s">takes one click ↑</p>
		</div>
	</div>
</section>

<style>
	.band {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		background:
			radial-gradient(120% 90% at 100% 100%, #0f6a42 0%, transparent 60%),
			var(--forest);
		color: var(--bone);
		border-radius: var(--radius-lg);
		padding: max(36px, calc(var(--u) * 84));
		min-height: max(480px, calc(var(--u) * 620));
	}
	.copy {
		position: relative;
		z-index: 1;
		max-width: 820px;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 20px;
	}
	h2 {
		font-size: var(--h2);
	}
	.copy p {
		font-size: var(--lede);
		line-height: 1.55;
		color: rgba(245, 248, 239, 0.78);
		max-width: 52ch;
	}
	.eyebrow.light {
		background: rgba(245, 248, 239, 0.12);
		color: var(--lime);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 14px;
		margin-top: 6px;
	}
	/* Dashed ring that draws itself around the star button. */
	.ring {
		position: relative;
		padding: 7px;
	}
	.ring svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
		pointer-events: none;
	}
	.ring rect {
		fill: none;
		stroke: var(--lime);
		stroke-width: 1.5;
		stroke-dasharray: 0.012 0.012;
		stroke-dashoffset: 1;
		opacity: 0;
		vector-effect: non-scaling-stroke;
		transition:
			opacity 0.3s 0.7s,
			stroke-dashoffset 1.4s var(--ease-out) 0.7s;
	}
	.actions:global(.in) .ring rect {
		opacity: 0.8;
		stroke-dashoffset: 0;
		animation: march 14s linear 2.1s infinite;
	}
	@keyframes march {
		to {
			stroke-dashoffset: -1;
		}
	}
	.ghost-on-dark {
		background: transparent;
		color: var(--bone);
		border: 1px solid rgba(245, 248, 239, 0.3);
	}
	.ghost-on-dark:hover {
		background: rgba(245, 248, 239, 0.1);
	}
	.repo {
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 14.5px;
		color: rgba(245, 248, 239, 0.7);
		background: rgba(245, 248, 239, 0.1);
		padding: 6px 12px;
		border-radius: var(--radius-sm);
	}
	.hand {
		position: absolute;
		left: max(36px, calc(var(--u) * 84));
		bottom: 22px;
		color: var(--lime);
		font-size: 30px;
		transform: rotate(-3deg);
	}

	.plant {
		position: absolute;
		bottom: -6%;
		width: auto;
		transform-origin: 50% 100%;
		filter: drop-shadow(0 30px 40px rgba(0, 0, 0, 0.35));
		opacity: 0;
		translate: 0 60px;
		transition:
			opacity 1s var(--ease-out) 0.2s,
			translate 1.2s var(--ease-out) 0.2s;
	}
	.band:has(:global(.in)) .plant {
		opacity: 1;
		translate: 0 0;
	}
	.p-a {
		right: 4%;
		height: 108%;
		animation: sway 7s ease-in-out infinite;
	}
	.p-b {
		right: 30%;
		height: 72%;
		animation: sway 5.5s ease-in-out -2s infinite;
		transition-delay: 0.4s;
	}
	@keyframes sway {
		0%,
		100% {
			transform: rotate(-1.6deg);
		}
		50% {
			transform: rotate(1.8deg);
		}
	}

	@media (max-width: 900px) {
		.band {
			padding-bottom: 320px;
		}
		.p-a {
			height: 330px;
			right: 2%;
		}
		.p-b {
			height: 240px;
			right: 52%;
		}
		.hand {
			display: none;
		}
	}
</style>
