import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything a Typography block holds is its children: Headings, Bodies, Details and Codes, with
# Spectrum's spacing between them. `<Typography lang='ja'>`
export const TypographyStore = types.model('TypographyStore', {
	# The language the text in it is in. Spectrum sets Chinese, Japanese and Korean in its CJK
	# faces and sizes, and Arabic and Hebrew in theirs, by the language of the block; empty
	# leaves it to the page's.
	lang: types.optional(types.string, '')
}).actions(do(store)
	{
		...storeActions(store)
	}
)

# A TypographyStore from loose values (invalid ones are dropped instead of throwing).
export const createTypographyStore = storeFactory(TypographyStore)
