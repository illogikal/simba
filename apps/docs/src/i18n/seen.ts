/**
 * Which keys rendered on which page — development only.
 *
 * There are 3,986 strings. The hard part of editing one is not editing it, it is finding which of
 * the 3,986 it is, and the page it appeared on is the strongest clue anyone has. So `t` notes its
 * key against the route it was called from, and the text studio opens filtered to the page you
 * came from: sixty keys instead of four thousand.
 *
 * Keying by route is also what makes it work at all. By the time the studio is open, the studio's
 * own keys are recording too — but `/theme`'s set is still there, untouched, so nothing has to be
 * snapshotted before navigating and there is no timing to get right.
 *
 * It is not in the store on purpose: it churns on every render, it would be thousands of entries
 * in a snapshot written to storage for no reason, and the studio reads it when it opens rather
 * than reactively. It dies with the page, which is right — a stale record of what some earlier
 * page rendered is worse than none.
 *
 * Every call is behind `process.env.NODE_ENV === "development"`, which the build replaces with a
 * literal (`tools/build.ts`), so production drops the branch and pays nothing.
 */

const routes = new Map<string, Set<string>>();
const recent: string[] = [];
const optional = new Set<string>();
const MOST = 400;

/**
 * Notes that `key` was rendered while the page was at `route`.
 *
 * `spare` marks an ask that carried a `defaultValue` — a string the page will do without, like a
 * prop's placeholder, which `defineDocs` asks for on every prop and most props do not have. Such a
 * key is reachable when it exists and is not missing when it does not, and the locale check needs
 * to tell those apart from an ask that expects an answer.
 */
export function note(key: string, route: string, spare = false): void {
	if (spare) optional.add(key);
	if (!routes.has(route)) routes.set(route, new Set());
	routes.get(route)?.add(key);
	// most recently rendered first, so the thing just looked at is near the top of the studio
	const at = recent.indexOf(key);
	if (at >= 0) recent.splice(at, 1);
	recent.unshift(key);
	if (recent.length > MOST) recent.length = MOST;
}

/**
 * The keys rendered on a page, most recently rendered first.
 *
 * These are the keys that were **evaluated**, not the ones you can see: a closed dialog's label,
 * an unselected tab's panel, the `ariaLabel` of an icon button. For finding a key that is usually
 * a help — what you are hunting is often exactly a label you cannot click on — but it is a wider
 * set than the text on screen, and nothing should claim otherwise.
 */
export function seenOn(route: string): string[] {
	const seen = routes.get(route);
	if (!seen) return [];
	return recent.filter((key) => seen.has(key)).concat([...seen].filter((key) => !recent.includes(key)));
}

/** Every page that has rendered text, in the order they were first seen. */
export function routesSeen(): string[] {
	return [...routes.keys()];
}

/**
 * Every key rendered anywhere this session, most recently rendered first.
 *
 * Built from the per-route sets rather than from `recent`, which is capped: the cap keeps the
 * studio's "what did I just look at" list short, and a caller asking for everything — the locale
 * check, which runs every spec and then asks what they read — wants all of it.
 */
export function seenAnywhere(): string[] {
	const all = new Set<string>();
	for (const key of recent) all.add(key);
	for (const seen of routes.values()) for (const key of seen) all.add(key);
	return [...all];
}

/** The keys asked for with a `defaultValue`, which may legitimately not exist. */
export function seenOptional(): string[] {
	return [...optional];
}

/** Forgets everything, for a test. */
export function forgetSeen(): void {
	routes.clear();
	recent.length = 0;
	optional.clear();
}
