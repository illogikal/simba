import { Loading, LoadingStore } from 'simba/loading'
import { t } from '../../i18n/index'

# Renders a Loading for the docs from the playground's values (see loading.docs.ts),
# carried into the tag by one LoadingStore.
#
# The spinner is drawn inside a panel with words in it, because that is what the placements
# are about: `center` needs something to be in the middle of, and `fill` needs something to
# cover. The panel is transformed, which is what keeps a `screen` spinner inside this demo
# rather than over the whole docs page: a transform makes `position: fixed` land on the
# transformed box instead of the window.
export tag LoadingPreview
	prop values = {}
	prop styleText = ''

	store = LoadingStore.create!

	css self
		display: block
		inline-size: 100%

	css .panel
		position: relative
		transform: translateZ(0)
		overflow: hidden
		block-size: 180px
		padding: 16px
		border: 1px solid var(--spectrum-gray-300)
		border-radius: var(--spectrum-corner-radius-100)
		background: var(--spectrum-background-layer-2-color)
		color: var(--spectrum-neutral-content-color-default)
		font-family: var(--spectrum-sans-font-family-stack)
		font-size: var(--spectrum-font-size-100)

	css .line
		block-size: 10px
		margin-block-end: 10px
		border-radius: 4px
		background: var(--spectrum-gray-200)

	def render
		store.update(values)
		<self>
			<div.panel style=styleText>
				<p [m:0 mbe:12px]> t('components.loading.demo.panel')
				for n in [0, 1, 2, 3]
					<div.line [inline-size: {90 - n * 12}%]>
				<Loading store=store>
