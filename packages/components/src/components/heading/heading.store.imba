import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const HEADING_SIZES = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL']
# Spectrum's two other weights for a heading; `default` is its own.
export const HEADING_WEIGHTS = ['default', 'heavy', 'light']

# Everything a Heading shows: the title of a page or a section, in Spectrum's type scale. Its words are its children, or `text`.
export const HeadingStore = types.model('HeadingStore', {
	# The words, when the tag has no children of its own (children win).
	text: types.optional(types.string, '')
	size: types.optional(types.enumeration('HeadingSize', HEADING_SIZES), 'M')
	weight: types.optional(types.enumeration('HeadingWeight', HEADING_WEIGHTS), 'default')
	# Set in Spectrum's serif rather than its sans.
	serif: types.optional(types.boolean, no)
	# Spectrum's two variants, which can be had together: stronger, and emphasized (italic in
	# Latin scripts, a heavier weight in CJK ones, as Spectrum's own rules have it).
	strong: types.optional(types.boolean, no)
	emphasized: types.optional(types.boolean, no)
	# Which heading it is in the page's outline, h1 to h6. 0 works it out from the size, as
	# the old imba-spectrum one did: XL and up an h1, L an h2, M an h3, S an h4, XS an h5,
	# XXS an h6. Set it when the outline and the look disagree.
	level: types.optional(types.number, 0)
	# A color of its own for the words, any CSS color, through Spectrum's
	# `--mod-heading-font-color` hook. Empty is Spectrum's.
	color: types.optional(types.string, '')
	# In the line of the text around it rather than a block of its own.
	inline: types.optional(types.boolean, no)
	# None of the space Spectrum puts above and below it in a Typography block, through its
	# `--mod-heading-margin-start` and `-end` hooks.
	noMargin: types.optional(types.boolean, no)
}).views(do(store)
	{
		# Spectrum's own hooks for the color and the margins, set on the element itself
		get hookStyle
			const parts = []
			const color = store.color.trim!
			parts.push("--mod-heading-font-color: {color}") if color
			parts.push('--mod-heading-margin-start: 0', '--mod-heading-margin-end: 0') if store.noMargin
			parts.join('; ')

		# Spectrum's classes for the size, the weight and the glyph.
		get classes
			const parts = ["spectrum-Heading--size{store.size}"]
			parts.push("spectrum-Heading--{store.weight}") unless store.weight == 'default'
			parts.push('spectrum-Heading--serif') if store.serif
			parts.join(' ')

		# The heading level the outline gets: the one asked for, or the one its size suggests.
		get shownLevel
			const asked = Math.round(store.level)
			return asked if asked >= 1 and asked <= 6
			({ XXXL: 1, XXL: 1, XL: 1, L: 2, M: 3, S: 4, XS: 5, XXS: 6 })[store.size] or 3
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A HeadingStore from loose values (invalid ones are dropped instead of throwing).
export const createHeadingStore = storeFactory(HeadingStore)
