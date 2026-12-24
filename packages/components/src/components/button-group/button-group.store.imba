import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# The size of the buttons in the group, as Spectrum's own group sizes them. S also closes the
# gap between them, the only size whose spacing Spectrum changes. M is the default and leaves
# each button the size it was given; any other size is put on every button.
export const BUTTON_GROUP_SIZES = ['S', 'M', 'L', 'XL']

# Where the buttons sit when the group has more room than they need.
export const BUTTON_GROUP_ALIGNMENTS = ['start', 'center', 'end', 'space-between']

const JUSTIFY = {
	start: 'flex-start'
	center: 'center'
	end: 'flex-end'
	'space-between': 'space-between'
}

# Everything a ButtonGroup shows. Add a field per attribute; `<ButtonGroup vertical>` sets it.
export const ButtonGroupStore = types.model('ButtonGroupStore', {
	size: types.optional(types.enumeration('ButtonGroupSize', BUTTON_GROUP_SIZES), 'M')
	# A column rather than a row. Spectrum stacks the buttons and swaps the spacing.
	vertical: types.optional(types.boolean, no)
	alignment: types.optional(types.enumeration('ButtonGroupAlignment', BUTTON_GROUP_ALIGNMENTS), 'start')
	# What the buttons are for, read out before them. A group of actions on a dialog rarely
	# needs it; a group that repeats down a page does.
	label: types.optional(types.string, '')
}).views(do(store)
	{
		# M is the size Spectrum draws without a class of its own.
		get sizeClass
			store.size == 'S' ? 'spectrum-ButtonGroup--sizeS' : ''

		# Spectrum reads the alignment from a mod var rather than a class.
		get justifyContent
			JUSTIFY[store.alignment]

		# the size the buttons are given, or null when they keep their own
		get itemSize
			store.size == 'M' ? null : store.size

		get alignmentStyle
			store.alignment == 'start' ? '' : "--mod-buttongroup-justify-content: {store.justifyContent}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A ButtonGroupStore from loose values (invalid ones are dropped instead of throwing).
export const createButtonGroupStore = storeFactory(ButtonGroupStore)
