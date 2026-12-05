import { Icon } from './icon'
import { IconStore } from './icon.store'

# Renders an Icon for the docs from the playground's values (see icon.docs.ts),
# carried into the tag by one IconStore.
export tag IconPreview
	prop values = {}
	prop style_text = ''

	store = IconStore.create!

	def render
		store.update(values)
		<self>
			<Icon store=store style=style_text>
