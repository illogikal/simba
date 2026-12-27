import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { internalPath } from '../../lib/links'

export { internalPath }
import { strings } from '../../lib/strings'
import { ActionRunner, OUTCOME_ICONS, OUTCOME_VARIANTS } from '../../lib/action-store'

# What a button can run — pending, success, failure, retries, rate limits, cancel — lives in
# ActionRunner (lib/action-store.imba), which ActionButton composes as well. These are
# re-exported because they were part of this module's API before the two shared it.
export { isExplainedError, isQuietError, isRetryable, namedError } from '../../lib/action-store'

export const BUTTON_VARIANTS = ['accent', 'primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
export const BUTTON_TREATMENTS = ['fill', 'outline']
export const BUTTON_SIZES = ['S', 'M', 'L', 'XL']
export const BUTTON_TYPES = ['button', 'submit', 'reset']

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
	# A Spectrum UI icon — a chevron, a cross, a tick — drawn inline rather than fetched like a
	# workflow icon. They are different sets: `icon` names one of the workflow icons the loader
	# brings down, and asking it for `ChevronDown100` gets an empty box. A split button's chevron
	# is the reason this exists; it had been passed as a child, which a Button never renders.
	uiIcon: types.optional(types.string, '')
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
