# All of the Well's styles: Spectrum's well CSS, copied into Imba by `bun run styles`, and the
# tag's own rules in the file's "Local styles" section.
import './well.styles'
import { WellStore } from './well.store'
import { connectStore } from '../../lib/store-tag'

export * from './well.store'

# Spectrum well: a quiet frame that sets something apart from the page round it — a code
# sample, a preview, a player. Its content is its children; its data lives in a WellStore
# (well.store.imba):
#
#   <Well> <p> "Anything at all."
#   <Well padding='none'> <AudioPlayer …>
#   <Well label='Preview'> …                 # a named region for a screen reader
export tag Well
	def rendered
		# a dashed attribute written as `null` reaches the page as the word (COMPONENT_NOTES)
		if store.label
			self.setAttribute('aria-label', store.label)
		else
			self.removeAttribute('aria-label')

	<self.spectrum-Well .spectrum-Well--noPadding=(store.padding == 'none') role=store.role>
		<slot>

connectStore(Well, WellStore)
