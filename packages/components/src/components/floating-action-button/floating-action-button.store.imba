import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# The same names a Button takes, so a page that calls its save button `accent` and its delete
# button `danger` can call the floating one the same thing. Spectrum draws two of them —
# `primary` is its plain accent button and `secondary` its quiet grey one — and the rest are
# drawn in the local section of the styles by overriding the four background and four icon
# colours Spectrum reads, which is how the action button's extra variants are drawn too.
export const FLOATING_ACTION_BUTTON_VARIANTS = [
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

# Spectrum draws one size. S and L are the same button at the next component height down and
# up, with the matching workflow icon size, so a floating button in a dense tool and one on a
# phone are the same thing at different scales.
export const FLOATING_ACTION_BUTTON_SIZES = ['S', 'M', 'L']

# Everything a FloatingActionButton shows.
export const FloatingActionButtonStore = types.model('FloatingActionButtonStore', {
	variant: types.optional(
		types.enumeration('FloatingActionButtonVariant', FLOATING_ACTION_BUTTON_VARIANTS)
		'primary'
	)
	size: types.optional(
		types.enumeration('FloatingActionButtonSize', FLOATING_ACTION_BUTTON_SIZES)
		'M'
	)
	# the one icon it holds; a floating action button has no room for a label
	icon: types.optional(types.string, 'Add')
	# What a reader is told it does. There is no visible label, so without this the button is
	# announced as nothing but "button", which is why it is not optional in practice.
	label: types.optional(types.string, '')
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		# `primary` and `accent` are both Spectrum's plain button: a page coming from Button
		# writes `accent`, a page coming from Spectrum writes `primary`, and they mean the
		# same colour. `secondary` is Spectrum's own class; the rest are ours.
		get variantClass
			return '' if store.variant == 'primary' or store.variant == 'accent'
			return 'spectrum-FloatingActionButton--secondary' if store.variant == 'secondary'
			"spectrum-FloatingActionButton-host--{store.variant}"

		# the icon size that goes with the button's size, in the Icon tag's own names
		get iconSize
			store.size

		get sizeClass
			"spectrum-FloatingActionButton-host--size{store.size}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A FloatingActionButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createFloatingActionButtonStore = storeFactory(FloatingActionButtonStore)
