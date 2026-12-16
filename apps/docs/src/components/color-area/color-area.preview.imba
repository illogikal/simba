import { ColorArea, ColorAreaStore } from 'simba/color-area'
import { changedValues } from '../../docs/preview-values'
import { ColorReadout } from '../../docs/color-readout'

# Renders a ColorArea for the docs from the playground's values (see color-area.docs.ts),
# carried into the tag by one ColorAreaStore, with everything it is picking shown underneath —
# the same object a page gets on `input` and `change`.
#
# Only what the playground actually changed is pushed into the store. Pushing the lot would
# undo a drag — the axes are fields of the playground's too — so turning `disabled` on would
# send the handle back to where the preset left it.
export tag ColorAreaPreview
	prop values = {}
	prop styleText = ''

	store = ColorAreaStore.create!

	#applied = {}

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.isn-ColorPreview>
			<ColorArea store=store style=styleText @input=imba.commit! @change=imba.commit!>
			<ColorReadout detail=store.detail>
