import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const DETAIL_SIZES = ['S', 'M', 'L', 'XL']

# Everything a Detail shows: the small capitals that label a group or say when something happened. Its words are its children, or `text`.
export const DetailStore = types.model('DetailStore', {
	# The words, when the tag has no children of its own (children win).
	text: types.optional(types.string, '')
	size: types.optional(types.enumeration('DetailSize', DETAIL_SIZES), 'M')
	# Spectrum's lighter weight for a detail.
	light: types.optional(types.boolean, no)
	# Set in Spectrum's serif rather than its sans.
	serif: types.optional(types.boolean, no)
	# Spectrum's two variants, which can be had together: stronger, and emphasized (italic in
	# Latin scripts, a heavier weight in CJK ones, as Spectrum's own rules have it).
	strong: types.optional(types.boolean, no)
	emphasized: types.optional(types.boolean, no)
	# A color of its own for the words, any CSS color, through Spectrum's
	# `--mod-detail-font-color` hook. Empty is Spectrum's.
	color: types.optional(types.string, '')
	# In the line of the text around it rather than a block of its own.
	inline: types.optional(types.boolean, no)
	# None of the space Spectrum puts above and below it in a Typography block, through its
	# `--mod-detail-margin-start` and `-end` hooks.
	noMargin: types.optional(types.boolean, no)
}).views(do(store)
	{
		# Spectrum's own hooks for the color and the margins, set on the element itself
		get hookStyle
			const parts = []
			const color = store.color.trim!
			parts.push("--mod-detail-font-color: {color}") if color
			parts.push('--mod-detail-margin-start: 0', '--mod-detail-margin-end: 0') if store.noMargin
			parts.join('; ')

		# Spectrum's classes for the size, the lightness and the glyph.
		get classes
			const parts = ["spectrum-Detail--size{store.size}"]
			parts.push('spectrum-Detail--light') if store.light
			parts.push('spectrum-Detail--serif') if store.serif
			parts.join(' ')
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A DetailStore from loose values (invalid ones are dropped instead of throwing).
export const createDetailStore = storeFactory(DetailStore)
