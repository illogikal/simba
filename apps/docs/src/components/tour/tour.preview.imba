import { Tour, TourStore } from 'simba/tour'
import { Button } from 'simba/button'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Tour for the docs from the playground's values (see tour.docs.ts), carried into
# the tag by one TourStore.
#
# A tour is a thing that happens *to* a page, so the preview is a small page for it to happen
# to: three things to point at, and a button that starts the walk around them.
export tag TourPreview
	prop values = {}
	prop styleText = ''

	store = TourStore.create!

	#applied = {}

	get steps
		[
			{
				target: '.isn-TourDemo-filters'
				title: t('components.tour.demo.filtersTitle')
				content: t('components.tour.demo.filters')
			}
			{
				target: '.isn-TourDemo-save'
				title: t('components.tour.demo.saveTitle')
				content: t('components.tour.demo.save')
			}
			{
				target: '.isn-TourDemo-share'
				title: t('components.tour.demo.shareTitle')
				content: t('components.tour.demo.share')
			}
		]

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		store.setSteps(steps)
		<self.isn-TourDemo>
			<div.isn-TourDemo-bar>
				<div.isn-TourDemo-thing.isn-TourDemo-filters> t('components.tour.demo.filtersTitle')
				<div.isn-TourDemo-thing.isn-TourDemo-save> t('components.tour.demo.saveTitle')
				<div.isn-TourDemo-thing.isn-TourDemo-share> t('components.tour.demo.shareTitle')
			<Button variant='accent' @click=(store.start!)> t('components.tour.demo.start')
			<Tour store=store style=styleText>

	css self
		display: flex
		flex-direction: column
		align-items: center
		gap: var(--spectrum-spacing-300)

	css .isn-TourDemo-bar
		display: flex
		gap: var(--spectrum-spacing-200)

	css .isn-TourDemo-thing
		padding: var(--spectrum-spacing-100) var(--spectrum-spacing-200)
		border-radius: var(--spectrum-corner-radius-100)
		background: var(--spectrum-gray-200)
		color: var(--spectrum-gray-800)
		font-size: var(--spectrum-font-size-100)
