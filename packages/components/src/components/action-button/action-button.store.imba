import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { ActionRunner, OUTCOME_ICONS, OUTCOME_VARIANTS } from '../../lib/action-store'

# Everything about running an action — pending, success, failure, retries, rate limits,
# cancel — comes from ActionRunner, the same model Button composes.
export { isExplainedError, isQuietError, isRetryable, namedError } from '../../lib/action-store'

export const ACTION_BUTTON_SIZES = ['XS', 'S', 'M', 'L', 'XL']

# What the button opens, for `aria-haspopup`: 'none' for an ordinary button, 'true' (the same
# as 'menu' to ARIA) or the kind of element that pops up.
export const ACTION_BUTTON_POPUPS = ['none', 'true', 'menu', 'listbox', 'tree', 'grid', 'dialog']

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

# fill or outline, as on Button; `quiet` (a field below) drops the background until hovered
export const ACTION_BUTTON_LOOKS = ['fill', 'outline']

# On a photo or a colored banner, where the theme's own colors would disappear.
export const ACTION_BUTTON_STATIC = ['none', 'white', 'black']

# Everything an ActionButton shows. An action button is the small, square-ish button that
# sits in toolbars and action groups; its selected state is part of the component, unlike
# Button, which has no state of its own.
export const ActionButtonStore = types.compose('ActionButtonStore', ActionRunner, types.model({
	label: types.optional(types.string, '')
	# a workflow icon name, as the Icon component takes it
	icon: types.optional(types.string, '')
	# color and meaning, the same set the Button has
	variant: types.optional(types.enumeration('ActionButtonVariant', ACTION_BUTTON_VARIANTS), 'neutral')
	# filled or outlined, as on Button
	look: types.optional(types.enumeration('ActionButtonLook', ACTION_BUTTON_LOOKS), 'fill')
	# icon-only: the label stays as the accessible name
	hideLabel: types.optional(types.boolean, no)
	size: types.optional(types.enumeration('ActionButtonSize', ACTION_BUTTON_SIZES), 'M')
	# Drops the background until the button is hovered. It was an enum of two — 'standard' and
	# 'quiet' — which is a yes-or-no question wearing a dropdown, and every other component in
	# here asks it as one.
	quiet: types.optional(types.boolean, no)
	# accent colors the selected state instead of greying it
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
	# what the selected state means to assistive tech: a toggle ('pressed'), one of a set
	# ('checked'), or a menu trigger ('expanded')
	toggles: types.optional(types.boolean, yes)
	# says the button opens something (aria-haspopup): a menu, a listbox, a dialog. It changes
	# nothing that can be seen; `hold` draws the corner mark.
	hasPopup: types.optional(types.enumeration('ActionButtonPopup', ACTION_BUTTON_POPUPS), 'none')
	# The id of what the button shows and hides — a panel, a section, a menu of links. Set, the
	# button is a disclosure: `selected` is read out as expanded or collapsed (aria-expanded) rather
	# than pressed, and the button points at what it opens (aria-controls).
	controls: types.optional(types.string, '')
}).volatile(do
	# The store of the <ActionGroup> this button is an item of, set by the tag when it mounts.
	# Its quiet, emphasized, disabled, static and iconOnly add to the button's own.
	{ group: null }
).views(do(store)
	{
		# the group, only while the button is one of its items
		get inGroup
			store.item and store.group ? store.group : null

		get isQuiet
			store.quiet or !!(store.inGroup and store.inGroup.quiet)

		get isEmphasized
			store.emphasized or !!(store.inGroup and store.inGroup.emphasized)

		get isDisabled
			store.disabled or !!(store.inGroup and store.inGroup.disabled)

		# the button's own static color, or else its group's
		get shownStatic
			if store.static != 'none' then store.static
			elif store.inGroup then store.inGroup.static
			else 'none'

		get hidesLabel
			store.hideLabel or !!(store.inGroup and store.inGroup.iconOnly)

		get ariaHasPopup
			store.hasPopup == 'none' ? null : store.hasPopup

		get sizeClass
			"spectrum-ActionButton--size{store.size}"

		get staticClass
			if store.shownStatic == 'white' then 'spectrum-ActionButton--staticWhite'
			elif store.shownStatic == 'black' then 'spectrum-ActionButton--staticBlack'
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
			store.shownIcon.length > 0 and (store.hidesLabel or store.label.length == 0)

		get showLabel
			not store.iconOnly

		# An icon-only item of a group with `tooltips` on (the default) shows its label as a
		# tooltip. A button on its own doesn't: a page wraps it in a Tooltip where it wants one.
		get groupTooltip
			return '' unless store.inGroup and store.inGroup.tooltips and store.iconOnly
			store.label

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
			return null if store.controls
			store.toggles ? (store.selected ? 'true' : 'false') : null

		# a disclosure's state, or null for a button that discloses nothing
		get expanded
			store.controls ? (store.selected ? 'true' : 'false') : null
	}
).actions(do(store)
	Object.assign(storeActions(store), {
		toggle: do store.selected = not store.selected
		setGroup: do(group) store.group = group # type: (group: unknown) => void
	})
))

# An ActionButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createActionButtonStore = storeFactory(ActionButtonStore)
