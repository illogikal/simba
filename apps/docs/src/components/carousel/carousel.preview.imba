import { Carousel, CarouselStore } from 'simba/carousel'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Carousel for the docs from the playground's values (see carousel.docs.ts), carried
# into the tag by one CarouselStore.
#
# A carousel with nothing in it is two chevrons and no slides, so the preview puts five in.
# They are numbered blocks rather than pictures: what there is to see here is the moving, and
# a number tells you where you are at a glance.
#
# Only what the playground changed is written into the store, so a slide scrolled to by hand
# stays put: writing every value on every render would put `index` back a frame later.
export tag CarouselPreview
	prop values = {}
	prop styleText = ''

	store = CarouselStore.create!

	#applied = {}

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		# A carousel takes the width the page gives it, and the stage centres whatever it is
		# handed — so without a width of its own here it would shrink to its slides and show
		# a 120px-wide picture. A page would give it a column; the preview gives it one too.
		<self.docs-CarouselDemo>
			<Carousel store=store style=styleText>
				for n in [1, 2, 3, 4, 5]
					<div.docs-CarouselDemo-slide
						role='group'
						ariaRoleDescription=t('components.carousel.demo.slide')
						ariaLabel="{n}"
					> n

	# `css self`, not `css .docs-CarouselDemo`: a scoped rule in a tag matches what the tag
	# renders, and the tag's own root element is not one of those.
	css self
		display: block
		inline-size: min(560px, 100%)

	css .docs-CarouselDemo-slide
		display: grid
		place-items: center
		block-size: 160px
		border-radius: var(--spectrum-corner-radius-100)
		background: var(--spectrum-gray-200)
		color: var(--spectrum-gray-700)
		font-size: var(--spectrum-font-size-500)
