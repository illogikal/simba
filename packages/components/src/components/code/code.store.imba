import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const CODE_SIZES = ['XS', 'S', 'M', 'L', 'XL']

# Everything a Code shows: a name, a value or a line of code, in Spectrum's code face. Its words are its children, or `text`.
export const CodeStore = types.model('CodeStore', {
	# The words, when the tag has no children of its own (children win).
	text: types.optional(types.string, '')
	size: types.optional(types.enumeration('CodeSize', CODE_SIZES), 'M')
	# Spectrum's two variants, which can be had together: stronger, and emphasized (italic in
	# Latin scripts, a heavier weight in CJK ones, as Spectrum's own rules have it).
	strong: types.optional(types.boolean, no)
	emphasized: types.optional(types.boolean, no)
	# A color of its own for the words, any CSS color, through Spectrum's
	# `--mod-code-font-color` hook. Empty is Spectrum's.
	color: types.optional(types.string, '')
	# In the line of the text around it rather than a block of its own.
	inline: types.optional(types.boolean, no)
	# None of the space Spectrum puts above and below it in a Typography block, through its
	# `--mod-code-margin-start` and `-end` hooks.
	noMargin: types.optional(types.boolean, no)
	# A block of code that keeps its line breaks and spaces, in a <pre>.
	pre: types.optional(types.boolean, no)
}).views(do(store)
	{
		# Spectrum's own hooks for the color and the margins, set on the element itself
		get hookStyle
			const parts = []
			const color = store.color.trim!
			parts.push("--mod-code-font-color: {color}") if color
			parts.push('--mod-code-margin-start: 0', '--mod-code-margin-end: 0') if store.noMargin
			parts.join('; ')

		# Spectrum's classes for the size.
		get classes
			const parts = ["spectrum-Code--size{store.size}"]
			parts.join(' ')
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A CodeStore from loose values (invalid ones are dropped instead of throwing).
export const createCodeStore = storeFactory(CodeStore)
