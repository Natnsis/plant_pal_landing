<script lang="ts">
	// Feature list beside a phone: the active feature opens up and the phone
	// cross-fades to its real screen. Advances on its own until someone
	// points at a feature.
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';
	import PhoneShot from './PhoneShot.svelte';
	import { reveal } from '$lib/reveal';

	const features = [
		{
			icon: 'scan',
			screen: 'result',
			title: 'Scan & identify',
			body: 'Point your camera at any plant. PlantPal names the species and loads its care profile in seconds.'
		},
		{
			icon: 'pulse',
			screen: 'doctor',
			title: 'AI plant doctor',
			body: 'Photograph the yellow leaf. Get a likely cause and a fix you can actually follow, step by step.'
		},
		{
			icon: 'bell',
			screen: 'schedule',
			title: 'Smart reminders',
			body: 'Watering, misting, feeding and rotating, scheduled from each plant’s real needs and sent when you want them.'
		},
		{
			icon: 'chart',
			screen: 'home',
			title: 'Garden health',
			body: 'One score for your whole collection, so you see a slump before a plant does.'
		},
		{
			icon: 'book',
			screen: 'diary',
			title: 'Diary & streaks',
			body: 'Jot new leaves and brown tips, keep a care streak going, and look back on how each plant grew.'
		},
		{
			icon: 'users',
			screen: 'feed',
			title: 'A community that helps',
			body: 'Share wins and ask questions. Replies and likes land straight in your notifications.'
		}
	] as const;

	let active = $state(0);
	let paused = $state(false);

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const t = setInterval(() => {
			if (!paused) active = (active + 1) % features.length;
		}, 4200);
		return () => clearInterval(t);
	});

	function pick(i: number) {
		active = i;
		paused = true;
	}
</script>

<section id="features" class="section" use:reveal>
	<div class="wrap">
		<div class="head">
			<span class="eyebrow" data-reveal><Icon name="sparkles" size={14} /> What it does</span>
			<h2 data-reveal style="--d:.08s">Everything a plant needs,<br />in one calm app.</h2>
			<p class="note aside" data-reveal style="--d:.2s">no spreadsheets,<br />no guesswork</p>
		</div>

		<div class="body">
			<ol class="list" onmouseleave={() => (paused = false)}>
				{#each features as f, i (f.title)}
					<li data-reveal style="--d:{0.06 * i}s">
						<button
							class:on={active === i}
							onclick={() => pick(i)}
							onmouseenter={() => pick(i)}
							aria-expanded={active === i}
						>
							<span class="num">0{i + 1}</span>
							<span class="chip"><Icon name={f.icon} size={24} /></span>
							<span class="title">{f.title}</span>
							<span class="more"><span>{f.body}</span></span>
							{#if active === i && !paused}<span class="bar"></span>{/if}
						</button>
					</li>
				{/each}
			</ol>

			<div class="stage" data-reveal style="--d:.15s">
				<div class="halo"></div>
				<PhoneShot
					screens={features.map((f) => f.screen)}
					index={active}
					alt="PlantPal: {features[active].title}"
				/>
			</div>
		</div>
	</div>
</section>

<style>
	.head {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 16px;
		margin-bottom: max(36px, calc(var(--u) * 64));
		align-items: flex-start;
	}
	h2 {
		font-size: var(--h2);
	}
	.aside {
		position: absolute;
		right: 4%;
		top: 30%;
		font-size: var(--note-size);
		transform: rotate(-6deg);
		text-align: center;
	}
	.body {
		display: grid;
		grid-template-columns: 1.1fr 0.9fr;
		gap: clamp(28px, 5vw, 72px);
		align-items: center;
	}
	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--ink-12);
	}
	.list li {
		border-bottom: 1px solid var(--ink-12);
	}
	button {
		position: relative;
		width: 100%;
		display: grid;
		grid-template-columns: 40px max(44px, calc(var(--u) * 52)) 1fr;
		grid-template-rows: auto 0fr;
		column-gap: 18px;
		align-items: center;
		padding: max(16px, calc(var(--u) * 22)) 4px;
		background: none;
		border: 0;
		font: inherit;
		color: inherit;
		text-align: left;
		cursor: pointer;
		transition: grid-template-rows 0.5s var(--ease-out);
	}
	button.on {
		grid-template-rows: auto 1fr;
	}
	.num {
		font-size: 15px;
		color: var(--ink-55);
		font-variant-numeric: tabular-nums;
	}
	.chip {
		width: max(44px, calc(var(--u) * 52));
		height: max(44px, calc(var(--u) * 52));
		border-radius: var(--radius);
		background: var(--pale1);
		color: var(--forest);
		display: grid;
		place-items: center;
		transition:
			background 0.3s,
			color 0.3s,
			transform 0.4s var(--ease-out);
	}
	button.on .chip {
		background: var(--forest);
		color: var(--lime);
		transform: rotate(-6deg);
	}
	.title {
		font-family: var(--display);
		font-size: max(18px, calc(var(--u) * 24));
		font-weight: 700;
		letter-spacing: 0.02em;
		text-transform: uppercase;
		color: var(--ink-55);
		transition: color 0.3s;
	}
	button.on .title,
	button:hover .title {
		color: var(--ink);
	}
	.more {
		grid-column: 3;
		overflow: hidden;
		min-height: 0;
	}
	.more span {
		display: block;
		padding-top: 8px;
		max-width: 44ch;
		font-size: var(--body);
		line-height: 1.55;
		color: var(--ink-55);
		opacity: 0;
		transform: translateY(-6px);
		transition:
			opacity 0.4s,
			transform 0.5s var(--ease-out);
	}
	button.on .more span {
		opacity: 1;
		transform: none;
	}
	/* Countdown to the next feature. */
	.bar {
		position: absolute;
		left: 0;
		bottom: -1px;
		height: 2px;
		width: 100%;
		background: var(--forest);
		transform-origin: left;
		animation: fill 4.2s linear;
	}
	@keyframes fill {
		from {
			transform: scaleX(0);
		}
	}

	.stage {
		position: relative;
		display: grid;
		place-items: center;
		padding-block: 24px;
	}
	.halo {
		position: absolute;
		width: 88%;
		aspect-ratio: 1;
		border-radius: 50%;
		background: radial-gradient(circle at 40% 35%, var(--mint), #c3d8a9 70%);
		animation: breathe 7s ease-in-out infinite;
	}
	@keyframes breathe {
		50% {
			transform: scale(1.06) rotate(8deg);
			border-radius: 46% 54% 50% 50%;
		}
	}
	.stage :global(.phone) {
		position: relative;
	}

	@media (max-width: 900px) {
		.body {
			grid-template-columns: 1fr;
		}
		.stage {
			order: -1;
		}
		.stage :global(.phone) {
			max-width: 280px;
		}
		.aside {
			display: none;
		}
	}
</style>
