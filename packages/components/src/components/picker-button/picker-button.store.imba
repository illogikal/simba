import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

export const PICKER_BUTTON_SIZES = ['S', 'M', 'L', 'XL']
# Which edge of a field it is joined to. `standalone` is the button on its own, with corners all
# the way round.
export const PICKER_BUTTON_POSITIONS = ['right', 'left', 'standalone']
const SIZE_CLASSES = { S: 'spectrum-PickerButton--sizeS', M: '', L: 'spectrum-PickerButton--sizeL', XL: 'spectrum-PickerButton--sizeXL' }

# Everything a PickerButton shows: the little button on the end of a field that opens what the
# field chooses from.
export const PickerButtonStore = types.model('PickerButtonStore', {
	size: types.optional(types.enumeration('PickerButtonSize', PICKER_BUTTON_SIZES), 'M')
	position: types.optional(types.enumeration('PickerButtonPosition', PICKER_BUTTON_POSITIONS), 'right')
	# The mark in it. `chevron` is what a picker and a combo box wear, `calendar` is what a date
	# picker wears, and both are drawn inline — a control this central should not wait on a
	# network fetch for its own arrow. Any other name is taken as a workflow icon and loaded.
	icon: types.optional(types.string, 'chevron')
	# words beside the icon, for a button that is a picker in its own right rather than the end
	# of a field
	label: types.optional(types.string, '')
	quiet: types.optional(types.boolean, no)
	# corners all the way round, for a button that is not joined to anything
	rounded: types.optional(types.boolean, no)
	open: types.optional(types.boolean, no)
	invalid: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# `no` for a button inside a field that the field itself already names: the field is what a
	# screen reader reads, and a second name on the button only repeats it
	focusable: types.optional(types.boolean, yes)
}).views(do(store)
	{
		get sizeClass
			SIZE_CLASSES[store.size]

		get positionClass
			store.position == 'standalone' ? '' : "spectrum-PickerButton--{store.position}"

		# Spectrum has two shapes: an icon on its own, or words with the icon after them.
		get contentClass
			store.label ? 'spectrum-PickerButton--textuiicon' : 'spectrum-PickerButton--uiicononly'

		# the two marks the component draws itself; anything else is a workflow icon by name
		get drawnIcon
			store.icon == 'chevron' or store.icon == 'calendar' ? store.icon : ''

		get roundedClass
			store.rounded or store.position == 'standalone' ? 'spectrum-PickerButton--rounded' : ''

		# What a screen reader calls it. A button with words of its own is read by those; one
		# that is the end of a field is read as the field, and says nothing itself.
		get ariaLabel
			return '' if store.label or !store.focusable
			strings.showOptions
	}
).actions(do(store)
	{
		...storeActions(store)
		setOpen: do(open) store.set('open', !!open) # type: (open: boolean) => boolean
	}
)

# A PickerButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createPickerButtonStore = storeFactory(PickerButtonStore)
