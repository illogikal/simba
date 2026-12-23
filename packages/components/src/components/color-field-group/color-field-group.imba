# All of the ColorFieldGroup's styles: its own rules, plus the color field's, which every row
# of it is. There is no Spectrum CSS for this one — Spectrum has no color field, so it has no
# group of them either.
import './color-field-group.styles'
import '../color-field/color-field.styles'
import '../text-field/text-field.styles'
# the add button and the row handles are real buttons, so they press like every other one of ours
import '../../lib/press.styles'
import { ColorFieldGroupStore } from './color-field-group.store'
import { connectStore } from '../../lib/store-tag'
import { ColorField } from '../color-field/color-field'
import { Button } from '../button/button'
import { CloseButton } from '../close-button/close-button'
import { FieldLabel } from '../field-label/field-label'
import { HelpText } from '../help-text/help-text'

export * from './color-field-group.store'

# A list of colors, one color field to a row, that can be added to, taken from and put in
# another order. Its data lives in a ColorFieldGroupStore (color-field-group.store.imba).
#
#   <ColorFieldGroup label='Brand palette' colors='#663399, #2680eb'>
#   <ColorFieldGroup compact maxColors=6 @change=(do save(e.detail.list))>
#   <ColorFieldGroup variables colors='var(--spectrum-blue-900)'>
#
# **One string, not an array.** `colors` is the same comma-or-newline list the SwatchGroup and
# the ColorField's palette take, so these can be handed each other's values with nothing in
# between. `change` carries both: the string as `colors`, the parts as `list`.
#
# **Order is content.** A palette is read in order, so moving a row is a change to the value like
# any other and is reported the same way.
#
# **Two shapes of row.** The full row is a color field with its own label; `compact` is the
# swatch and the writing alone, which is what thirty rows need and three do not.
export tag ColorFieldGroup
	# The row the keyboard is moving, if any. Dragging lives in the store because every row's
	# drawing depends on it; this does not, because only the row holding it cares.
	#grabbed = -1

	def changed
		emit('change', store.detail)

	def handleRow at, e
		e.stopPropagation!
		store.setAt(at, e.detail and e.detail.value)
		changed!

	def handleRemove at
		store.removeAt(at)
		changed!

	def handleAdd
		return if store.addDisabled
		store.add!
		changed!

	# Dragging. The row being dragged is drawn where it would land rather than where it started,
	# so what is under the pointer is the list that letting go would leave behind.
	def dragStart at, e
		return unless store.editable
		e.dataTransfer.effectAllowed = 'move' if e.dataTransfer
		# Firefox will not start a drag at all unless something is set here
		e.dataTransfer.setData('text/plain', String(at)) if e.dataTransfer
		store.startDrag(at)

	def dragOver at, e
		return unless store.dragging >= 0
		# without this the browser refuses the drop and the row springs back
		e.preventDefault!
		store.dragOver(at)

	def dragEnd
		return unless store.dragging >= 0
		store.endDrag!
		changed!

	# The keyboard way through the same thing: space or enter takes a row, the arrows move it,
	# escape puts it back. A drag that only works with a pointer is a feature half the people
	# using it cannot reach.
	def handleHandleKey at, e
		return unless store.editable
		const key = e.key
		if key == ' ' or key == 'Enter'
			e.preventDefault!
			#grabbed = #grabbed == at ? -1 : at
		elif (key == 'ArrowUp' or key == 'ArrowDown') and #grabbed == at
			e.preventDefault!
			const to = key == 'ArrowUp' ? at - 1 : at + 1
			return if to < 0 or to >= store.count
			store.move(at, to)
			#grabbed = to
			changed!
			# the handle that was pressed has moved with its row, so the focus follows it there
			Promise.resolve!.then(do
				const handles = self.querySelectorAll('.spectrum-ColorFieldGroup-handle')
				handles[to].focus! if handles[to]
			)
		elif key == 'Escape' and #grabbed >= 0
			e.preventDefault!
			#grabbed = -1

	def render
		<self.spectrum-ColorFieldGroup-host
			.{store.sizeClass}
			.is-disabled=store.disabled
			.is-compact=store.compact
		>
			if store.label
				<FieldLabel.spectrum-ColorFieldGroup-label label=store.label size=store.size>
			# The list element only exists when there is a list: a `role='list'` holding a line of
			# prose instead of list items is a list with the wrong children in it, and a screen
			# reader is right to complain.
			if store.count > 0
				<div.spectrum-ColorFieldGroup role='list'>
					for color, at in store.shownList
						<div.spectrum-ColorFieldGroup-row
							role='listitem'
							key=at
							.is-dragging=(store.dragging >= 0 and at == store.dropAt)
							draggable=(store.editable ? 'true' : 'false')
							@dragstart=dragStart(at, e)
							@dragover=dragOver(at, e)
							@drop.prevent=dragEnd
							@dragend=dragEnd
						>
							# The handle is what is pressed to move a row, and the only part of it the
							# keyboard needs to reach: the field inside has its own job for the arrows.
							<button.spectrum-ColorFieldGroup-handle.spectrum-Pressable
								type='button'
								ariaLabel="Move color {at + 1}"
								ariaPressed=(#grabbed == at)
								disabled=(!store.editable)
								@keydown=handleHandleKey(at, e)
							>
								<span.spectrum-ColorFieldGroup-grip aria-hidden='true'> '⠿'
							<ColorField.spectrum-ColorFieldGroup-field
								value=color
								label=(store.compact ? '' : "Color {at + 1}")
								size=store.size
								colorSpace=store.colorSpace
								format=store.format
								alpha=store.alpha
								spacePicker=store.spacePicker
								variables=store.variables
								disabled=store.disabled
								readOnly=store.readOnly
								@change=handleRow(at, e)
							>
							<CloseButton.spectrum-ColorFieldGroup-remove
								label="Remove color {at + 1}"
								size=store.size
								disabled=(!store.editable)
								@click.stop=handleRemove(at)
							>
			else
				<p.spectrum-ColorFieldGroup-none> 'No colors yet.'
			<Button.spectrum-ColorFieldGroup-add
				treatment='outline'
				variant='secondary'
				size=store.size
				label=store.addLabel
				disabled=store.addDisabled
				@click.stop=handleAdd
			>
			if store.helpText
				<HelpText.spectrum-ColorFieldGroup-help label=store.helpText size=store.size>

connectStore(ColorFieldGroup, ColorFieldGroupStore)
