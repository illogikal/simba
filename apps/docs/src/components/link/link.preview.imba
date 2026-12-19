import { Link, LinkStore } from 'simba/link'

# Renders a Link for the docs from the playground's values (see link.docs.ts),
# carried into the tag by one LinkStore.
export tag LinkPreview
	prop values = {}
	prop styleText = ''

	store = LinkStore.create!

	def render
		store.update(values)
		<self>
			<Link store=store style=styleText>
