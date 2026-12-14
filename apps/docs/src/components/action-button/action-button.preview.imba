import { ActionButton, ActionButtonStore } from 'simba/action-button'

# Renders an ActionButton for the docs page. The playground's values (see action-button.docs.ts)
# are copied into one ActionButtonStore, which carries them into the button — the same way an
# app would drive one from its own state.
export tag ActionButtonPreview
	prop values = {}
	prop styleText = ''

	store = ActionButtonStore.create!

	# With a successLabel, clicking shows the click → pending → outcome flow on a pretend
	# 1.5 s save, as `action=` would with a real one. With an errorLabel too, that save fails,
	# so the failure (and its shake) can be seen without breaking anything.
	def demoSave
		new Promise do(resolve, reject)
			setTimeout(&, 1500) do
				store.errorLabel ? reject(new Error('demo')) : resolve(yes)

	# `action=` would rethrow the demo failure, and an unhandled rejection in the docs is
	# noise in the console (and a failing test). The run is driven from here instead, so the
	# button shows the error and the error stops with the demo that caused it.
	def demo
		return unless store.successLabel
		try
			await store.run(demoSave.bind(self))
		catch error
			yes

	#applied = ''

	def render
		# only when the playground changes, so a running pending → outcome flow isn't reset
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update(values)
		<self>
			<ActionButton store=store style=styleText @click=demo>
