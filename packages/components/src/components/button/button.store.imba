import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const BUTTON_VARIANTS = ['accent', 'primary', 'secondary', 'negative']
export const BUTTON_TREATMENTS = ['fill', 'outline']
export const BUTTON_SIZES = ['S', 'M', 'L', 'XL']
export const BUTTON_STATIC_COLORS = ['none', 'white', 'black']
export const BUTTON_TYPES = ['button', 'submit', 'reset']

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

# Everything a Button shows, as a mobx-state-tree store. The Button tag reads all of its
# data from one of these: pass your own (`<Button store=saveButton>`) to drive the button
# from anywhere, or set attributes (`<Button variant='negative'>`) and the tag keeps a store
# of its own. Invalid values are ignored, so the store always holds something Spectrum can draw.
export const ButtonStore = types.model('ButtonStore', {
	variant: types.optional(types.enumeration('ButtonVariant', BUTTON_VARIANTS), 'accent')
	treatment: types.optional(types.enumeration('ButtonTreatment', BUTTON_TREATMENTS), 'fill')
	size: types.optional(types.enumeration('ButtonSize', BUTTON_SIZES), 'M')
	staticColor: types.optional(types.enumeration('ButtonStaticColor', BUTTON_STATIC_COLORS), 'none')
	label: types.optional(types.string, '')
	icon: types.optional(types.string, '')
	iconAfter: types.optional(types.boolean, no)
	hideLabel: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	pending: types.optional(types.boolean, no)
	# spoken after the label while pending ("Save pending"); set it to translate the word
	pendingLabel: types.optional(types.string, 'pending')
	noWrap: types.optional(types.boolean, no)
	href: types.optional(types.string, '')
	target: types.optional(types.string, '')
	type: types.optional(types.enumeration('ButtonType', BUTTON_TYPES), 'button')
}).views(do(store)
	{
		# Spectrum modifier class for staticColor, or null
		get staticClass # type: string | null
			if store.staticColor == 'white'
				'spectrum-Button--staticWhite'
			elif store.staticColor == 'black'
				'spectrum-Button--staticBlack'
			else
				null

		# disabled or pending: clicks are swallowed
		get inert
			store.disabled or store.pending

		# renders an <a> that can be followed
		get isLink
			!!store.href and !store.disabled

		# a link into this app that opens in the same tab: navigated with the router (route-to)
		get routePath # type: string | null
			return null unless store.isLink
			return null if store.target and store.target != '_self'
			internalPath(store.href)

		get isRoute
			store.routePath != null

		get linkTarget # type: string | null
			store.isLink and store.target ? store.target : null

		get linkRel # type: string | null
			store.isLink and store.target == '_blank' ? 'noopener noreferrer' : null

		# An explicit accessible name, where the content alone doesn't give the right one:
		# an icon-only button ("Edit"), and a pending button ("Save pending": Spectrum hides the
		# label while pending, and browsers disagree on whether the spinner's label counts).
		# Otherwise null: the visible label names the button.
		get accessibleLabel # type: string | null
			const name = store.hideLabel ? (store.label or store.icon or null) : (store.label or null)
			if store.pending
				name ? "{name} {store.pendingLabel}" : null
			else
				store.hideLabel ? name : null

		get showIconBefore
			!!store.icon and !store.iconAfter

		get showIconAfter
			!!store.icon and store.iconAfter
	}
).actions(do(store)
	{
		...storeActions(store)
		setPending: do(value) store.pending = !!value # type: (value: boolean) => void
		setDisabled: do(value) store.disabled = !!value # type: (value: boolean) => void
	}
)

# A ButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createButtonStore = storeFactory(ButtonStore)
