import { Avatar, AvatarStore } from 'simba/avatar'

# Renders a Avatar for the docs from the playground's values (see avatar.docs.ts),
# carried into the tag by one AvatarStore.
export tag AvatarPreview
	prop values = {}
	prop styleText = ''

	store = AvatarStore.create!

	def render
		store.update(values)
		<self>
			<Avatar store=store style=styleText>
