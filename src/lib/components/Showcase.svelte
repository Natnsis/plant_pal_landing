<script lang="ts">
	// Two stories told with real app screens. The scan story fans three
	// phones apart as it scrolls through the viewport; the community story
	// floats notifications in around the feed.
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';
	import PhoneShot from './PhoneShot.svelte';
	import { reveal } from '$lib/reveal';

	let fan: HTMLElement;
	let spread = $state(0); // 0 = stacked, 1 = fanned out

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			spread = 1;
			return;
		}
		let raf = 0;
		const update = () => {
			raf = 0;
			const r = fan.getBoundingClientRect();
			// Fans out as the block travels from the bottom to the middle.
			const t = (innerHeight - r.top) / (innerHeight * 0.75);
			spread = Math.max(0, Math.min(1, t));
		};
		const onScroll = () => (raf ||= requestAnimationFrame(update));
		update();
		addEventListener('scroll', onScroll, { passive: true });
		return () => removeEventListener('scroll', onScroll);
	});

	const pings = [
		{ icon: 'users', text: 'Hanna commented on your pothos', at: 'left' },
		{ icon: 'star', text: '12 people liked your post', at: 'right' },
		{ icon: 'check', text: 'Marked as the answer', at: 'left low' }
	] as const;
</script>

<section id="showcase" class="section showcase">
	<div class="wrap">
		<div class="row" use:reveal>
			<div class="text">
				<span class="eyebrow" data-reveal><Icon name="scan" size={14} /> Scan → care plan</span>
				<h2 data-reveal style="--d:.08s">Meet a plant once. Care for it forever.</h2>
				<p class="lede" data-reveal style="--d:.16s">
					One scan gives you the species, its light and water needs, pet safety and a
					repeating schedule, ready before you’ve put the pot down.
				</p>
				<ul class="ticks">
					{#each ['Works from the camera or your gallery', 'Change any task’s rhythm', 'Growth photos and a diary built in'] as t, i (t)}
						<li data-reveal style="--d:{0.24 + i * 0.07}s"><Icon name="check" size={18} /> {t}</li>
					{/each}
				</ul>
			</div>

			<div class="fan" bind:this={fan} style:--s={spread}>
				<div class="p p1"><PhoneShot screens={['plants']} alt="Your plants in PlantPal" /></div>
				<div class="p p3"><PhoneShot screens={['detail']} alt="A plant’s care page" /></div>
				<div class="p p2"><PhoneShot screens={['result']} alt="A scan result" /></div>
				<p class="note n1">94% sure<br />it's a monstera</p>
				<p class="note n2">care plan,<br />done for you</p>
			</div>
		</div>

		<div class="row reverse" use:reveal>
			<div class="text">
				<span class="eyebrow" data-reveal><Icon name="users" size={14} /> Not alone with it</span>
				<h2 data-reveal style="--d:.08s">The garden gets easier together.</h2>
				<p class="lede" data-reveal style="--d:.16s">
					Post a leaf that’s misbehaving and the community weighs in. Every reply and like
					comes back as a notification that opens the thread.
				</p>
				<ul class="ticks">
					{#each ['Ask, show off, or share a tip', 'Replies and likes reach your inbox', 'Tap a notification to open the thread'] as t, i (t)}
						<li data-reveal style="--d:{0.24 + i * 0.07}s"><Icon name="check" size={18} /> {t}</li>
					{/each}
				</ul>
			</div>

			<div class="feed" data-reveal style="--d:.1s">
				<div class="halo"></div>
				<PhoneShot screens={['feed']} alt="The PlantPal community feed" />
				{#each pings as p, i (p.text)}
					<div class="ping {p.at}" style="--d:{0.5 + i * 0.35}s">
						<span><Icon name={p.icon} size={18} /></span>
						{p.text}
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.showcase {
		background: linear-gradient(180deg, var(--bone), var(--field));
		overflow: hidden;
	}
	.row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: max(32px, calc(var(--u) * 72));
		align-items: center;
	}
	.row + .row {
		margin-top: max(72px, calc(var(--u) * 140));
	}
	.reverse .text {
		order: 2;
	}
	.text {
		display: flex;
		flex-direction: column;
		gap: 24px;
		align-items: flex-start;
	}
	h2 {
		font-size: var(--h2-split);
	}
	.ticks {
		list-style: none;
		margin: 4px 0 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 12px;
		font-size: var(--body);
	}
	.ticks li {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.ticks :global(svg) {
		color: var(--forest);
		flex: none;
	}

	/* Three phones that fan out with --s (0 → 1). */
	.fan {
		position: relative;
		height: max(560px, calc(var(--u) * 760));
	}
	.p {
		position: absolute;
		left: 50%;
		top: 50%;
		width: max(220px, calc(var(--u) * 320));
		translate: -50% -50%;
		transition: transform 0.12s linear;
	}
	.p1 {
		transform: translateX(calc(var(--s) * -46%)) rotate(calc(var(--s) * -9deg)) scale(0.88);
		z-index: 1;
	}
	.p3 {
		transform: translateX(calc(var(--s) * 46%)) rotate(calc(var(--s) * 9deg)) scale(0.88);
		z-index: 1;
	}
	.p2 {
		z-index: 2;
		transform: translateY(calc((1 - var(--s)) * 20px));
	}
	.fan .note {
		position: absolute;
		font-size: var(--note-size);
		opacity: var(--s);
		z-index: 3;
	}
	.n1 {
		left: -2%;
		top: 4%;
		transform: rotate(-8deg);
	}
	.n2 {
		right: -2%;
		bottom: 6%;
		transform: rotate(7deg);
		text-align: right;
	}

	.feed {
		position: relative;
		display: grid;
		place-items: center;
		min-height: max(560px, calc(var(--u) * 780));
	}
	.feed :global(.phone) {
		position: relative;
		max-width: var(--phone);
	}
	.halo {
		position: absolute;
		width: 80%;
		aspect-ratio: 1;
		border-radius: 50%;
		background: radial-gradient(circle at 35% 35%, var(--mint), #c3d8a9 72%);
	}
	.ping {
		position: absolute;
		z-index: 2;
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 10px 14px 10px 10px;
		border-radius: var(--radius);
		background: #fff;
		box-shadow: var(--shadow-soft);
		font-size: max(13.5px, calc(var(--u) * 15.5));
		font-weight: 500;
		max-width: 290px;
		opacity: 0;
		transform: translateY(16px) scale(0.94);
		transition:
			opacity 0.6s var(--ease-out) var(--d),
			transform 0.7s var(--ease-out) var(--d);
	}
	.ping span {
		flex: none;
		width: 36px;
		height: 36px;
		border-radius: var(--radius-sm);
		display: grid;
		place-items: center;
		background: var(--mint);
		color: var(--forest);
	}
	.feed:global(.in) .ping {
		opacity: 1;
		transform: none;
		animation: bob 5s ease-in-out calc(var(--d) + 0.8s) infinite;
	}
	@keyframes bob {
		50% {
			transform: translateY(-6px);
		}
	}
	.ping.left {
		left: 0;
		top: 16%;
	}
	.ping.right {
		right: 0;
		top: 42%;
	}
	.ping.low {
		top: auto;
		bottom: 14%;
		left: 4%;
	}

	@media (max-width: 900px) {
		.row,
		.row.reverse {
			grid-template-columns: 1fr;
			gap: 24px;
		}
		.reverse .text {
			order: 0;
		}
		.fan {
			height: 520px;
		}
		.p {
			width: 230px;
		}
		.fan .note {
			font-size: 22px;
		}
		.feed {
			min-height: 520px;
		}
		.feed :global(.phone) {
			max-width: 260px;
		}
		.ping {
			font-size: 12.5px;
			max-width: 190px;
		}
	}
</style>
