import { Skeleton, SkeletonStore } from 'simba/skeleton'

# Renders a Skeleton for the docs from the playground's values (see skeleton.docs.ts), carried
# into the tag by one SkeletonStore. It takes the width of what holds it, so the preview gives
# it a panel as wide as a column of content.
export tag SkeletonPreview
	prop values = {}
	prop styleText = ''

	store = SkeletonStore.create!

	css self
		display: block
		inline-size: 100%
		max-inline-size: 640px

	def render
		store.update(values)
		<self>
			<Skeleton store=store style=styleText>
