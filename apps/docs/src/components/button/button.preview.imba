import { Button, ButtonStore } from 'simba/button'

# Renders a Button for the docs page. The playground's values (see button.docs.ts) are
# copied into one ButtonStore, which carries them into the Button — the same way an app
# would drive a button from its own state.
export tag ButtonPreview
	prop values = {}
	prop styleText = ''

	store = ButtonStore.create!

	# With a successLabel, clicking shows the click → pending → success flow on a pretend
	# 1.5 s save, as `action=` would with a real one.
	def demoSave
		new Promise do(resolve) setTimeout(resolve, 1500)

	#applied = ''

	def render
		# only when the playground changes, so a running pending → success flow isn't reset
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update(values)
		# full width: a form-sized container to fill, so the stage shows the difference
		<self .docs-ButtonPreview--full=store.fullWidth>
			<Button
				store=store
				style=styleText
				action=(store.successLabel ? demoSave.bind(self) : null)
				@click.prevent.if(store.href)
			>
