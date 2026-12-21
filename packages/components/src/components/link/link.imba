# All of the Link's styles: Spectrum's link CSS, copied into Imba by `bun run styles`, and the
# tag's own rules in the file's "Local styles" section.
import './link.styles'
import { LinkStore } from './link.store'
import { connectStore } from '../../lib/store-tag'

export * from './link.store'

# Spectrum link: a word or two in running text that goes somewhere. Its own data lives in a
# LinkStore (link.store.imba).
#
#   <Link href='/pricing'> "What it costs"            # the router takes this one
#   <Link href='https://adobe.com' target='_blank'> "Spectrum"
#   <Link href='/docs' active>                        # the page the person is on
#   <Link variant='secondary'> "In a block of text"
#   <Link store=myStore>
#
# A link into this app is given to Imba's router (route-to), so it opens without the page
# reloading; anything else — another origin, mailto:, tel:, a download, a new tab — is a plain
# anchor the browser follows. `.external` keeps the router's hands off those.
#
# The router's link and the browser's are two elements, not one element whose `route-to` comes
# and goes: an empty `route-to` is a route to "/". Each branch keeps a reference of its own
# ($route, $plain) — one name shared between them makes Imba reconcile the two onto a single
# element, which then carries the attributes and the classes of both, so a disabled link came
# out as a live anchor with its words in it twice (COMPONENT_NOTES.md, batch 10).
#
# A link that is disabled, or that has nowhere to go, has no href — which is what takes it out
# of the tab order and stops Enter following it, since there is no disabled attribute for an
# anchor. Attributes are given '' rather than null, which in the browser would reach the
# element as the word "null".
export tag Link
	# An empty attribute is not the same as no attribute: `href=""` is a link to the page the
	# person is already on, and it keeps the anchor in the tab order, which is the whole point
	# of leaving it off a disabled link; `download=""` turns an ordinary link into a download
	# with no name. Imba writes '' rather than removing, so the empty ones go here.
	def rendered
		const a = $plain
		return unless a
		for name in ['href', 'target', 'rel', 'download']
			a.removeAttribute(name) unless a.getAttribute(name)

	get anchor
		store.isRoute ? $route : $plain

	def focus
		anchor..focus!

	<self.spectrum-Link-host>
		if store.isRoute
			<a$route.spectrum-Link
				.{store.variantClass}
				.{store.treatmentClass}
				.spectrum-Link--quiet=store.quiet
				.is-active=store.active
				route-to=store.routePath
				href=store.href
				ariaCurrent=store.ariaCurrent
			>
				<slot> store.label
		else
			<a$plain.spectrum-Link.external
				.{store.variantClass}
				.{store.treatmentClass}
				.spectrum-Link--quiet=store.quiet
				.is-active=store.active
				.is-disabled=(store.disabled or !store.isLink)
				href=(store.isLink ? store.href : '')
				target=store.linkTarget
				rel=store.linkRel
				download=store.downloadName
				ariaCurrent=store.ariaCurrent
				ariaDisabled=(store.disabled ? 'true' : null)
			>
				<slot> store.label

connectStore(Link, LinkStore)
