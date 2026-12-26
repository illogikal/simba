import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { columnsField, lengthField, spacingField } from '../../lib/layout'

export const GRID_ALIGNS = ['stretch', 'start', 'center', 'end']

# Everything a Grid lays out: its children in columns. Like Flex it has no store of its own
# (see `connectProps`); this describes its props.
export const GridStore = types.model('GridStore', {
	# How many columns ('3'), 'auto' for as many as fit at `minItemWidth`, or the columns
	# themselves ('2fr 1fr', '240px 1fr'). Empty is one column.
	columns: columnsField('GridColumns', 'auto')
	# the least width of a column when `columns` is 'auto': any CSS length, or pixels
	minItemWidth: lengthField('GridMinItemWidth', '')
	# the room between cells: a Spectrum spacing number ('300') or any CSS spacing value
	gap: spacingField('GridGap', '300')
	# the room between rows, when it differs from `gap`
	rowGap: spacingField('GridRowGap', '')
	# how the cells line up in their rows
	align: types.optional(types.enumeration('GridAlign', GRID_ALIGNS), 'stretch')
	# Below this width — the Grid's own, not the window's — the columns become one, in the
	# order they are written. Any CSS length or pixels; empty never stacks.
	stackBelow: lengthField('GridStackBelow', '')
	# the children are the items of a list, which a screen reader counts
	list: types.optional(types.boolean, no)
	# what the grid (or the list) is called, read out as its name; empty leaves it unnamed
	label: types.optional(types.string, '')
}).actions(do(store)
	{
		...storeActions(store)
	}
)

# A GridStore from loose values (invalid ones are dropped instead of throwing).
export const createGridStore = storeFactory(GridStore)
