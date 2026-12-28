# All of the FieldLabel's styles: Spectrum's field label CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './field-label.styles'
import { FieldLabelStore } from './field-label.store'
import { connectStore } from '../../lib/store-tag'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'
import { markFieldHelp } from '../../lib/field'

export * from './field-label.store'

# The asterisk Spectrum shows after a required field's name: its own Asterisk75 UI icon, which
# the class sizes from the asterisk token.
tag RequiredMark
	prop name = 'Asterisk75'
	prop markClass = 'spectrum-UIIcon-Asterisk75'

	<self.spectrum-FieldLabel-required>
		<svg.spectrum-FieldLabel-requiredIcon.spectrum-UIIcon.{markClass}
			viewBox=uiIconBox(name)
			aria-hidden='true'
			focusable='false'
		>
			for part in uiIcon(name)
				<path d=part.d transform=part.transform
					.spectrum-UIIcon--medium=(part.scale == 'medium')
					.spectrum-UIIcon--large=(part.scale == 'large')
				>

# Spectrum field label: the small text that names a field, and the asterisk that marks it
# required. All of its data lives in a FieldLabelStore (field-label.store.imba):
#
#   <FieldLabel label='Email' forId='email' required>   # a <label for="email">
#   <FieldLabel label='2 selected'>                     # standing text, a <span>
#   <FieldLabel label='Email' side='left' size='S'>     # beside the field, not above it
#
# Children replace the label text, for a label that needs more than a string. A ContextualHelp
# in the `contextualHelp` slot sits after the label, outside the <label> itself, so its button's
# name doesn't become part of the field's:
#
#   <FieldLabel label='Email' forId='email'>
#       <ContextualHelp slot='contextualHelp' heading='Email' body='Where the receipts go.'>
#
# The fields that draw their label with a FieldLabel (TextField, TextArea, Stepper, DatePicker)
# pass their own `contextualHelp` slot on to it, and Picker, ComboBox and Search draw theirs the
# same way, so every field takes one.
export tag FieldLabel
	# The help sits beside the label only when there is one: an empty slot leaves the label as it
	# was (a custom element can't ask CSS whether its slot is filled, so it is marked here).
	def rendered
		# the tag itself is the row: it becomes a flex row once there is help (lib/field.ts)
		markFieldHelp($help, self)

	<self.spectrum-FieldLabel-host>
		if store.labelsAControl
			<label.spectrum-FieldLabel.{store.sizeClass}.{store.sideClass}
				.is-disabled=store.disabled
				for=store.forId
			>
				<slot> store.label
				<RequiredMark name=store.asteriskName markClass=store.asteriskClass> if store.required
		else
			# standing text: a <label> that labels nothing is a promise it can't keep
			<span.spectrum-FieldLabel.{store.sizeClass}.{store.sideClass}
				.is-disabled=store.disabled
			>
				<slot> store.label
				<RequiredMark name=store.asteriskName markClass=store.asteriskClass> if store.required
		<span$help.isn-FieldLabel-help>
			<slot name='contextualHelp'>

connectStore(FieldLabel, FieldLabelStore)
