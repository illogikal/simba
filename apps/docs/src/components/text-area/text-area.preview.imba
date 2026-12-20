import { TextArea, TextAreaStore } from 'simba/text-area'
import { changedValues } from '../../docs/preview-values'

# Renders a TextArea for the docs from the playground's values (see text-area.docs.ts), carried
# into the tag by one TextAreaStore. Writing in the page goes back to the playground, so the
# Options tab and the code window show what was typed — and only what the playground changed is
# pushed back in, or every keystroke would be undone by the next render.
export tag TextAreaPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = TextAreaStore.create!

	#applied = {}

	def typed e
		change and change('value', e.detail.value)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<TextArea store=store style=styleText @input=typed>
