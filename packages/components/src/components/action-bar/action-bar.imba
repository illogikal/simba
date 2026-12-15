# All of the ActionBar's styles: Spectrum's action bar CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './action-bar.styles'
import { ActionBarStore } from './action-bar.store'
import { CloseButton } from '../close-button/close-button'
import { FieldLabel } from '../field-label/field-label'
import { connectStore } from '../../lib/store-tag'

export * from './action-bar.store'

# Spectrum action bar: the bar that slides in when things are selected, saying how many and
# offering what can be done with them. The actions are its children, usually an ActionGroup:
#
#   <ActionBar store=bar label='Bulk actions'>
#       <ActionGroup label='Bulk actions'>
#           <ActionButton item icon='Delete' label='Delete' hideLabel>
#
#   bar.show("{selected.length} selected")   # slides in
#   bar.hide!                                # and away
#
# The close button clears the selection: it emits `close`, and the app decides what that means
# — the bar does not empty the selection by itself. Closed, the bar is out of everyone's way:
# no height, nothing to click, and nothing for a screen reader to find.
export tag ActionBar
	# not `onclose`: Imba binds an on<event> method as that event's handler, so emitting `close`
	# from it would call it again
	def closeBar
		store.hide!
		emit('close')

	<self.isn-ActionBar.spectrum-ActionBar.{store.barClass}
		.is-open=store.open
		inert=store.hidden
		ariaHidden=(store.hidden ? 'true' : null)
	>
		# a group, not a region: a region is a landmark, and a bar that comes and goes with a
		# selection is not a part of the page to navigate to — two bars with the same name on
		# one page are two landmarks that can't be told apart
		<div.spectrum-ActionBar-popover
			role='group'
			ariaLabel=store.accessibleLabel
		>
			# the same size as the action buttons beside it, so the row reads as one set of
			# controls rather than one small thing next to three larger ones
			<CloseButton size='M' label=store.closeLabel static=(store.emphasized ? 'white' : 'none') @click=closeBar>
			<FieldLabel label=store.selection>
			<slot>

connectStore(ActionBar, ActionBarStore)
