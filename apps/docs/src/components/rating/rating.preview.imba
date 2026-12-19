import { Rating, RatingStore } from 'simba/rating'
import { changedValues } from '../../docs/preview-values'

# Renders a Rating for the docs from the playground's values (see rating.docs.ts), carried into
# the tag by one RatingStore.
#
# Rating something changes the store, so the playground is told and its `value` field follows.
export tag RatingPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = RatingStore.create!

	#applied = {}

	def rated e
		return unless change
		#applied = { ...#applied, value: e.detail.value }
		change('value', e.detail.value)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<Rating store=store style=styleText @change=rated>
