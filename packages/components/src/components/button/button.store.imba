import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'
import { ActionRunner, OUTCOME_ICONS, OUTCOME_VARIANTS } from '../../lib/action-store'

# What a button can run — pending, success, failure, retries, rate limits, cancel — lives in
# ActionRunner (lib/action-store.imba), which ActionButton composes as well. These are
# re-exported because they were part of this module's API before the two shared it.
export { isQuietError, isRetryable, namedError } from '../../lib/action-store'

export const BUTTON_VARIANTS = ['accent', 'primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
export const BUTTON_TREATMENTS = ['fill', 'outline']
export const BUTTON_SIZES = ['S', 'M', 'L', 'XL']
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
# from anywhere, or set attributes (`<Button variant='danger'>`) and the tag keeps a store
# of its own. Invalid values are ignored, so the store always holds something Spectrum can draw.
export const ButtonStore = types.compose('ButtonStore', ActionRunner, types.model({
	variant: types.optional(types.enumeration('ButtonVariant', BUTTON_VARIANTS), 'accent')
	treatment: types.optional(types.enumeration('ButtonTreatment', BUTTON_TREATMENTS), 'fill')
	size: types.optional(types.enumeration('ButtonSize', BUTTON_SIZES), 'M')
	label: types.optional(types.string, '')
	icon: types.optional(types.string, '')
	iconAfter: types.optional(types.boolean, no)
	hideLabel: types.optional(types.boolean, no)
	noWrap: types.optional(types.boolean, no)
	# fills the width of its container (forms, dialogs, narrow screens)
	fullWidth: types.optional(types.boolean, no)
	href: types.optional(types.string, '')
	target: types.optional(types.string, '')
	type: types.optional(types.enumeration('ButtonType', BUTTON_TYPES), 'button')
}).views(do(store)
	{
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
			const own = store.hideLabel ? (store.label or store.icon or null) : (store.label or null)
			if store.pending
				# a slow label already says it's busy ("Still sending…"); otherwise "Save pending"
				store.shownLabel or (own ? "{own} {store.pendingLabel}" : null)
			elif store.hideLabel
				# icon-only: the state's label ("Saved", "Try again in 8 s") or the button's own
				store.shownLabel or own
			else
				# the visible text names the button, whichever label it shows
				null

		# what the button shows right now: an outcome replaces the variant, the icon and the label
		get shownVariant
			OUTCOME_VARIANTS[store.outcome] or store.variant

		get shownIcon
			OUTCOME_ICONS[store.outcome] or store.icon

		get showIconBefore
			!!store.shownIcon and (!!store.outcome or !store.iconAfter)

		get showIconAfter
			!!store.shownIcon and !store.outcome and store.iconAfter
	}
).actions(do(store)
	{
		...storeActions(store)
	}
))

# A ButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createButtonStore = storeFactory(ButtonStore)
