# The app-relative path of `href` when it points into this app, else null. Internal means
# a path ("/docs"), a query on the current page ("?tab=2" → "/current/page?tab=2") or an
# absolute URL on the same origin. Protocol-relative ("//cdn…"), other origins, other
# schemes (mailto:, tel:) and in-page anchors ("#top", left to the browser so it scrolls)
# are not. `base` is the current page's URL.
export def internalPath href, base = globalThis.location..href # type: (href: unknown, base?: string) => string | null
	return null unless href and typeof href == 'string'
	const url = href.trim!
	return null if url.startsWith('//')
	return url if url.startsWith('/')
	let page = null
	if base
		try
			page = new URL(base)
	if url.startsWith('?')
		# the router resolves a bare "?…" against "/", so give it the current path
		return (page ? page.pathname : '/') + url
	return null unless page and /^https?:\/\//i.test(url)
	try
		const parsed = new URL(url)
		parsed.origin == page.origin ? (parsed.pathname + parsed.search + parsed.hash) : null
	catch
		null
