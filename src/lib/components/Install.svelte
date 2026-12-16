<script lang="ts">
	import Icon from './Icon.svelte';
	import { base } from '$app/paths';
	import { reveal } from '$lib/reveal';
	import {
		APK_URL,
		APK_FILENAME,
		GITHUB_URL,
		RELEASE_PAGE,
		APP_VERSION,
		APK_SIZE,
		MIN_ANDROID
	} from '$lib/config';

	const steps = [
		{
			title: 'Download the APK',
			body: `Tap the button above on your Android phone (it comes from the <a href="${RELEASE_PAGE}" target="_blank" rel="noopener">GitHub release</a>). You’ll get an <code>.apk</code> file in your Downloads.`
		},
		{
			title: 'Open the file',
			body: 'Tap the download notification, or open it from your Files / Downloads app.'
		},
		{
			title: 'Allow installs from this source',
			body: 'The first time, Android asks permission for your browser or file manager to install apps. Tap <b>Settings</b> → toggle <b>Allow from this source</b> → go back.'
		},
		{
			title: 'Get past Play Protect',
			body: 'Play Protect scans apps from outside the Play Store and shows a warning by default. On the “unsafe app” or “app not scanned” dialog, tap <b>More details</b> → <b>Install anyway</b> (or <b>Install without scanning</b>).',
			warn: true
		},
		{
			title: 'Open PlantPal',
			body: 'Launch it from your app drawer, create an account, and scan your first plant.'
		}
	];
</script>

<section id="install" class="section install">
	<div class="wrap grid" use:reveal>
		<aside class="side">
			<div class="head">
				<span class="eyebrow" data-reveal><Icon name="download" size={14} /> Get the app</span>
				<h2 data-reveal style="--d:.08s">Install in about<br />a minute.</h2>
				<p class="lede" data-reveal style="--d:.16s">
					PlantPal isn’t on the Play Store yet, so you install the APK straight from the
					project’s GitHub release, the same build anyone can rebuild from source.
				</p>
			</div>

			<div class="dl" data-reveal style="--d:.24s">
				<img class="pot" src="{base}/plants/snake_plant.webp" alt="" width="181" height="426" />
				<b>PlantPal for Android</b>
				<span>v{APP_VERSION} · {APK_SIZE} · {MIN_ANDROID}</span>
				<a class="btn btn--primary" href={APK_URL} download={APK_FILENAME}>
					<Icon name="download" size={17} /> Download APK
				</a>
				<p class="note">safe, just not<br />on the Play Store</p>
			</div>
		</aside>

		<div class="track">
			<ol class="steps">
				{#each steps as s, i (s.title)}
					<li class:warn={s.warn} data-reveal style="--d:{0.1 + i * 0.12}s">
						<span class="num">{i + 1}</span>
						<div class="body">
							<b>{s.title}</b>
							{#if s.warn}
								<span class="badge"><Icon name="shield" size={13} /> Expected warning</span>
							{/if}
							<!-- eslint-disable-next-line svelte/no-at-html-tags -->
							<p>{@html s.body}</p>
						</div>
					</li>
				{/each}
			</ol>

			<div class="foot" data-reveal style="--d:.7s">
				<Icon name="github" size={16} />
				<p>
					Rather build it from source? Clone the repo and run
					<code>flutter build apk --release</code>. Everything you need is in
					<a href={GITHUB_URL} target="_blank" rel="noopener">the app repo</a>.
				</p>
			</div>
		</div>
	</div>
</section>


<style>
	.install {
		background: var(--field);
	}
	.grid {
		display: grid;
		grid-template-columns: 0.9fr 1.1fr;
		gap: clamp(32px, 6vw, 88px);
		align-items: start;
	}
	.side {
		position: sticky;
		top: 110px;
		display: flex;
		flex-direction: column;
		gap: 28px;
	}
	.head {
		display: flex;
		flex-direction: column;
		gap: 16px;
		align-items: flex-start;
	}
	h2 {
		font-size: var(--h2-split);
	}

	.dl {
		position: relative;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 4px;
		padding: max(24px, calc(var(--u) * 40));
		padding-right: 40%;
		border-radius: var(--radius-lg);
		background: var(--mint);
		min-height: 280px;
	}
	.dl b {
		font-family: var(--display);
		font-size: max(20px, calc(var(--u) * 26));
		letter-spacing: 0.02em;
		text-transform: uppercase;
	}
	.dl span {
		font-size: 16px;
		color: var(--ink-55);
		font-weight: 500;
		margin-bottom: 16px;
	}
	.pot {
		position: absolute;
		right: 6%;
		bottom: -14%;
		height: 118%;
		width: auto;
		transform-origin: 50% 100%;
		animation: sway 6s ease-in-out infinite;
	}
	@keyframes sway {
		50% {
			transform: rotate(3deg);
		}
	}
	.dl .note {
		position: absolute;
		right: 34%;
		bottom: max(24px, calc(var(--u) * 40));
		font-size: 26px;
		transform: rotate(-5deg);
		text-align: right;
	}

	.track {
		position: relative;
	}
	.steps {
		position: relative;
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	/* The line that connects the steps grows downward as they arrive. */
	.steps::before {
		content: '';
		position: absolute;
		left: 46px;
		top: 30px;
		bottom: 30px;
		width: 2px;
		background: repeating-linear-gradient(var(--forest) 0 6px, transparent 6px 12px);
		opacity: 0.35;
		transform: scaleY(0);
		transform-origin: top;
		transition: transform 1.6s var(--ease-out) 0.2s;
	}
	.track:has(:global(li.in)) .steps::before {
		transform: none;
	}
	.steps li {
		position: relative;
		display: flex;
		gap: 22px;
		padding: max(18px, calc(var(--u) * 24));
		border-radius: var(--radius);
		background: var(--card);
		box-shadow: 0 1px 0 var(--ink-12);
		transition:
			opacity 0.8s var(--ease-out) var(--d, 0s),
			transform 0.8s var(--ease-out) var(--d, 0s),
			filter 0.8s var(--ease-out) var(--d, 0s),
			box-shadow 0.3s;
	}
	.steps li:hover {
		box-shadow: var(--shadow-soft);
	}
	.num {
		flex: none;
		width: 44px;
		height: 44px;
		border-radius: var(--radius);
		background: var(--forest);
		color: var(--lime);
		font-weight: 600;
		font-size: 17px;
		display: grid;
		place-items: center;
	}
	.body b {
		font-size: max(17px, calc(var(--u) * 20));
		letter-spacing: 0;
	}
	.body :global(p) {
		font-size: var(--small);
		line-height: 1.6;
		color: var(--ink-55);
		margin-top: 4px;
	}
	.body :global(code) {
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 12px;
		background: var(--field);
		padding: 1px 6px;
		border-radius: var(--radius-sm);
		color: var(--ink);
	}
	.body :global(b) {
		color: var(--ink);
	}

	.steps li.warn {
		background: var(--amber-bg);
	}
	.steps li.warn .num {
		background: rgba(122, 82, 17, 0.16);
		color: var(--amber-fg);
	}
	.steps li.warn .body :global(p) {
		color: var(--amber-fg);
	}
	.steps li.warn .body :global(b) {
		color: var(--amber-fg);
	}
	.badge {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		margin-left: 10px;
		font-size: 13px;
		font-weight: 700;
		color: var(--amber-fg);
		vertical-align: middle;
	}

	.foot {
		display: flex;
		gap: 12px;
		align-items: flex-start;
		margin-top: 18px;
		padding: 16px 18px;
		border: 1.5px dashed rgba(8, 72, 45, 0.3);
		border-radius: var(--radius);
	}
	.foot :global(svg) {
		flex: none;
		margin-top: 2px;
	}
	.foot p {
		font-size: 15.5px;
		line-height: 1.6;
		color: var(--ink-55);
	}
	.foot a {
		color: var(--forest);
		font-weight: 600;
	}
	.foot :global(code) {
		font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
		font-size: 12px;
		background: var(--card);
		padding: 1px 6px;
		border-radius: var(--radius-sm);
	}

	@media (max-width: 900px) {
		.grid {
			grid-template-columns: 1fr;
		}
		.side {
			position: static;
		}
	}
	@media (max-width: 1180px) and (min-width: 901px), (max-width: 560px) {
		.dl .note {
			display: none;
		}
		.dl {
			padding-right: 34%;
		}
	}
</style>
