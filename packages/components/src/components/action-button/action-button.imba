# All of the ActionButton's styles: Spectrum's actionbutton CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './action-button.styles'
import '../../lib/press.styles'
import { ActionButtonStore, isExplainedError, isQuietError } from './action-button.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import { ProgressCircle } from '../progress-circle/progress-circle'
import { Tooltip } from '../tooltip/tooltip'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './action-button.store'

# Spectrum ActionButton: the small button of toolbars and action groups. Unlike Button, it
# has a state of its own — selected or not — so it suits "bold", "list view", "show grid".
# All of its data lives in an ActionButtonStore (action-button.store.imba).
#
#   <ActionButton icon='Edit' label='Edit' hideLabel>
#   <ActionButton icon='Star' selected=yes> "Favourite"
#   <ActionButton variant='danger' look='outline' icon='Delete'> "Delete"
#   <ActionButton quiet icon='Delete' label='Delete' hideLabel>
#   <ActionButton hold icon='Add' label='Add' hideLabel>      # press and hold opens more
#   <ActionButton toggles=no icon='Refresh' label='Refresh' hideLabel>   # not a toggle
#   <ActionButton hasPopup='menu' toggles=no icon='More' label='More' hideLabel>   # opens a menu
#
#   # click → pending → outcome, the same as Button's: `action` runs with the button
#   # pending, then it shows "Saved" with a checkmark, or the error if it throws.
#   <ActionButton action=(do(signal) await api.save(doc, signal)) successLabel='Saved' icon='Save'> "Save"
#
# `selected` is reported as `aria-pressed`, because an action button is normally a toggle.
# For a button that triggers something instead of staying pressed, set `toggles=no`.
export tag ActionButton
	prop action = null

	#running = no

	# the real <button> gets the clicks, so a disabled one swallows them like a native button
	def focus
		$button.focus!

	def blur
		$button.blur!

	# a click on an inert button (pending, disabled, counting down) never reaches @click
	def guard e
		if store.inert
			e.preventDefault!
			e.stopImmediatePropagation!

	# runs `action` (store.run); a cancel or a "fix the form" error ends quietly, and an error the
	# page has explained (`explained: true`) is only shown; others still reach the console after
	# the button has shown them
	def runAction
		return unless action and !store.inert
		#running = yes
		try
			await store.run(action)
		catch error
			throw error unless isQuietError(error) or isExplainedError(error)
		finally
			#running = no

	# leaving the page mid-action stops it (its signal aborts)
	def unmount
		store.cancel! if #running
		store.setGroup(null) if store.group

	# An item of an <ActionGroup> reads the group's store, so the group's quiet, emphasized,
	# disabled, static and iconOnly reach it. Looked up again after each render, so a button
	# moved into or out of a group, or one that only becomes an item later, follows.
	def attachGroup
		const parent = self.parentElement
		const host = store.item and parent ? parent.closest('.spectrum-ActionGroup-host') : null
		const group = host ? host.store : null
		store.setGroup(group) unless store.group == group

	def mount
		attachGroup!

	# `aria-controls` has no DOM property to set (only `ariaControlsElements`, which takes
	# elements), and a dashed attribute given null would be written as "null"; so it is set here.
	def rendered
		attachGroup!
		const button = $button
		if button
			if store.controls
				button.setAttribute('aria-controls', store.controls) unless button.getAttribute('aria-controls') == store.controls
			elif button.hasAttribute('aria-controls')
				button.removeAttribute('aria-controls')

	# whether a Tooltip of the page's wraps this button already
	get inTooltip
		!!(self.parentElement and self.parentElement.closest('.spectrum-Tooltip-host'))

	<self.spectrum-ActionButton-host.{store.itemClass} @click.capture=guard @click=runAction>
		<button$button.spectrum-ActionButton.spectrum-Pressable.{store.sizeClass}.{store.staticClass}
			.{store.variantClass}
			.{store.lookClass}
			type='button'
			.spectrum-ActionButton--quiet=store.isQuiet
			.spectrum-ActionButton--emphasized=store.isEmphasized
			.is-selected=store.selected
			.is-disabled=(store.isDisabled or store.waiting)
			.is-pending=store.pending
			.spectrum-Alarmed=(store.outcome == 'error' or store.outcome == 'warning')
			disabled=store.isDisabled
			ariaDisabled=(store.pending or store.waiting ? 'true' : null)
			ariaBusy=(store.pending ? 'true' : null)
			ariaPressed=store.pressed
			ariaExpanded=store.expanded
			ariaHasPopup=store.ariaHasPopup
			ariaLabel=store.accessibleLabel
		>
			if store.hold
				# Spectrum's corner mark. Its CSS only places it, so the size is here, and the
				# fill follows the button's own color instead of defaulting to black.
				# Spectrum's corner mark: its own CornerTriangle75 UI icon, which the class sizes.
				<svg.spectrum-ActionButton-hold.spectrum-UIIcon.spectrum-UIIcon-CornerTriangle75
					viewBox=uiIconBox('CornerTriangle75')
					aria-hidden='true'
					focusable='false'
				>
					for part in uiIcon('CornerTriangle75')
						<path d=part.d transform=part.transform
							.spectrum-UIIcon--medium=(part.scale == 'medium')
							.spectrum-UIIcon--large=(part.scale == 'large')
						>
			if store.pending
				# in place of the icon, as on Button
				<ProgressCircle size='S' indeterminate=yes label=store.pendingLabel>
			elif store.shownIcon
				<Icon.spectrum-ActionButton-icon name=store.shownIcon size=store.size>
			if store.showLabel
				<span.spectrum-ActionButton-label>
					if store.buttonLabel then store.buttonLabel else <slot>
		# an icon-only button in a group says its label on hover and focus (`groupTooltip`), unless
		# the page has already put a Tooltip round it
		if store.groupTooltip and !inTooltip
			<Tooltip.spectrum-ActionButton-tooltip label=store.groupTooltip anchor=$button>
		# what a focused button's change of state sounds like: a reader is not told about text
		# that changes under it, so the outcome is announced here instead
		<span.spectrum-ActionButton-status role='status'> store.announcement

connectStore(ActionButton, ActionButtonStore)
