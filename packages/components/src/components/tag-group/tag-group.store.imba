import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const TAG_GROUP_SIZES = ['S', 'M', 'L']
export const TAG_GROUP_SELECTION = ['none', 'single', 'multiple']

# A list written as one string: one per line, or separated by commas. The same shape the Search
# uses for its chips, so a page can hand either component the same words.
const asList = do(text)
	return [] unless text and text.length > 0
	text.split(/[\n,]/).map(do $1.trim!).filter(do $1.length > 0)

# Everything a TagGroup shows: the tags it lays out, and what the reader may do with them. Add
# a field per attribute; `<TagGroup removable>` sets it.
#
# The words can come from here, as `tags`, or the page can write `<Tag>` children itself. Given
# children, this store lays them out and leaves what they say to them: a page that already has
# its own tags should not have to flatten them into a string first.
export const TagGroupStore = types.model('TagGroupStore', {
	# the tags, one per line or separated by commas
	tags: types.optional(types.string, '')
	label: types.optional(types.string, '')
	size: types.optional(types.enumeration('TagGroupSize', TAG_GROUP_SIZES), 'M')
	# every tag gets a cross
	removable: types.optional(types.boolean, no)
	# Whether tags can be picked, and how many at once. Picking is the reader saying "this one",
	# which is not the same as taking it away.
	selection: types.optional(types.enumeration('TagGroupSelection', TAG_GROUP_SELECTION), 'none')
	# which tags are picked, by the same names as `tags`
	selected: types.optional(types.string, '')
	emphasized: types.optional(types.boolean, no)
	# Every tag drawn in Spectrum's invalid style, for a list the form has turned down as a
	# whole. It marks the tags the group draws from `tags`, as `emphasized` does; a page's own
	# `<Tag>` children say for themselves.
	invalid: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# Which tag the arrow keys are on. One tab stop for the group, then left and right between
	# the tags, which is how a list of chips is got through with a keyboard.
	active: types.optional(types.number, 0)
}).views(do(store)
	{
		get sizeClass
			store.size == 'M' ? '' : "spectrum-TagGroup--size{store.size}"

		get items # type: string[]
			asList(store.tags)

		get selectedItems # type: string[]
			asList(store.selected)

		get picks
			store.selection != 'none'

		get count
			store.items.length

		# Where the arrow keys are, kept inside the list however the tags changed under it.
		get activeIndex
			return -1 if store.count == 0
			Math.min(Math.max(store.active, 0), store.count - 1)

		# What the group is: a list of things to pick from where its tags can be picked, a plain
		# list where it drew them itself, and a group around whatever the page wrote otherwise —
		# a list whose children are not list items is a lie a checker will catch.
		get listRole
			return 'listbox' if store.picks
			store.count > 0 ? 'list' : 'group'

		# What each tag is inside it, which only the tags this group drew can be told.
		get itemRole
			store.picks ? 'option' : 'listitem'

		isSelected: do(name)
			store.selectedItems.indexOf(name) > -1
		# type: (name: string) => boolean
	}
).actions(do(store)
	{
		...storeActions(store)

		# Picks a tag, or unpicks it where it was already picked. Single replaces what
		# was picked; multiple at a time add to it.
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

		# Takes a tag out of the list, and out of what is picked with it.
		remove: do(name)
			const next = store.items.filter(do $1 != name)
			store.set('tags', next.join(','))
			store.set('selected', store.selectedItems.filter(do $1 != name).join(','))
			store.set('active', Math.min(store.active, Math.max(next.length - 1, 0)))
		# type: (name: string) => unknown

		# Moves the arrow keys along the list. It stops at each end rather than wrapping: a list
		# of chips has a first and a last, and jumping between them loses the reader.
		move: do(by)
			return if store.count == 0
			store.set('active', Math.min(Math.max(store.activeIndex + by, 0), store.count - 1))
		# type: (by: number) => unknown

		focusAt: do(index)
			store.set('active', index)
		# type: (index: number) => unknown
	}
)

# A TagGroupStore from loose values (invalid ones are dropped instead of throwing).
export const createTagGroupStore = storeFactory(TagGroupStore)
