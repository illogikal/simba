import { types } from 'mobx-state-tree'
import { storeActions } from '../../lib/store-tag'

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
export def internal_path href, base = globalThis.location..href # type: (href: unknown, base?: string) => string | null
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
# data from one of these: pass your own (`<Button store=save_button>`) to drive the button
# from anywhere, or set attributes (`<Button variant='negative'>`) and the tag keeps a store
# of its own. Invalid values are ignored, so the store always holds something Spectrum can draw.
export const ButtonStore = types.model('ButtonStore', {
	variant: types.optional(types.enumeration('ButtonVariant', BUTTON_VARIANTS), 'accent')
	treatment: types.optional(types.enumeration('ButtonTreatment', BUTTON_TREATMENTS), 'fill')
	size: types.optional(types.enumeration('ButtonSize', BUTTON_SIZES), 'M')
	static_color: types.optional(types.enumeration('ButtonStaticColor', BUTTON_STATIC_COLORS), 'none')
	label: types.optional(types.string, '')
	icon: types.optional(types.string, '')
	icon_after: types.optional(types.boolean, no)
	hide_label: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	pending: types.optional(types.boolean, no)
	no_wrap: types.optional(types.boolean, no)
	href: types.optional(types.string, '')
	target: types.optional(types.string, '')
	type: types.optional(types.enumeration('ButtonType', BUTTON_TYPES), 'button')
}).views(do(store)
	{
		# Spectrum modifier class for static_color, or null
		get static_class # type: string | null
			if store.static_color == 'white'
				'spectrum-Button--staticWhite'
			elif store.static_color == 'black'
				'spectrum-Button--staticBlack'
			else
				null

		# disabled or pending: clicks are swallowed
		get inert
			store.disabled or store.pending

		# renders an <a> that can be followed
		get is_link
			!!store.href and !store.disabled

		# a link into this app that opens in the same tab: navigated with the router (route-to)
		get route_path # type: string | null
			return null unless store.is_link
			return null if store.target and store.target != '_self'
			internal_path(store.href)

		get is_route
			store.route_path != null

		get link_target # type: string | null
			store.is_link and store.target ? store.target : null

		get link_rel # type: string | null
			store.is_link and store.target == '_blank' ? 'noopener noreferrer' : null

		# the accessible name of an icon-only button
		get accessible_label # type: string | null
			store.hide_label ? (store.label or store.icon or null) : null

		get show_icon_before
			!!store.icon and !store.icon_after

		get show_icon_after
			!!store.icon and store.icon_after
	}
).actions(do(store)
	{
		...storeActions(store)
		setPending: do(value) store.pending = !!value # type: (value: boolean) => void
		setDisabled: do(value) store.disabled = !!value # type: (value: boolean) => void
	}
)

# A ButtonStore from loose values (invalid ones are dropped instead of throwing).
export def createButtonStore values = {}
	const store = ButtonStore.create!
	store.update(values)
	store
