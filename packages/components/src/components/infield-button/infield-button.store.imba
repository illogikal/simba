import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const IN_FIELD_BUTTON_SIZES = ['S', 'M', 'L', 'XL']

# Which edge of the field the button is joined to: that is the edge it keeps square, so the
# button and the field read as one control. 'top' and 'bottom' are the two halves of a
# stepper, stacked on the end of a number field. 'standalone' is joined to nothing and keeps
# all four corners rounded.
export const IN_FIELD_BUTTON_POSITIONS = ['right', 'left', 'top', 'bottom', 'standalone']

# Everything an InfieldButton shows. Add a field per attribute;
# `<InfieldButton size='L'>` sets it.
export const InfieldButtonStore = types.model('InfieldButtonStore', {
	# What it does. The button is an icon and no words, so without this a screen reader is
	# left with "button" and nothing else.
	label: types.optional(types.string, '')
	# a workflow icon's name, as the Icon component takes it
	icon: types.optional(types.string, 'ChevronDown')
	size: types.optional(types.enumeration('InfieldButtonSize', IN_FIELD_BUTTON_SIZES), 'M')
	position: types.optional(types.enumeration('InfieldButtonPosition', IN_FIELD_BUTTON_POSITIONS), 'right')
	# drops the background and the join, leaving the icon alone on the field
	quiet: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# the field it belongs to, for a screen reader: the id of the input
	controls: types.optional(types.string, '')
}).views(do(store)
	{
		# M is the size Spectrum draws without a class of its own.
		get sizeClass
			store.size == 'M' ? '' : "spectrum-InfieldButton--size{store.size}"

		# Every join has a class of its own: the bare class is the standalone button, which is
		# the one with all four corners rounded and nothing flattened against a field.
		get positionClass
			store.position == 'standalone' ? '' : "spectrum-InfieldButton--{store.position}"

		# half a stepper: the two of them share one border between them
		get isStacked
			store.position == 'top' or store.position == 'bottom'

		# the icon is the whole button, so the size of one follows the size of the other —
		# except in a stepper half, which is half the height and takes the smaller chevron
		get iconSize
			store.isStacked ? 'S' : store.size
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# An InfieldButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createInfieldButtonStore = storeFactory(InfieldButtonStore)
