<script lang="ts">
	// Curved card carousel, like looking at the inside of a cylinder.
	// Cards drift right → left, follow a drag 1:1, coast with momentum
	// after release, then the slow drift carries on. All geometry is in
	// "units" (u). By default the host is W units wide; pass `unit` (px per
	// unit) to keep the hero's scale and let the row span any width.
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import Icon from './Icon.svelte';

	// Without `cy` the row centres itself in the host's height.
	let { W = 1440, cy, unit }: { W?: number; cy?: number; unit?: () => number } = $props();

	type Card = {
		src: string;
		kind: 'photo' | 'cut' | 'screen';
		chip: string;
		icon: 'scan' | 'droplet' | 'leaf' | 'pulse' | 'sparkles' | 'flame' | 'bell' | 'check';
		bg?: string;
		pos?: string;
		scan?: boolean;
	};

	const sage = 'linear-gradient(170deg,#cfe2bf,#a9c79a)';
	const cards: Card[] = [
		{ src: 'plants/welcome_bg.webp', kind: 'photo', chip: 'Monstera · 94% match', icon: 'scan', scan: true, pos: '50% 30%' },
		{ src: 'plants/monstera.webp', kind: 'cut', chip: 'Water in 2 days', icon: 'droplet', bg: sage },
		{ src: 'plants/auth_bg.webp', kind: 'photo', chip: 'New leaf spotted', icon: 'leaf', pos: '50% 35%' },
		{ src: 'plants/pothos.webp', kind: 'cut', chip: 'Health 80', icon: 'pulse', bg: 'linear-gradient(170deg,#e5efd6,#c4dcae)' },
		{ src: 'plants/sick_monstera.webp', kind: 'photo', chip: 'Overwatering · 3 fixes', icon: 'sparkles', pos: '30% 30%' },
		{ src: 'plants/snake_plant.webp', kind: 'cut', chip: 'Low light is fine', icon: 'leaf', bg: 'linear-gradient(170deg,#1d6a47,#08482d)' },
		{ src: 'plants/auth_form_bg.webp', kind: 'photo', chip: '12-day streak', icon: 'flame', pos: '50% 45%' },
		{ src: 'plants/bird_of_paradise.webp', kind: 'cut', chip: 'Mist at 9:00', icon: 'bell', bg: 'linear-gradient(170deg,#dcefb8,#b9e08f)' },
		{ src: 'screens/result.webp', kind: 'screen', chip: 'Care plan ready', icon: 'check', pos: '50% 0%' },
		{ src: 'plants/monstera_tall.webp', kind: 'cut', chip: 'Bright, indirect light', icon: 'sparkles', bg: sage }
	];
	// Two laps of the set, so a wide screen never sees the loop's seam.
	const row = [...cards, ...cards];

	let host: HTMLDivElement;
	const els: HTMLDivElement[] = [];
	let grabbing = $state(false);

	/** Rounded quad through p (TL, TR, BR, BL) with corner radius r, as an SVG path. */
	function quad(p: [number, number][], r: number) {
		const n = p.length;
		let d = '';
		for (let i = 0; i < n; i++) {
			const [x, y] = p[i];
			const [px, py] = p[(i + n - 1) % n];
			const [nx, ny] = p[(i + 1) % n];
			const lp = Math.hypot(px - x, py - y), ln = Math.hypot(nx - x, ny - y);
			const a = [x + ((px - x) / lp) * r, y + ((py - y) / lp) * r];
			const b = [x + ((nx - x) / ln) * r, y + ((ny - y) / ln) * r];
			d += `${i ? 'L' : 'M'}${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
		}
		return d + 'Z';
	}

	onMount(() => {
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const N = row.length;
		const PITCH = 196;
		const LOOP = N * PITCH;
		const AUTO = reduced ? 0 : 50; // u per second

		let s = 0; // scroll offset in u
		let v = 0; // extra velocity from a fling, u/s
		let drag: { x: number; t: number } | null = null;

		function layout() {
			const u = unit ? unit() : host.clientWidth / W;
			const Wu = host.clientWidth / u;
			const C = Wu / 2;
			const R = Math.max(706, C - 14);
			const mid = cy ?? host.clientHeight / u / 2 + 8;
			host.style.setProperty('--uu', `${u}px`);
			for (let i = 0; i < N; i++) {
				const el = els[i];
				let t = (((i * PITCH - s) % LOOP) + LOOP) % LOOP;
				if (t >= LOOP / 2) t -= LOOP;
				const x = C + t * (1 + 0.083 * (t / R) ** 2);
				const d = Math.abs(x - C) / R;
				const w = 170 + 48 * d * d;
				const xl = x - w / 2, xr = x + w / 2;
				if (xr < -40 || xl > Wu + 40) {
					el.style.visibility = 'hidden';
					continue;
				}
				const hl = 280 + 92 * (Math.abs(xl - C) / R) ** 2.6;
				const hr = 280 + 92 * (Math.abs(xr - C) / R) ** 2.6;
				const H = Math.max(hl, hr);
				const yc = mid - 12 * d * d;
				const pts: [number, number][] = [
					[0, ((H - hl) / 2) * u],
					[w * u, ((H - hr) / 2) * u],
					[w * u, ((H + hr) / 2) * u],
					[0, ((H + hl) / 2) * u]
				];
				el.style.visibility = 'visible';
				el.style.width = `${w * u}px`;
				el.style.height = `${H * u}px`;
				el.style.transform = `translate(${xl * u}px, ${(yc - H / 2) * u}px)`;
				el.style.clipPath = `path('${quad(pts, 10 * u)}')`;
				// Lift the chip off the slanted bottom edge.
				el.style.setProperty('--slack', `${((H - Math.min(hl, hr)) / 2) * u}px`);
			}
		}

		// One long-running Web Animations clock drives the scroll, so the
		// motion is time-based rather than frame-based.
		const clock = document.documentElement.animate([], { duration: 1e9 });
		let prev = Number(clock.currentTime ?? 0);
		let raf = 0;
		function frame() {
			const now = Number(clock.currentTime ?? 0);
			const dt = Math.min((now - prev) / 1000, 0.05);
			prev = now;
			if (!drag) {
				s += (AUTO + v) * dt;
				v *= Math.pow(0.05, dt); // loses ~95% of its speed each second
			}
			layout();
			raf = requestAnimationFrame(frame);
		}
		raf = requestAnimationFrame(frame);

		const down = (e: PointerEvent) => {
			drag = { x: e.clientX, t: performance.now() };
			v = 0;
			grabbing = true;
			(e.target as Element).setPointerCapture(e.pointerId);
		};
		const move = (e: PointerEvent) => {
			if (!drag) return;
			const u = host.clientWidth / W;
			const now = performance.now();
			const dx = (e.clientX - drag.x) / u;
			const dt = Math.max((now - drag.t) / 1000, 0.001);
			s -= dx;
			v = v * 0.4 + (-dx / dt) * 0.6;
			drag = { x: e.clientX, t: now };
		};
		const up = () => {
			if (!drag) return;
			if (performance.now() - drag.t > 80) v = 0; // held still before letting go
			drag = null;
			grabbing = false;
		};
		host.addEventListener('pointerdown', down);
		host.addEventListener('pointermove', move);
		host.addEventListener('pointerup', up);
		host.addEventListener('pointercancel', up);

		return () => {
			cancelAnimationFrame(raf);
			clock.cancel();
			host.removeEventListener('pointerdown', down);
			host.removeEventListener('pointermove', move);
			host.removeEventListener('pointerup', up);
			host.removeEventListener('pointercancel', up);
		};
	});
</script>

<div class="arc" class:grabbing bind:this={host} aria-hidden="true">
	{#each row as c, i (i)}
		<div class="card {c.kind}" bind:this={els[i]} style:--bg={c.bg} style:--i={i}>
			<img
				src="{base}/{c.src}"
				alt=""
				draggable="false"
				style:object-position={c.pos}
				onload={(e) => (e.currentTarget as HTMLElement).classList.add('ready')}
			/>
			{#if c.scan}<span class="corners"></span>{/if}
			{#if c.kind !== 'screen'}
				<span class="play"><Icon name={c.icon} size={15} stroke={2} /></span>
				<span class="chip">{c.chip}</span>
			{/if}
		</div>
	{/each}
</div>

<style>
	.arc {
		position: absolute;
		inset: 0;
		overflow: hidden;
		/* Only the cards catch the pointer, so text over the row stays usable. */
		pointer-events: none;
		cursor: grab;
		touch-action: pan-y;
		user-select: none;
		-webkit-user-select: none;
	}
	.arc.grabbing {
		cursor: grabbing;
	}
	.card {
		position: absolute;
		left: 0;
		top: 0;
		visibility: hidden;
		pointer-events: auto;
		cursor: inherit;
		background: var(--bg, #a9c79a);
		will-change: transform, clip-path;
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0;
		transition: opacity 0.6s ease;
		pointer-events: none;
	}
	img:global(.ready) {
		opacity: 1;
	}
	/* Photos: a slow push-in, each card on its own timing. */
	.photo img {
		animation: drift calc(9s + var(--i) * 0.7s) ease-in-out calc(var(--i) * -1.3s) infinite alternate;
	}
	.screen img {
		animation: scroll-ui 12s ease-in-out infinite alternate;
		object-fit: cover;
	}
	/* Cut-out plants sway from the pot. */
	.cut img {
		inset: auto 0 0 0;
		height: 88%;
		object-fit: contain;
		object-position: 50% 100%;
		transform-origin: 50% 100%;
		animation: sway calc(5s + var(--i) * 0.45s) ease-in-out calc(var(--i) * -0.9s) infinite;
	}
	@keyframes drift {
		from {
			transform: scale(1.06) translate(-2%, 1.5%);
		}
		to {
			transform: scale(1.2) translate(2%, -2%);
		}
	}
	@keyframes sway {
		0%,
		100% {
			transform: rotate(-2.2deg);
		}
		50% {
			transform: rotate(2.4deg);
		}
	}
	@keyframes scroll-ui {
		from {
			object-position: 50% 0%;
		}
		to {
			object-position: 50% 70%;
		}
	}
	/* Keeps the chip readable over busy photos. */
	.photo::after {
		content: '';
		position: absolute;
		inset: 55% 0 0 0;
		background: linear-gradient(transparent, rgba(0, 0, 0, 0.45));
		pointer-events: none;
	}
	.corners {
		position: absolute;
		inset: 22% 16% 34%;
		border-radius: calc(var(--uu) * 14);
		background:
			linear-gradient(#fff, #fff) top left / calc(var(--uu) * 26) 3px no-repeat,
			linear-gradient(#fff, #fff) top left / 3px calc(var(--uu) * 26) no-repeat,
			linear-gradient(#fff, #fff) top right / calc(var(--uu) * 26) 3px no-repeat,
			linear-gradient(#fff, #fff) top right / 3px calc(var(--uu) * 26) no-repeat,
			linear-gradient(#fff, #fff) bottom left / calc(var(--uu) * 26) 3px no-repeat,
			linear-gradient(#fff, #fff) bottom left / 3px calc(var(--uu) * 26) no-repeat,
			linear-gradient(#fff, #fff) bottom right / calc(var(--uu) * 26) 3px no-repeat,
			linear-gradient(#fff, #fff) bottom right / 3px calc(var(--uu) * 26) no-repeat;
		animation: pulse 2.4s ease-in-out infinite;
	}
	@keyframes pulse {
		50% {
			transform: scale(0.94);
			opacity: 0.75;
		}
	}
	.play {
		position: absolute;
		z-index: 1;
		left: calc(var(--uu) * 12);
		bottom: calc(var(--slack, 0px) + var(--uu) * 12);
		width: calc(var(--uu) * 34);
		height: calc(var(--uu) * 34);
		border-radius: 50%;
		display: grid;
		place-items: center;
		color: #fff;
		background: rgba(255, 255, 255, 0.28);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
	}
	.play :global(svg) {
		width: calc(var(--uu) * 15);
		height: calc(var(--uu) * 15);
	}
	.chip {
		position: absolute;
		z-index: 1;
		left: calc(var(--uu) * 52);
		right: calc(var(--uu) * 8);
		bottom: calc(var(--slack, 0px) + var(--uu) * 16);
		font-size: calc(var(--uu) * 12.5);
		font-weight: 500;
		line-height: 1.2;
		color: #fff;
		text-shadow: 0 1px 6px rgba(0, 0, 0, 0.35);
	}
	.cut .chip,
	.cut .play {
		color: var(--forest);
		text-shadow: none;
	}
	.cut .play {
		background: rgba(255, 255, 255, 0.55);
	}
	.card:nth-child(6) .chip,
	.card:nth-child(6) .play {
		color: #fff;
	}
	.card:nth-child(6) .play {
		background: rgba(255, 255, 255, 0.18);
	}
	@media (prefers-reduced-motion: reduce) {
		img {
			animation: none !important;
		}
	}
</style>
