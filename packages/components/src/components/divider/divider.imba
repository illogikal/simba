# All of the Divider's styles: Spectrum's divider CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './divider.styles'
import { DividerStore } from './divider.store'
import { connectStore } from '../../lib/store-tag'

export * from './divider.store'

# Spectrum divider: the rule between two groups of things.
#
#   <Divider>
#   <Divider size='L'>
#   <Divider vertical>                     # between two columns, in a flex row
#   <Divider static='white'>               # over a photograph
#   <Divider label='or'>                   # words in the middle, a rule either side
#
# All of its data lives in a DividerStore (divider.store.imba).
#
# It is an `<hr>`, which is what a reader's software is listening for: a thematic break. A
# labelled one is still one break, so the words sit between two halves of the same rule and
# the pair is marked `aria-hidden`, leaving one `<hr>` with the label as its accessible name
# rather than two rules and some loose text.
export tag Divider
	get classes
		"{store.sizeClass} {store.staticClass}".trim!

	<self.spectrum-Divider-host
		.spectrum-Divider-host--labelled=store.hasLabel
		.spectrum-Divider-host--vertical=store.vertical
	>
		if store.hasLabel
			<hr.spectrum-Divider.{classes}.spectrum-Divider-rule aria-hidden='true'>
			<span.spectrum-Divider-label> (<slot> store.label)
			<hr.spectrum-Divider.{classes}.spectrum-Divider-rule aria-hidden='true'>
		else
			<hr.spectrum-Divider.{classes}
				.spectrum-Divider--vertical=store.vertical
				ariaLabel=(store.label or null)
			>

connectStore(Divider, DividerStore)
