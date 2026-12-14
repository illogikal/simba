import { Badge, BadgeStore } from 'simba/badge'

# Renders a Badge for the docs from the playground's values (see badge.docs.ts),
# carried into the tag by one BadgeStore.
export tag BadgePreview
	prop values = {}
	prop styleText = ''

	store = BadgeStore.create!

	def render
		store.update(values)
		<self>
			<Badge store=store style=styleText>
