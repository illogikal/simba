import { Switch, SwitchStore } from 'simba/switch'

# Renders a Switch for the docs from the playground's values (see switch.docs.ts), carried
# into the tag by one SwitchStore.
export tag SwitchPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = SwitchStore.create!

	# the values as they were last pushed into the store: pushing them on every render would
	# undo a flick, because `checked` is a value of the playground's too
	#applied = ''

	def flicked e
		return unless change
		change('checked', e.detail.checked)

	def render
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update(values)
		<self>
			<Switch store=store style=styleText @change=flicked>
