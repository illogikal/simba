import { TextField, TextFieldStore } from 'simba/text-field'
import { changedValues } from '../../docs/preview-values'

# Renders a TextField for the docs from the playground's values (see text-field.docs.ts),
# carried into the tag by one TextFieldStore. Writing in the page goes back to the playground,
# so the Options tab and the code window show what was typed — and only what the playground
# changed is pushed back in, or every keystroke would be undone by the next render.
export tag TextFieldPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = TextFieldStore.create!

	#applied = {}

	def typed e
		change and change('value', e.detail.value)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<TextField store=store style=styleText @input=typed>
