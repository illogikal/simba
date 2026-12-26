import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { spacingField } from '../../lib/layout'

# Which of Spectrum's backgrounds the Box is painted with. `base` is the page, `1` a panel on it,
# `2` something on that, and `none` lets what is behind show through.
export const BOX_LAYERS = ['none', 'base', '1', '2', 'elevated']
export const BOX_RADII = ['none', 'S', 'M', 'L']

# Everything a Box is: a surface to put things on. A card without a card's heading and actions,
# a panel, a bordered item. Like the other layout components it keeps no store of its own (see
# `connectProps`); this describes its props.
export const BoxStore = types.model('BoxStore', {
	layer: types.optional(types.enumeration('BoxLayer', BOX_LAYERS), '1')
	# room inside the edge: a Spectrum spacing number ('300') or any CSS spacing value
	padding: spacingField('BoxPadding', '300')
	# a line round the edge, in the gray Spectrum draws a card's
	bordered: types.optional(types.boolean, yes)
	radius: types.optional(types.enumeration('BoxRadius', BOX_RADII), 'M')
	# What the box holds, read out as the name of a region a screen reader can jump to. Empty
	# leaves it as a surface and nothing more, which is what most boxes are.
	label: types.optional(types.string, '')
}).views(do(store)
	{
		get role
			store.label ? 'region' : null
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A BoxStore from loose values (invalid ones are dropped instead of throwing).
export const createBoxStore = storeFactory(BoxStore)
