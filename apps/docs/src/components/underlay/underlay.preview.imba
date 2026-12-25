import { Underlay, UnderlayStore } from 'simba/underlay'
import { t } from '../../i18n/index'

# Renders an Underlay for the docs from the playground's values (see underlay.docs.ts), carried
# into the tag by one UnderlayStore. It is kept to a small panel of text (`contained`), so the
# docs page under it stays usable and the dimming has something to dim.
export tag UnderlayPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = UnderlayStore.create!

	# a press on it shuts it, as a page would, and the playground hears about it
	def pressed
		store.set('open', no)
		change('open', no) if change

	def render
		store.update(values)
		<self.docs-UnderlayDemo>
			<p.docs-UnderlayDemo-text> t("components.underlay.demo.text")
			<Underlay store=store style=styleText @press=pressed>

global css .docs-UnderlayDemo
	position: relative
	inline-size: 280px
	padding: 24px
	border-radius: 8px
	overflow: hidden
	background: var(--spectrum-background-layer-2-color)

global css .docs-UnderlayDemo-text
	margin: 0
	font-size: var(--spectrum-font-size-100)
