# All of the FieldLabel's styles: Spectrum's field label CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './field-label.styles'
import { FieldLabelStore } from './field-label.store'
import { connectStore } from '../../lib/store-tag'

export * from './field-label.store'

# The asterisk Spectrum shows after a required field's name. It is drawn here because Spectrum's
# CSS colours and spaces the glyph but never sizes it.
tag RequiredMark
	prop size = 8

	<self.isn-FieldLabel-required>
		<svg.spectrum-FieldLabel-requiredIcon
			viewBox='0 0 10 10'
			width=size
			height=size
			fill='none'
			stroke='currentColor'
			stroke-width='1.4'
			stroke-linecap='round'
			aria-hidden='true'
			focusable='false'
		>
			<path d='M5 1.4v7.2M1.9 3.2l6.2 3.6M8.1 3.2L1.9 6.8'>

# Spectrum field label: the small text that names a field, and the asterisk that marks it
# required. All of its data lives in a FieldLabelStore (field-label.store.imba):
#
#   <FieldLabel label='Email' forId='email' required>   # a <label for="email">
#   <FieldLabel label='2 selected'>                     # standing text, a <span>
#   <FieldLabel label='Email' side='left' size='S'>     # beside the field, not above it
#
# Children replace the label text, for a label that needs more than a string.
export tag FieldLabel
	<self.isn-FieldLabel>
		if store.labelsAControl
			<label.spectrum-FieldLabel.{store.sizeClass}.{store.sideClass}
				.is-disabled=store.disabled
				for=store.forId
			>
				<slot> store.label
				<RequiredMark size=store.asteriskSize> if store.required
		else
			# standing text: a <label> that labels nothing is a promise it can't keep
			<span.spectrum-FieldLabel.{store.sizeClass}.{store.sideClass}
				.is-disabled=store.disabled
			>
				<slot> store.label
				<RequiredMark size=store.asteriskSize> if store.required

connectStore(FieldLabel, FieldLabelStore)
