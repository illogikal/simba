import { Flag, FlagStore } from 'simba/flag'

# Renders a Flag for the docs from the playground's values (see flag.docs.ts), through one
# FlagStore. The flags are the `flags` packs the docs register at start-up (main.imba,
# simba/icon-sets).
export tag FlagPreview
	prop values = {}
	prop styleText = ''

	store = FlagStore.create!

	def render
		store.update(values)
		<self>
			<Flag store=store style=styleText>
