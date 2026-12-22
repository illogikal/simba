# All of the CycleButton's styles: Spectrum ships no CSS of its own for this one — the button
# underneath is an ActionButton — so cycle-button.styles.imba holds the tag's own rules.
import './cycle-button.styles'
import { CycleButtonStore } from './cycle-button.store'
import { connectStore } from '../../lib/store-tag'
import { ActionButton } from '../action-button/action-button'
import { preloadIcons } from '../icon/icon-loader'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './cycle-button.store'

# A button that steps through a short list of states, one press at a time: play then pause,
# grid then list, on then off. Its data lives in a CycleButtonStore (cycle-button.store.imba):
#
#   <CycleButton states='play,pause' icons='Play,Pause' @change=toggle>
#   <CycleButton states='grid,list,cards' icons='ViewGrid,ViewList,ViewCard' hideLabel=no>
#   <CycleButton store=view size='L' treatment='standard' variant='colored'>
#   <CycleButton states='on,off' indeterminate @change=settle>
#
# It is built from an ActionButton, so the press, the sizes, the colours, the quiet and
# emphasized looks and the focus ring are that component's, and only the stepping is here.
#
# `variant='colored'` says the states mean something: the button is green in the first one,
# red in the last, and yellow while it is half on. That is how a cycle button says the thing
# it switches is the thing that went right or wrong, without a page working out a colour on
# every change. A quiet button has no fill to colour, so the colour goes on the icon and the
# label instead.
#
# `indeterminate` is the state between the states — some of a selection on, some off. It is
# drawn as the dash a checkbox wears, and the next press settles it to the state the index
# names rather than moving on. The button is not a
# toggle — it moves on rather than staying pressed — so it reports no `aria-pressed`; what it
# does report is the state it is in now, as its label ("Pause"), which is the thing a screen
# reader needs and the thing that changes under the pointer.
#
# Every state's icon is fetched when the tag is mounted, not when its turn comes, so the
# button doesn't blink empty on the first press.
export tag CycleButton
	def focus
		$button.focus!

	def blur
		$button.blur!

	def mount
		preloadIcons(store.items.map(do(item) item.icon).filter(Boolean))

	def step
		return if store.disabled
		store.advance!
		emit('change', store.detail)

	<self.spectrum-CycleButton
		.has-label=(!store.hideLabel)
		# the dash is drawn beside the button rather than inside it, so it cannot inherit the
		# button's content colour: these say which colour that is (see cycle-button.styles.imba)
		.is-colored=(store.variant == 'colored')
		.is-quiet=(store.treatment == 'quiet')
	>
		<ActionButton$button.spectrum-CycleButton-button
			.is-indeterminate=store.indeterminate
			icon=store.currentIcon
			label=store.currentLabel
			hideLabel=store.hideLabel
			size=store.size
			variant=store.shownVariant
			treatment=store.treatment
			emphasized=store.emphasized
			disabled=store.disabled
			toggles=no
			@click=step
		>
		# Half on: the dash a checkbox wears, drawn here rather than fetched, and laid over the
		# state's own icon — which is hidden rather than dropped, so the button keeps the shape
		# and the spacing it has in either state.
		if store.indeterminate
			<svg.spectrum-CycleButton-dash.spectrum-UIIcon.spectrum-UIIcon-Dash100
				viewBox=uiIconBox('Dash100')
				focusable='false'
				aria-hidden='true'
			>
				for part in uiIcon('Dash100')
					<path d=part.d transform=part.transform
						.spectrum-UIIcon--medium=(part.scale == 'medium')
						.spectrum-UIIcon--large=(part.scale == 'large')
					>
connectStore(CycleButton, CycleButtonStore)
