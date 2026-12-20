import { types } from 'mobx-state-tree'
import { ILLUSTRATIONS as ILLUSTRATION_NAMES } from './illustrations.generated'
import { storeActions, storeFactory } from '../../lib/store-tag'

# The drawings the component carries. Spectrum ships none in CSS — its illustrations are a
# separate library — so these are simba's own line drawings, in the same spirit: one weight
# of stroke, no fill, and `currentColor`, so they follow the theme and the text colour.
# 'none' leaves the picture to you: put one in the `illustration` slot.
# Every drawing a message can show: Adobe's own illustrations, plus `none` for a message with
# words only. The drawings themselves come from illustrations.generated.ts.
export const ILLUSTRATIONS = ['none', ...ILLUSTRATION_NAMES]

# Everything an IllustratedMessage shows. Add a field per attribute;
# `<IllustratedMessage illustration='error'>` sets it.
export const IllustratedMessageStore = types.model('IllustratedMessageStore', {
	heading: types.optional(types.string, '')
	description: types.optional(types.string, '')
	illustration: types.optional(types.enumeration('Illustration', ILLUSTRATIONS), 'none')
	# makes room under the words for a button, and nudges the drawing up to pay for it
	cta: types.optional(types.boolean, no)
}).views(do(store)
	{
		get showsIllustration
			store.illustration != 'none'
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# An IllustratedMessageStore from loose values (invalid ones are dropped instead of throwing).
export const createIllustratedMessageStore = storeFactory(IllustratedMessageStore)
