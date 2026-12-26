import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { spacingField, SPACING_TOKENS } from '../../lib/layout'

# Spectrum's spacing scale by number, for anything that offers the choice (the docs' fields)
export { SPACING_TOKENS }

export const FLEX_DIRECTIONS = ['row', 'column']
export const FLEX_ALIGNS = ['stretch', 'start', 'center', 'end', 'baseline']
export const FLEX_JUSTIFIES = ['start', 'center', 'end', 'between', 'around', 'evenly']

# Everything a Flex lays out: its children in a row or a column, with room between them. There
# is no `reverse` and no `order`, on purpose: either one shows the children in an order the
# keyboard and a screen reader don't follow.
#
# A Flex has no store of its own (see `connectProps`): these are its props, described here so
# the docs, the types and a page that wants a store all agree on them.
export const FlexStore = types.model('FlexStore', {
	direction: types.optional(types.enumeration('FlexDirection', FLEX_DIRECTIONS), 'row')
	# the room between children: a Spectrum spacing number ('300') or any CSS spacing value
	gap: spacingField('FlexGap', '200')
	# how the children line up across the direction
	align: types.optional(types.enumeration('FlexAlign', FLEX_ALIGNS), 'stretch')
	# how the children share the room along the direction
	justify: types.optional(types.enumeration('FlexJustify', FLEX_JUSTIFIES), 'start')
	# children that don't fit go onto another line
	wrap: types.optional(types.boolean, no)
	# sits in a line of text, as wide as its children, rather than taking a line of its own
	inline: types.optional(types.boolean, no)
	# room inside the edge, as `gap` takes it
	padding: spacingField('FlexPadding', '')
	# the children are the items of a list, which a screen reader counts and lets the reader skip
	list: types.optional(types.boolean, no)
	# what the group (or the list) is called, read out as its name; empty leaves it unnamed
	label: types.optional(types.string, '')
}).views(do(store)
	{
		# a list, a named group, or nothing for a screen reader to stop at
		get role
			store.list ? 'list' : (store.label ? 'group' : null)
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A FlexStore from loose values (invalid ones are dropped instead of throwing).
export const createFlexStore = storeFactory(FlexStore)
