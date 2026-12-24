import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const TABS_SIZES = ['S', 'M', 'L', 'XL']

# Which way the strip runs, and which side the line sits on. Spectrum draws three; `vertical`
# is the one that puts the line on the reading-start side, `verticalRight` on the other, for a
# strip against the right edge of a panel (Spectrum's "right-aligned tabs").
#
# `overflow` is Spectrum's strip for when the tabs don't fit: a quiet picker naming the open
# tab, with the others in its list. The tabs are the same children either way, so a page can
# switch to it when its strip runs out of room.
export const TABS_ORIENTATIONS = ['horizontal', 'vertical', 'verticalRight', 'overflow']

# Everything a strip of Tabs shows. The tabs themselves are its children — see tabs.imba.
export const TabsStore = types.model('TabsStore', {
	# Which tab is open, by its `key`. Empty means the first one, worked out by the strip once
	# it can see its children: a page that has not said which tab to open wants one open.
	selected: types.optional(types.string, '')
	orientation: types.optional(types.enumeration('TabsOrientation', TABS_ORIENTATIONS), 'horizontal')
	size: types.optional(types.enumeration('TabsSize', TABS_SIZES), 'M')
	# No background and no divider, for tabs inside something that already has edges.
	quiet: types.optional(types.boolean, no)
	# Tighter, for a strip in a panel or a toolbar.
	compact: types.optional(types.boolean, no)
	# The accent color on the line and the open tab, for the main navigation of a page.
	emphasized: types.optional(types.boolean, no)
	# What the strip is for, for a reader meeting it on its own. A page with two strips gives a
	# screen reader nothing to tell them apart otherwise.
	label: types.optional(types.string, '')
	# Whether moving focus along the strip opens each tab as it is reached. Off is the safer
	# default and what WAI-ARIA calls manual activation: with a panel that loads something,
	# arrowing past four tabs should not fetch four panels.
	followFocus: types.optional(types.boolean, no)
}).views(do(store)
	{
		get isVertical
			store.orientation == 'vertical' or store.orientation == 'verticalRight'

		get isOverflow
			store.orientation == 'overflow'

		get orientationClass
			return 'spectrum-Tabs--horizontal' if store.orientation == 'horizontal'
			# Spectrum draws the overflow strip as a horizontal one with a picker in it
			return 'spectrum-Tabs--horizontal spectrum-Tabs--overflow' if store.isOverflow
			return 'spectrum-Tabs--vertical' if store.orientation == 'vertical'
			'spectrum-Tabs--vertical-right'

		get sizeClass
			"spectrum-Tabs--size{store.size}"

		get modifierClass
			const parts = []
			parts.push('spectrum-Tabs--quiet') if store.quiet
			parts.push('spectrum-Tabs--compact') if store.compact
			parts.push('spectrum-Tabs--emphasized') if store.emphasized
			parts.join(' ')

		# `aria-orientation` on the tablist is what tells a screen reader which arrow keys move
		# along it, and it is also what the tag reads to decide the same thing.
		get ariaOrientation
			store.isVertical ? 'vertical' : 'horizontal'
	}
).actions(do(store)
	{
		...storeActions(store)

		select: do(key)
			store.selected = key or ''
	}
)

# A TabsStore from loose values (invalid ones are dropped instead of throwing).
export const createTabsStore = storeFactory(TabsStore)
