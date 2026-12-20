import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { SWATCH_BORDERS, SWATCH_ROUNDING } from '../swatch/swatch.store'

export const SWATCH_GROUP_SIZES = ['XS', 'S', 'M', 'L']
export const SWATCH_GROUP_DENSITY = ['compact', 'regular', 'spacious']
export const SWATCH_GROUP_SELECTION = ['none', 'single', 'multiple']

# A list written as one string: one per line, or separated by commas. The colours a page hands
# over are usually already a list like that — '#f50, #0af, var(--brand)'.
const asList = do(text)
	return [] unless text and text.length > 0
	text.split(/[\n,]/).map(do $1.trim!).filter(do $1.length > 0)

# Everything a SwatchGroup shows: the colours it lays out, how tightly, and which of them are
# picked. Add a field per attribute; `<SwatchGroup density='compact'>` sets it.
#
# The colours can come from here, as `colors`, or the page can write `<Swatch>` children itself.
# Given children, this store lays them out and leaves what they show to them: a page with its
# own names and images for each colour should not have to flatten them into a string first.
export const SwatchGroupStore = types.model('SwatchGroupStore', {
	# the colours, one per line or separated by commas, in any form CSS takes
	colors: types.optional(types.string, '')
	label: types.optional(types.string, '')
	size: types.optional(types.enumeration('SwatchGroupSize', SWATCH_GROUP_SIZES), 'M')
	# How much room there is between them. A tight grid reads as one surface of colour; a loose
	# one reads as separate things to choose from.
	density: types.optional(types.enumeration('SwatchGroupDensity', SWATCH_GROUP_DENSITY), 'regular')
	selection: types.optional(types.enumeration('SwatchGroupSelection', SWATCH_GROUP_SELECTION), 'single')
	# which colours are picked, by the same names as `colors`
	selected: types.optional(types.string, '')
	# the outline every swatch in the group is drawn with (swatch.store.imba)
	border: types.optional(types.enumeration('SwatchGroupBorder', SWATCH_BORDERS), 'default')
	rounding: types.optional(types.enumeration('SwatchGroupRounding', SWATCH_ROUNDING), 'default')
	disabled: types.optional(types.boolean, no)
	# Which swatch the arrow keys are on. One tab stop for the group, then the arrow keys
	# between the swatches, which is how a grid of colour is got through with a keyboard.
	active: types.optional(types.number, 0)
}).views(do(store)
	{
		get densityClass
			switch store.density
				when 'compact' then 'spectrum-SwatchGroup--compact'
				when 'spacious' then 'spectrum-SwatchGroup--spacious'
				else ''

		get items # type: string[]
			asList(store.colors)

		get selectedItems # type: string[]
			asList(store.selected)

		get picks
			store.selection != 'none'

		get count
			store.items.length

		get activeIndex
			return -1 if store.count == 0
			Math.min(Math.max(store.active, 0), store.count - 1)

		isSelected: do(name)
			store.selectedItems.indexOf(name) > -1
		# type: (name: string) => boolean
	}
).actions(do(store)
	{
		...storeActions(store)

		# Picks a colour, or unpicks it where it was already picked. One at a time replaces what
		# was picked; several at a time add to it.
		select: do(name)
			return unless store.picks and name
			if store.selection == 'single'
				store.set('selected', store.isSelected(name) ? '' : name)
			else
				const next = store.selectedItems.slice!
				const at = next.indexOf(name)
				at > -1 ? next.splice(at, 1) : next.push(name)
				store.set('selected', next.join(','))
		# type: (name: string) => unknown

		# Moves the arrow keys along the group. It stops at each end rather than wrapping: the
		# swatches wrap onto the next line, so the list has a first and a last wherever they sit.
		move: do(by)
			return if store.count == 0
			store.set('active', Math.min(Math.max(store.activeIndex + by, 0), store.count - 1))
		# type: (by: number) => unknown

		focusAt: do(index)
			store.set('active', index)
		# type: (index: number) => unknown
	}
)

# A SwatchGroupStore from loose values (invalid ones are dropped instead of throwing).
export const createSwatchGroupStore = storeFactory(SwatchGroupStore)
