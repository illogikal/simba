import { Well, WellStore } from 'simba/well'
import { t } from '../../i18n/index'

# Renders a Well for the docs from the playground's values (see well.docs.ts), carried into the
# tag by one WellStore. A well has nothing of its own to show, so it frames a short paragraph.
export tag WellPreview
	prop values = {}
	prop styleText = ''

	store = WellStore.create!

	def render
		store.update(values)
		<self.docs-WellDemo>
			<Well store=store style=styleText>
				<p.docs-WellDemo-text> t("components.well.demo.text")

global css .docs-WellDemo-text
	margin: 0
	font-size: var(--spectrum-font-size-100)
	line-height: var(--spectrum-line-height-100)

# Spectrum gives a well a 240px minimum width, which is wider than a preset's cell. The demo lets
# it fit the cell through Spectrum's own hook; on a page the minimum stands.
global css .docs-WellDemo
	--mod-well-min-width: 0
	max-inline-size: 260px
