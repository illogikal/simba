import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { lengthField } from '../../lib/layout'

export const SCROLL_AREA_DIRECTIONS = ['vertical', 'horizontal', 'both']

# Everything a ScrollArea is: a box that scrolls on its own.
export const ScrollAreaStore = types.model('ScrollAreaStore', {
	direction: types.optional(types.enumeration('ScrollAreaDirection', SCROLL_AREA_DIRECTIONS), 'vertical')
	# the most it grows before it scrolls: any CSS length, or pixels. Empty: as tall as what
	# holds it lets it be, which is what a sidebar or a pane wants.
	maxHeight: lengthField('ScrollAreaMaxHeight', '')
	# What it holds, read out as the name of a region. A box that scrolls has to be reachable from
	# the keyboard — arrow keys and Page Down only scroll what has focus — so a named one takes
	# a Tab stop; an unnamed one is left to the things inside it.
	label: types.optional(types.string, '')
	# A flick that reaches the end doesn't carry on into the page behind. Off for a box that is
	# part of the page's own flow.
	contain: types.optional(types.boolean, yes)
}).views(do(store)
	{
		get overflowClass
			"spectrum-ScrollArea--{store.direction}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A ScrollAreaStore from loose values (invalid ones are dropped instead of throwing).
export const createScrollAreaStore = storeFactory(ScrollAreaStore)
