/** Adds `.in` to the node (and every `[data-reveal]` inside it) once it
 *  scrolls into view, so CSS can play the entrance. Runs once. */
export function reveal(node: HTMLElement) {
	const targets = node.matches('[data-reveal]')
		? [node]
		: Array.from(node.querySelectorAll<HTMLElement>('[data-reveal]'));
	const io = new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (!e.isIntersecting) continue;
				e.target.classList.add('in');
				io.unobserve(e.target);
			}
		},
		{ rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
	);
	targets.forEach((t) => io.observe(t));
	return { destroy: () => io.disconnect() };
}
