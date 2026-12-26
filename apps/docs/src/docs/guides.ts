/**
 * The pages that aren't a component, in sidebar order.
 *
 * Only what every reader of the list needs: where the page is and what it is called. The code
 * that loads each one stays in `app.imba`, because a dynamic `import()` cannot live in a store —
 * it is a closure, and a store holds values. Keeping the two apart is also what lets
 * `app.store.imba` know which paths are guides without importing `app.imba`, which imports it.
 */
export interface Guide {
	/** The page's address. */
	path: string;
	/** Its name's key, under `guides.` in the locales. */
	key: string;
}

export const GUIDES: Guide[] = [
	{ path: "/why", key: "guides.why" },
	{ path: "/get-started", key: "guides.getStarted" },
	{ path: "/preview", key: "guides.preview" },
	{ path: "/showcase", key: "guides.showcase" },
	{ path: "/layouts", key: "guides.layouts" },
	{ path: "/variables", key: "guides.variables" },
	{ path: "/colors", key: "guides.colors" },
	{ path: "/theme", key: "guides.theme" },
	{ path: "/form-submit", key: "guides.formSubmit" },
	{ path: "/data", key: "guides.data" },
];

/** The guide at a path, or null where the path is a component's page or nothing at all. */
export function guideAt(path: string): Guide | null {
	return GUIDES.find((guide) => guide.path === path) ?? null;
}
