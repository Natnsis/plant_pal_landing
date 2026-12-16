<script lang="ts">
	// A phone frame around one or more real app screens (static/screens).
	// With several, the one at `index` shows and the others cross-fade out.
	import { base } from '$app/paths';

	let {
		screens,
		index = 0,
		alt = ''
	}: { screens: string[]; index?: number; alt?: string } = $props();
</script>

<div class="phone">
	<div class="screen">
		{#each screens as s, i (s)}
			<img
				src="{base}/screens/{s}.webp"
				alt={i === index ? alt : ''}
				class:on={i === index}
				width="270"
				height="584"
				loading="lazy"
				draggable="false"
			/>
		{/each}
	</div>
</div>

<style>
	.phone {
		width: 100%;
		max-width: var(--phone);
		aspect-ratio: 390 / 844;
		padding: 12px;
		border-radius: 54px;
		background: #121611;
		box-shadow:
			0 1px 0 1px rgba(255, 255, 255, 0.08) inset,
			var(--shadow-card);
	}
	.screen {
		position: relative;
		height: 100%;
		border-radius: 43px;
		overflow: hidden;
		background: #e9e7dc;
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top;
		opacity: 0;
		transform: scale(1.04);
		transition:
			opacity 0.6s var(--ease-out),
			transform 0.9s var(--ease-out);
	}
	img.on {
		opacity: 1;
		transform: none;
	}
</style>
