import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const BODY_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL']

# Everything a Body shows: running text, in Spectrum's type scale. Its words are its children, or `text`.
export const BodyStore = types.model('BodyStore', {
	# The words, when the tag has no children of its own (children win).
	text: types.optional(types.string, '')
	size: types.optional(types.enumeration('BodySize', BODY_SIZES), 'M')
	# Set in Spectrum's serif rather than its sans.
	serif: types.optional(types.boolean, no)
	# Spectrum's two variants, which can be had together: stronger, and emphasized (italic in
	# Latin scripts, a heavier weight in CJK ones, as Spectrum's own rules have it).
	strong: types.optional(types.boolean, no)
	emphasized: types.optional(types.boolean, no)
	# A color of its own for the words, any CSS color, through Spectrum's
	# `--mod-body-font-color` hook. Empty is Spectrum's.
	color: types.optional(types.string, '')
	# In the line of the text around it rather than a block of its own.
	inline: types.optional(types.boolean, no)
	# None of the space Spectrum puts above and below it in a Typography block, through its
	# `--mod-body-margin-start` and `-end` hooks.
	noMargin: types.optional(types.boolean, no)
}).views(do(store)
	{
		# Spectrum's own hooks for the color and the margins, set on the element itself
		get hookStyle
			const parts = []
			const color = store.color.trim!
			parts.push("--mod-body-font-color: {color}") if color
			parts.push('--mod-body-margin-start: 0', '--mod-body-margin-end: 0') if store.noMargin
			parts.join('; ')

		# Spectrum's classes for the size and the glyph.
		get classes
			const parts = ["spectrum-Body--size{store.size}"]
			parts.push('spectrum-Body--serif') if store.serif
			parts.join(' ')
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A BodyStore from loose values (invalid ones are dropped instead of throwing).
export const createBodyStore = storeFactory(BodyStore)
