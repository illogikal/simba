/**
 * Waiting for something to become true.
 *
 * For tests and tools, not for components: a component that polls is a component that has not been
 * told when to redraw. What this is for is the places where nothing can tell you — a page settling
 * after a render, a sandbox that may never answer.
 */

/**
 * Resolves once `settled` returns true, or when `timeout` passes, whichever comes first.
 *
 * It resolves rather than rejecting on a timeout, and answers whether the condition actually held.
 * A caller that wants to fail can assert on that; a caller watching for something that may simply
 * never happen — a sandboxed frame that has stopped answering — wants to carry on either way.
 *
 * `settled` may be async, which is what makes it useful against a browser: each poll can ask the
 * page a question rather than only reading a local variable.
 */
export async function waitForCondition(
	settled: () => boolean | Promise<boolean>,
	{ timeout = 5000, every = 30 }: { timeout?: number; every?: number } = {},
): Promise<boolean> {
	const until = Date.now() + timeout;
	for (;;) {
		if (await settled()) return true;
		if (Date.now() >= until) return false;
		await new Promise((done) => setTimeout(done, every));
	}
}

/**
 * Resolves once `settled` has returned the same value `times` in a row.
 *
 * Some things are not done when they first look done. A page that renders in waves answers a
 * question one way, then another, then settles — so a single true is a race, and the question has
 * to come out the same a few polls running before it can be believed.
 */
export async function waitForStable<T>(
	read: () => T | Promise<T>,
	{ times = 3, timeout = 5000, every = 50 }: { times?: number; timeout?: number; every?: number } = {},
): Promise<T | undefined> {
	const until = Date.now() + timeout;
	let last: T | undefined;
	let same = 0;
	for (;;) {
		const now = await read();
		same = now === last ? same + 1 : 0;
		last = now;
		if (same + 1 >= times) return now;
		if (Date.now() >= until) return undefined;
		await new Promise((done) => setTimeout(done, every));
	}
}
