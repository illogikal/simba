# All of the HelpText's styles: Spectrum's help text CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './help-text.styles'
import { HelpTextStore } from './help-text.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'

export * from './help-text.store'

# Spectrum help text: the words under a field that say what is expected — or what went wrong.
# All of its data lives in a HelpTextStore (help-text.store.imba):
# <HelpText size='L'> "Label"  or  <HelpText store=myStore>
#
# A field that owns one points at it with aria-describedby, so give it an id:
# <HelpText id='email-help' variant='negative' icon> "That address has no @ in it"
export tag HelpText
	<self.isn-HelpText.spectrum-HelpText.{store.sizeClass}.{store.variantClass}
		.is-disabled=store.disabled
		# the dimmed colour is Spectrum's, and it is below the contrast floor on purpose: this
		# says the words belong to something switched off, so a checker skips them rather than
		# reporting a fault that is the design
		ariaDisabled=(store.disabled ? 'true' : null)
	>
		if store.showsIcon
			<Icon.spectrum-HelpText-validationIcon name='AlertTriangle' size=store.size>
		<div.spectrum-HelpText-text> <slot> store.label

connectStore(HelpText, HelpTextStore)
