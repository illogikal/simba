import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# The colours a Tag can take, which are the Badge's: the six that mean something, then the hues
# that mean whatever a page decides. Each one has a soft form as well, set by `soft`.
export const TAG_SEMANTIC_COLORS = ['accent', 'informative', 'neutral', 'positive', 'notice', 'negative']

export const TAG_HUE_COLORS = [
	'gray'
	'red'
	'orange'
	'yellow'
	'chartreuse'
	'celery'
	'green'
	'seafoam'
	'cyan'
	'blue'
	'indigo'
	'purple'
	'fuchsia'
	'magenta'
]

# `none` first: a tag without a colour is the ordinary grey one, which is most of them.
export const TAG_COLORS = ['none'].concat(TAG_SEMANTIC_COLORS).concat(TAG_HUE_COLORS)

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

	# One of TAG_COLORS. `emphasized` still does what it did: a colour says which tag this is,
	# emphasis says it matters.
	color: types.optional(types.enumeration('TagColor', TAG_COLORS), 'none')
	# The same colour held back: a tint behind the words rather than under them.
	soft: types.optional(types.boolean, no)
	# A colour of the page's own, as any CSS colour. It beats `color`, and it beats
	# `--mod-tag-color` set in a stylesheet, because a prop written beside the tag should.
	ownColor: types.optional(types.string, '')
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
		# the colour class: the page's own colour, or one of the named ones, each with a soft form
		get colorClass
			let name = store.ownColor ? 'own' : (store.color == 'none' ? '' : store.color)
			name ? "spectrum-Tag--{name}{store.soft ? '-soft' : ''}" : ''

		# The page's own colour, written as an inline style so that it beats a stylesheet: a prop
		# set beside the tag should outrank `--mod-tag-*` set somewhere else, and inline is the
		# only way to say that without guessing at specificity. Soft holds the hue behind the
		# words instead of under them.
		get ownColorStyle
			return '' unless store.ownColor
			let own = store.ownColor
			if store.soft
				"--mod-tag-background-color: color-mix(in srgb, {own} 20%, transparent); --mod-tag-border-color: color-mix(in srgb, {own} 45%, transparent); --mod-tag-content-color: {own}"
			else
				"--mod-tag-background-color: {own}; --mod-tag-border-color: {own}; --mod-tag-content-color: var(--spectrum-white)"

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
