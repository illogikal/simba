import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { ActionRunner, OUTCOME_ICONS, OUTCOME_VARIANTS } from '../../lib/action-store'

# Everything about running an action — pending, success, failure, retries, rate limits,
# cancel — comes from ActionRunner, the same model Button composes.
export { isQuietError, isRetryable, namedError } from '../../lib/action-store'

export const ACTION_BUTTON_SIZES = ['XS', 'S', 'M', 'L', 'XL']

# The same nine the Button has, plus 'neutral': Spectrum's own action button, which is what
# one looks like in a toolbar and so the default here.
export const ACTION_BUTTON_VARIANTS = [
	'neutral'
	'accent'
	'primary'
	'secondary'
	'success'
	'danger'
	'warning'
	'info'
	'light'
	'dark'
]

# fill or outline, as on Button; `quiet` (below) drops the background until it is hovered
export const ACTION_BUTTON_LOOKS = ['fill', 'outline']

# 'standard' is the filled button; 'quiet' drops the background until it is hovered;
# 'emphasized' turns the selected state accent-coloured.
export const ACTION_BUTTON_TREATMENTS = ['standard', 'quiet']

# On a photo or a coloured banner, where the theme's own colours would disappear.
export const ACTION_BUTTON_STATIC = ['none', 'white', 'black']

# Everything an ActionButton shows. An action button is the small, square-ish button that
# sits in toolbars and action groups; its selected state is part of the component, unlike
# Button, which has no state of its own.
export const ActionButtonStore = types.compose('ActionButtonStore', ActionRunner, types.model({
	label: types.optional(types.string, '')
	# a workflow icon name, as the Icon component takes it
	icon: types.optional(types.string, '')
	# colour and meaning, the same set the Button has
	variant: types.optional(types.enumeration('ActionButtonVariant', ACTION_BUTTON_VARIANTS), 'neutral')
	# filled or outlined, as on Button
	look: types.optional(types.enumeration('ActionButtonLook', ACTION_BUTTON_LOOKS), 'fill')
	# icon-only: the label stays as the accessible name
	hideLabel: types.optional(types.boolean, no)
	size: types.optional(types.enumeration('ActionButtonSize', ACTION_BUTTON_SIZES), 'M')
	treatment: types.optional(types.enumeration('ActionButtonTreatment', ACTION_BUTTON_TREATMENTS), 'standard')
	# accent colours the selected state instead of greying it
	emphasized: types.optional(types.boolean, no)
	selected: types.optional(types.boolean, no)
	# shows the corner mark that says "hold me for more", for a button that opens a menu
	hold: types.optional(types.boolean, no)
	# marks this button as one item of an <ActionGroup>. The class lands on the button's own
	# wrapper rather than on the button, because that wrapper is what the group sees as its
	# child: Spectrum's compact rules are written with :first-child, :last-child and +, and
	# those only match real siblings.
	item: types.optional(types.boolean, no)
	static: types.optional(types.enumeration('ActionButtonStatic', ACTION_BUTTON_STATIC), 'none')
	# what the selected state means to assistive tech: a toggle ('pressed'), one of several
	# ('checked'), or a menu trigger ('expanded')
	toggles: types.optional(types.boolean, yes)
}).views(do(store)
	{
		get sizeClass
			"spectrum-ActionButton--size{store.size}"

		get quiet
			store.treatment == 'quiet'

		get staticClass
			if store.static == 'white' then 'spectrum-ActionButton--staticWhite'
			elif store.static == 'black' then 'spectrum-ActionButton--staticBlack'
			else ''

		# what it shows right now: an outcome replaces the variant, the icon and the label
		get shownVariant
			OUTCOME_VARIANTS[store.outcome] or store.variant

		get shownIcon
			OUTCOME_ICONS[store.outcome] or store.icon

		get variantClass
			store.shownVariant == 'neutral' ? '' : "spectrum-ActionButton--{store.shownVariant}"

		get itemClass
			store.item ? 'spectrum-ActionGroup-item' : ''

		get lookClass
			store.look == 'outline' ? 'spectrum-ActionButton--outline' : ''

		get iconOnly
			store.shownIcon.length > 0 and (store.hideLabel or store.label.length == 0)

		get showLabel
			not store.iconOnly

		# An icon-only button has no text, so its name comes from the label — and while it is
		# pending or showing an outcome, from that state, since the icon has changed under it.
		get accessibleLabel
			const own = store.iconOnly ? (store.label or store.icon or null) : null
			if store.pending
				store.shownLabel or (own ? "{own} {store.pendingLabel}" : null)
			elif store.iconOnly
				store.shownLabel or own
			else
				null

		# the text to show, which an outcome or a rate limit replaces
		get buttonLabel
			store.shownLabel or store.label

		# `aria-pressed` for a toggle; a button that only triggers something gets neither
		get pressed
			store.toggles ? (store.selected ? 'true' : 'false') : null
	}
).actions(do(store)
	Object.assign(storeActions(store), {
		toggle: do store.selected = not store.selected
	})
))

# An ActionButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createActionButtonStore = storeFactory(ActionButtonStore)
