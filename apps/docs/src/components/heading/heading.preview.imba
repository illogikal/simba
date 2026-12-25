import { Heading, HeadingStore } from 'simba/heading'

# Renders a Heading for the docs from the playground's values (see heading.docs.ts),
# carried into the tag by one HeadingStore.
#
# The stage sits under the page's own h1, so a heading left to pick its level from its size
# (an h3 for M, an h1 for XXXL) would skip a level there or start the page again, and a screen
# reader's outline of the docs would be wrong. Here an auto level is an h2; a level set in the
# playground is kept. The level a size picks on a page is what the API tab explains.
export tag HeadingPreview
	prop values = {}
	prop styleText = ''

	store = HeadingStore.create!

	def render
		store.update({ ...values, level: values.level or 2 })
		<self>
			<Heading store=store style=styleText>
