# All of the Switch's styles: Spectrum's switch CSS, copied into Imba by `bun run styles`, and
# the tag's own rules in the file's "Local styles" section.
import './switch.styles'
import { SwitchStore } from './switch.store'
import { connectStore } from '../../lib/store-tag'
import { HelpText } from '../help-text/help-text'

export * from './switch.store'

# Spectrum switch: a setting that takes effect the moment it is flicked. Its own data lives in
# a SwitchStore (switch.store.imba).
#
#   <Switch label='Wi-Fi' checked @change=(do settings.wifi = $1.detail.checked)>
#   <Switch store=sound emphasized size='L'>
#   <Switch label='Aeroplane mode' labelFirst fullWidth>
#
# A switch is for a setting that applies at once; a checkbox is for a choice a form will send
# later. That difference is why this has no validation and no half-ticked state.
#
# It is a real checkbox input under Spectrum's drawing, so it is reached, flicked and read out
# the way the browser does it. A read-only switch is not disabled: it keeps its colour and its
# place in the tab order, the flick is undone, and `aria-readonly` says why.
export tag Switch
	get input
		$input

	def focus
		$input and $input.focus!

	def handleChange e
		# the input's own `change` bubbles too, and a page listening for one event would get
		# two — one of them without the detail it expects
		e.stopPropagation!
		if store.readOnly
			# the browser has already flipped it: put it back
			e.preventDefault!
			$input.checked = store.checked
			return
		store.toggle!
		emit('change', { checked: store.checked, value: store.value })

	def rendered
		# the input follows the store, whoever moved it
		$input.checked = store.checked if $input

	<self.spectrum-Switch-host
		.is-full-width=store.fullWidth
		.spectrum-Switch-host--labelFirst=store.labelFirst
	>
		<label.spectrum-Switch.{store.sizeClass}
			.spectrum-Switch--emphasized=store.emphasized
			.is-readOnly=store.readOnly
			.is-disabled=store.disabled
		>
			<input$input.spectrum-Switch-input
				type='checkbox'
				role='switch'
				name=(store.name or null)
				value=store.value
				disabled=store.disabled
				# 'false', not null: a dashed attribute set to null is written out as the word
				# "null", which is not a value aria-readonly has
				aria-readonly=(store.readOnly ? 'true' : 'false')
				@change=handleChange
			>
			<span.spectrum-Switch-switch>
			if store.label
				<span.spectrum-Switch-label> store.label
		if store.helpText
			<HelpText.spectrum-Switch-help
				label=store.helpText
				size=store.size
				disabled=store.disabled
			>

connectStore(Switch, SwitchStore)
