import { Checkbox, CheckboxStore } from 'simba/checkbox'

# Renders a Checkbox for the docs from the playground's values (see checkbox.docs.ts),
# carried into the tag by one CheckboxStore.
export tag CheckboxPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = CheckboxStore.create!

	# the values as they were last pushed into the store: pushing them on every render would
	# undo a tick, because `checked` is a value of the playground's too
	#applied = ''

	# ticking the box in the page is the same as changing it in the playground. Both values go
	# back: a tick settles a half-ticked box, so leaving `indeterminate` as it was would push
	# the box straight back to half-ticked on the next render.
	def ticked e
		return unless change
		change('checked', e.detail.checked)
		change('indeterminate', no)

	def render
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update(values)
		<self>
			<Checkbox store=store style=styleText @change=ticked>
