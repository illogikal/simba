import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

# Which edge it comes in from. Spectrum has no drawer of its own, so these are the four a
# drawer is ever drawn from rather than a list of Spectrum's.
export const DRAWER_SIDES = ['start', 'end', 'top', 'bottom']

export const DRAWER_SIZES = ['S', 'M', 'L']

# Everything a Drawer shows.
#
# Spectrum has never shipped CSS for a drawer, so this one is drawn here: the panel, the edge
# it comes from, the slide, and the dimmed page behind it. What it is *built* on is the same
# `<dialog>` the Dialog uses, so the top layer, the backdrop, the focus it holds and the Esc
# it answers are the browser's rather than ours.
export const DrawerStore = types.model('DrawerStore', {
	open: types.optional(types.boolean, no)
	# `start` and `end` follow the reading direction, so a drawer that comes in from the right
	# in English comes in from the left in Arabic without a page having to say so
	side: types.optional(types.enumeration('DrawerSide', DRAWER_SIDES), 'end')
	size: types.optional(types.enumeration('DrawerSize', DRAWER_SIZES), 'M')
	heading: types.optional(types.string, '')
	content: types.optional(types.string, '')
	# a cross in the corner. A drawer is usually something you look at and put away again, so
	# unlike a dialog's this is on.
	dismissable: types.optional(types.boolean, yes)
	modal: types.optional(types.boolean, yes)
	dismissOnEscape: types.optional(types.boolean, yes)
	label: types.optional(types.string, '')
	closeLabel: types.optional(types.string, do strings.close)
}).views(do(store)
	{
		get sideClass
			"spectrum-Drawer-panel--{store.side}"

		get sizeClass
			"spectrum-Drawer-panel--size{store.size}"

		# across the window or down it: which measurement the size means, and which way the
		# panel slides
		get isHorizontal
			store.side == 'start' or store.side == 'end'

		get accessibleLabel
			store.label or store.heading
	}
).actions(do(store)
	{
		...storeActions(store)

		show: do
			store.open = yes

		hide: do
			store.open = no

		toggle: do
			store.open = !store.open
	}
)

# A DrawerStore from loose values (invalid ones are dropped instead of throwing).
export const createDrawerStore = storeFactory(DrawerStore)
