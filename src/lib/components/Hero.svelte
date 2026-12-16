<script lang="ts">
	// One-screen hero laid out on a 1440×1000 frame. Every position is in
	// page units (--u, from app.css), so it scales with the rest of the page;
	// the card row breaks out of the frame to run the full window width.
	// Phones (≤ 820px) get a stacked layout with the same curved row.
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import Icon from './Icon.svelte';
	import ReelArc from './ReelArc.svelte';
	import { APK_URL, APK_FILENAME, GITHUB_URL } from '$lib/config';

	let phone = $state(false);
	let root: HTMLElement;
	let frame: HTMLElement;
	const unit = () => frame.clientWidth / 1440;

	onMount(() => {
		const mq = matchMedia('(max-width: 820px)');
		phone = mq.matches;
		const onChange = () => (phone = mq.matches);
		mq.addEventListener('change', onChange);

		if (!matchMedia('(prefers-reduced-motion: reduce)').matches) enter();
		else root.classList.add('settled');
		return () => mq.removeEventListener('change', onChange);
	});

	/** One-time entrance, as a single Web Animations sequence. */
	function enter() {
		const q = (sel: string) => Array.from(root.querySelectorAll<HTMLElement>(sel));
		const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
		const play = (els: Element[], frames: Keyframe[], delay: number, step = 0, duration = 800) =>
			els.forEach((el, i) =>
				el.animate(frames, { duration, delay: delay + i * step, easing: ease, fill: 'both' })
			);

		play(q('[data-e="nav"]'), [{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'none' }], 0, 60, 600);
		play(q('[data-e="line"]'), [{ opacity: 0, transform: 'translateY(34px)', filter: 'blur(12px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], 320, 140, 900);
		play(q('[data-e="sub"]'), [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], 640, 0, 800);
		play(q('[data-e="arc"]'), [{ opacity: 0, transform: 'translateY(90px)' }, { opacity: 1, transform: 'none' }], 760, 0, 1100);
		play(q('[data-e="cta"]'), [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'none' }], 1050, 0, 700);
		play(q('[data-e="stroke"]'), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 1250, 180, 900);
		play(q('[data-e="note"]'), [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], 1200, 200, 700);
	}
</script>

<section class="hero" bind:this={root} aria-label="PlantPal">
	<div class="frame" bind:this={frame}>
		<header class="top">
			<a class="brand" href="/" data-e="nav">
				<img src="{base}/plants/logo.png" alt="" width="18" height="38" />
				PlantPal
			</a>
			<nav class="links" aria-label="Sections">
				<a href="#features" data-e="nav">Features</a>
				<a href="#showcase" data-e="nav">The app</a>
				<a href="#install" data-e="nav">Install</a>
				<a href="#open-source" data-e="nav">Open source</a>
				<a href={GITHUB_URL} target="_blank" rel="noopener" data-e="nav">GitHub</a>
			</nav>
			<div class="pills">
				<a class="pill pill--light" href={GITHUB_URL} target="_blank" rel="noopener" data-e="nav">
					<Icon name="star" size={14} /> Star
				</a>
				<a class="pill pill--dark" href={APK_URL} download={APK_FILENAME} data-e="nav">Download</a>
			</div>
		</header>

		<h1>
			<span class="l1" data-e="line">Keep Every Plant</span>
			<span class="l2" data-e="line">Alive and Thriving</span>
		</h1>

		<p class="sub" data-e="sub">
			Scan a plant and PlantPal names it, builds its care<br class="d" />
			schedule and nudges you before anything wilts. Your<br class="d" />
			whole garden, looked after from one pocket app.
		</p>

		<div class="arc-band" data-e="arc">
			{#key phone}
				{#if phone}
					<ReelArc W={640} />
				{:else}
					<ReelArc {unit} cy={687} />
				{/if}
			{/key}
		</div>

		<!-- Hand-drawn notes. Strokes use pathLength=1 so they can draw in. -->
		<svg class="doodles" viewBox="0 0 1440 1000" aria-hidden="true">
			<g class="slash">
				<path data-e="stroke" pathLength="1" d="M330 150 L316 186" />
				<path data-e="stroke" pathLength="1" d="M349 150 L335 186" />
			</g>
			<path data-e="stroke" pathLength="1" d="M1266 404 C1322 444 1312 500 1240 530" />
			<path data-e="stroke" pathLength="1" d="M1240 530 L1258 514 M1240 530 L1262 534" />
			<path data-e="stroke" pathLength="1" d="M584 972 C604 974 616 964 622 950" />
			<path data-e="stroke" pathLength="1" d="M622 950 L612 958 M622 950 L626 962" />
		</svg>
		<p class="note n-snap" data-e="note">Snap it,<br />we name it</p>
		<p class="note n-free" data-e="note">Zero cost</p>

		<div class="cta" data-e="cta">
			<a class="make" href={APK_URL} download={APK_FILENAME}>
				<Icon name="download" size={18} /> Get the app
			</a>
		</div>
	</div>
</section>

<style>
	.hero {
		background: var(--bone);
		overflow: hidden;
	}
	.frame {
		position: relative;
		width: calc(var(--u) * 1440);
		height: calc(var(--u) * 1000);
		margin-inline: auto;
	}
	.frame > * {
		position: absolute;
	}

	/* Top bar */
	.top {
		inset: 0 0 auto 0;
		height: calc(var(--u) * 98);
	}
	.brand {
		position: absolute;
		left: calc(var(--u) * 37);
		top: calc(var(--u) * 36);
		display: flex;
		align-items: center;
		gap: calc(var(--u) * 8);
		font-family: var(--display);
		font-weight: 700;
		font-size: calc(var(--u) * 21);
		letter-spacing: 0.01em;
	}
	.brand img {
		width: calc(var(--u) * 14);
		height: auto;
	}
	.links {
		position: absolute;
		left: calc(var(--u) * 505);
		top: calc(var(--u) * 38);
		display: flex;
		gap: calc(var(--u) * 31);
		font-size: calc(var(--u) * 16.4);
		color: var(--ink);
	}
	.links a {
		position: relative;
	}
	.links a::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -4px;
		height: 1.5px;
		background: var(--forest);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.3s var(--ease-out);
	}
	.links a:hover::after {
		transform: scaleX(1);
	}
	.pills {
		position: absolute;
		right: calc(var(--u) * 39);
		top: calc(var(--u) * 29);
		display: flex;
		gap: calc(var(--u) * 8);
	}
	.pill {
		height: calc(var(--u) * 40);
		min-width: calc(var(--u) * 92);
		padding: 0 calc(var(--u) * 18);
		border-radius: var(--radius);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: calc(var(--u) * 6);
		font-size: calc(var(--u) * 15);
		font-weight: 500;
		transition:
			transform 0.2s var(--ease-out),
			background 0.2s;
	}
	.pill:hover {
		transform: translateY(-1px);
	}
	.pill--light {
		background: #fff;
		box-shadow: 0 0 0 1px var(--ink-12);
	}
	.pill--dark {
		background: var(--forest);
		color: #fff;
	}
	.pill--dark:hover {
		background: var(--forest-mid);
	}

	h1 {
		left: 0;
		right: 0;
		top: calc(var(--u) * 140);
		text-align: center;
		font-size: calc(var(--u) * 76);
		line-height: calc(var(--u) * 88);
		color: var(--ink);
		letter-spacing: 0.01em;
	}
	h1 span {
		display: block;
	}
	h1 .l2 {
		color: var(--forest);
	}

	.sub {
		left: 0;
		right: 0;
		top: calc(var(--u) * 340);
		text-align: center;
		font-size: calc(var(--u) * 20.8);
		line-height: calc(var(--u) * 32);
		color: var(--ink-55);
	}

	/* Full window width, centred on the frame. */
	.arc-band {
		top: 0;
		bottom: 0;
		left: calc((var(--u) * 1440 - 100vw) / 2);
		width: 100vw;
		pointer-events: none;
	}

	.doodles {
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		fill: none;
		stroke: var(--forest);
		stroke-width: 2.4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.doodles path {
		stroke-dasharray: 1;
	}
	.slash path {
		stroke-width: 4;
	}

	.note {
		font-size: calc(var(--u) * 34);
	}
	.n-snap {
		left: calc(var(--u) * 1212);
		top: calc(var(--u) * 310);
		transform: rotate(16deg);
		transform-origin: left top;
		text-align: center;
	}
	.n-free {
		left: calc(var(--u) * 470);
		top: calc(var(--u) * 937);
		transform: rotate(-12deg);
		font-size: calc(var(--u) * 32);
	}

	.cta {
		left: calc(var(--u) * 626);
		top: calc(var(--u) * 901);
		width: calc(var(--u) * 190);
		height: calc(var(--u) * 74);
		border-radius: calc(var(--radius) + var(--u) * 8);
		border: 1.5px dashed var(--forest);
		display: grid;
		place-items: center;
	}
	.make {
		width: calc(var(--u) * 172);
		height: calc(var(--u) * 58);
		border-radius: var(--radius);
		background: var(--forest);
		color: #fff;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: calc(var(--u) * 8);
		font-size: calc(var(--u) * 17);
		font-weight: 500;
		transition:
			transform 0.25s var(--ease-out),
			background 0.2s;
	}
	.make:hover {
		background: var(--forest-mid);
		transform: scale(1.03);
	}
	.make :global(svg) {
		width: calc(var(--u) * 18);
		height: calc(var(--u) * 18);
	}

	/* Hidden until the entrance runs (only when JS is on: see app.html). */
	:global(.js) .hero:not(:global(.settled)) [data-e] {
		opacity: 0;
	}
	:global(.js) .hero:not(:global(.settled)) [data-e='stroke'] {
		opacity: 1;
		stroke-dashoffset: 1;
	}

	/* ── phones ─────────────────────────────────────────────────────── */
	@media (max-width: 820px) {
		.hero {
			--u: 1px;
		}
		.frame {
			width: 100%;
			height: auto;
			display: flex;
			flex-direction: column;
			align-items: center;
			padding: 18px 0 36px;
		}
		.frame > * {
			position: relative;
		}
		.top {
			width: 100%;
			height: 48px;
			padding: 0 18px;
			display: flex;
			align-items: center;
			justify-content: space-between;
		}
		.brand,
		.pills {
			position: static;
		}
		.brand {
			font-size: 19px;
		}
		.links,
		.pill--light,
		.doodles,
		.n-snap {
			display: none;
		}
		.pill {
			height: 38px;
			font-size: 14px;
		}
		h1 {
			top: auto;
			margin-top: 28px;
			padding: 0 16px;
			font-size: clamp(30px, 8.4vw, 48px);
			line-height: 1.04;
		}
		.sub {
			top: auto;
			margin-top: 14px;
			padding: 0 22px;
			font-size: 16px;
			line-height: 1.55;
			max-width: 34ch;
		}
		.sub br.d {
			display: none;
		}
		.arc-band {
			inset: auto;
			width: 100%;
			height: 250px;
			margin-top: 26px;
		}
		.cta {
			left: auto;
			top: auto;
			margin-top: 26px;
			width: 190px;
			height: 74px;
		}
		.make {
			width: 172px;
			height: 58px;
			font-size: 16px;
			gap: 8px;
		}
		.make :global(svg) {
			width: 18px;
			height: 18px;
		}
		.n-free {
			left: auto;
			top: auto;
			margin-top: 10px;
			font-size: 28px;
			transform: rotate(-4deg);
		}
	}
</style>
