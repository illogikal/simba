import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# One section of a ScrollMenu: what it is called in the menu, and the id of the part of the
# page it names.
export const ScrollMenuSection = types.model('ScrollMenuSection', {
	# optional rather than required: the types generator builds one of everything with no
	# values at all, and a required field there is a crash rather than an empty section
	key: types.optional(types.string, '')
	label: types.optional(types.string, '')
	disabled: types.optional(types.boolean, no)
})

# Everything a ScrollMenu shows.
#
# The sections are in the store rather than read out of the content, because the menu is a
# list of what a page *says* its sections are: content can have headings a page does not want
# in the menu, and names in a menu are often shorter than the headings they point at.
export const ScrollMenuStore = types.model('ScrollMenuStore', {
	sections: types.optional(types.array(ScrollMenuSection), [])
	# which section is showing, by key; empty means the first
	current: types.optional(types.string, '')
	# Where the menu sits. `start` is beside the content on the reading-start side, `top`
	# above it — which is what a narrow window gets whatever this says.
	side: types.optional(types.enumeration('ScrollMenuSide', ['start', 'end']), 'start')
	# how wide the menu column is, as any CSS length
	menuWidth: types.optional(types.string, '220px')
	# What the menu is for, for a reader meeting it on its own.
	label: types.optional(types.string, '')
	# How far below the top of the content a section counts as the one you are reading. A page
	# with a sticky header of its own wants this at about that header's height.
	offset: types.optional(types.number, 0)
}).views(do(store)
	{
		get usable
			store.sections.filter(do(section) !section.disabled)

		# The section the menu is marking: the one named, if it is still there, else the first.
		get currentKey
			const named = store.current and store.sections.find(do(section) section.key == store.current)
			return named.key if named and !named.disabled
			store.usable.length ? store.usable[0].key : ''

		get currentIndex
			store.sections.findIndex(do(section) section.key == store.currentKey)

		get sideClass
			"spectrum-ScrollMenu--{store.side}"

		# what a page is handed when the menu moves
		get detail # type: { key: string, index: number }
			{ key: store.currentKey, index: store.currentIndex }
	}
).actions(do(store)
	{
		...storeActions(store)

		setSections: do(sections)
			store.sections.replace(sections or [])

		select: do(key)
			store.current = key or ''
	}
)

# A ScrollMenuStore from loose values (invalid ones are dropped instead of throwing).
export const createScrollMenuStore = storeFactory(ScrollMenuStore)
