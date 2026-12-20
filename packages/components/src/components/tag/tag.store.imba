import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const TAG_SIZES = ['S', 'M', 'L']

# Everything a Tag shows: one thing that has been chosen or applied, drawn as a chip, with an
# optional mark in front of it and a cross to take it away. Add a field per attribute;
# `<Tag size='L'>` sets it.
export const TagStore = types.model('TagStore', {
	label: types.optional(types.string, '')
	size: types.optional(types.enumeration('TagSize', TAG_SIZES), 'M')
	# a workflow icon in front of the words (icon/icon-loader.ts for the names)
	icon: types.optional(types.string, '')
	# a face in front of the words, where the tag stands for a person. A tag shows one or the
	# other: a picture of somebody and a symbol for them say the same thing twice.
	avatar: types.optional(types.string, '')
	# Whether it can be taken away, which is what puts the cross at its end. A tag with no cross
	# is a label; one with a cross is a choice the reader can undo.
	removable: types.optional(types.boolean, no)
	selected: types.optional(types.boolean, no)
	emphasized: types.optional(types.boolean, no)
	# Something is wrong with this one — too many, not allowed, not found. Spectrum draws it in
	# the negative colour, and it is still read out as a tag.
	invalid: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# What it stands for, where the words shown are not the thing itself (an id, a code). It is
	# what goes out with the `remove` event.
	value: types.optional(types.string, '')
	# What this tag is in the list around it: 'listitem' in a plain list, 'option' in one whose
	# tags can be picked. A tag on its own has none, because `role="listitem"` outside a list is
	# a lie a checker will catch — and so is `aria-selected` on anything but an option.
	#
	# Not `role`: every store field becomes a prop of the tag, and a prop called `role` would
	# take the tag's own `<self role=…>` and write it straight back into the store instead of
	# onto the element.
	listRole: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			"spectrum-Tag--size{store.size}"

		# What the tag stands for: its value where one was given, its words otherwise, so a page
		# that gave neither still gets something it can match on.
		get key
			store.value or store.label

		# a face wins over a symbol, since the two in one chip would say the same thing twice
		get showsAvatar
			store.avatar.length > 0

		get showsIcon
			!store.showsAvatar and store.icon.length > 0

		# Whether it says it is picked, which only an option may do.
		get picks
			store.listRole == 'option'

		# the cross is there to be used, so it goes when nothing can be done with it
		get showsClear
			store.removable and !store.disabled
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A TagStore from loose values (invalid ones are dropped instead of throwing).
export const createTagStore = storeFactory(TagStore)
