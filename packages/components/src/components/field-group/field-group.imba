# All of the FieldGroup's styles: Spectrum's field group CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section. The help
# text under the group is a <HelpText>, which brings its own styles.
import './field-group.styles'
import { FieldGroupStore } from './field-group.store'
import { connectStore } from '../../lib/store-tag'
import { FieldLabel } from '../field-label/field-label'
import { HelpText } from '../help-text/help-text'

export * from './field-group.store'

# Spectrum field group: the set of fields that answer one question, with a name over them and
# the words underneath that say what is expected — or what went wrong.
#
#   <FieldGroup label='Notify me' helpText='We will only write about this order'>
#     <Checkbox label='By email'>
#     <Checkbox label='By text'>
#
#   <FieldGroup label='Size' horizontal validation='invalid' errorText='Pick a size'>…
#   <FieldGroup label='Delivery' sideLabel>…
#
# All of its data lives in a FieldGroupStore (field-group.store.imba).
#
# **It is the first thing in the library that can say *why*.** Every field carries
# `validation` (lib/field.ts) and draws a ring when it is invalid, but a ring says only that
# something is wrong. A group puts the words under it: `errorText` while it is invalid, and
# `helpText` the rest of the time.
#
# It is a `role='group'` rather than a `radiogroup`, because what goes in it is the page's
# business — checkboxes, radios, two text fields that make a range. A page putting radios in
# one should set `role='radiogroup'` on the tag itself.
#
# The words underneath are tied to the group with `aria-describedby`, so a reader moving onto
# a field inside it is told the help, not just the field's own name.
export tag FieldGroup
	# an id of this group's own, so `aria-describedby` has something to point at. Generated
	# once per element rather than per render, or the pointer would change under the reader.
	get helpId
		#helpId ||= "isn-field-group-help-{Math.random!.toString(36).slice(2, 9)}"

	def render
		<self.spectrum-FieldGroup-host>
			<div.spectrum-FieldGroup.{store.layoutClass}.{store.labelClass}.{store.sizeClass}
				.spectrum-FieldGroup-host--disabled=store.disabled
				role='group'
				ariaInvalid=store.ariaInvalid
				# dashed, not `ariaDescribedBy`: that property name does not reflect, so the
				# attribute would never reach the element (packages/components/test/aria-names.test.ts)
				aria-describedby=(store.showsHelp ? helpId : '')
			>
				if store.label
					<FieldLabel
						size=store.size
						label=store.label
						required=store.required
						disabled=store.disabled
						side=(store.sideLabel ? 'left' : 'none')
					>
				<div.spectrum-FieldGroupInputLayout.spectrum-FieldGroup-items>
					<slot>
				if store.showsHelp
					<HelpText.spectrum-FieldGroup-help
						id=helpId
						size=store.size
						variant=store.helpVariant
						icon=store.showsErrorIcon
						disabled=store.disabled
					> store.shownHelp

connectStore(FieldGroup, FieldGroupStore)
