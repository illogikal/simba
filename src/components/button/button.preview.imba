import { Button } from './button'
import { ButtonStore } from './button.store'

# Renders a Button for the docs page. The playground's values (see button.docs.ts) are
# copied into one ButtonStore, which carries them into the Button — the same way an app
# would drive a button from its own state.
export tag ButtonPreview
	prop values = {}
	prop style_text = ''

	store = ButtonStore.create!

	def render
		store.update(values)
		<self>
			<Button
				store=store
				style=style_text
				@click.prevent.if(store.href)
			>
