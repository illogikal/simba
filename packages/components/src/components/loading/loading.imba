# All of the Loading's styles. Spectrum has no loading wrapper, so every rule is simba's own,
# in the file's "Local styles" section. The spinner it shows is the ProgressCircle, which
# brings Spectrum's.
import './loading.styles'
import { LoadingStore } from './loading.store'
import { connectStore } from '../../lib/store-tag'
import { ProgressCircle } from '../progress-circle/progress-circle'
import { Icon } from '../icon/icon'

export * from './loading.store'

let spinnersLoaded = no
let spinnersLoading = null

# A wait, drawn: the ProgressCircle (or an icon of your own, turning) put where the wait is —
# in the line, in the middle of a panel, over a panel, or over the page. Its own data lives in
# a LoadingStore (loading.store.imba).
#
#   <Loading>                                        # in the line, straight away
#   <Loading active=saving placement='fill' label='Saving…' showLabel>
#   <Loading placement='screen' delay=400>           # nothing at all for quick waits
#   <Loading icon='Refresh' size='L'>                # your icon, turning
#   <Loading value=progress placement='center'>      # a known share of the way through
#   <Loading store=myStore>
#
# `active` is meant to be bound to whatever is being waited for, so the spinner goes when the
# work does:
#
#   let saving = no
#   def save
#     saving = yes
#     try await api.save(form)
#     finally saving = no
#   …
#   <Loading active=saving placement='fill'>
export tag Loading
	# what `delay` is waiting on: nothing is drawn until this is yes
	#ready = no
	#timer = null

	def arm
		clearTimeout(#timer) if #timer
		#timer = null
		unless store.active
			#ready = no
			return
		if store.delay > 0
			#ready = no
			#timer = setTimeout(&, store.delay) do
				#timer = null
				#ready = yes
				imba.commit!
		else
			#ready = yes

	get shown
		store.active and #ready

	# The spinners' pack, loaded the first time a spinner is wanted, by any Loading on the page.
	get spinnersReady
		return yes if spinnersLoaded
		spinnersLoading ||= import('../../lib/spinners').then do(m)
			m.registerSpinners!
			spinnersLoaded = yes
			imba.commit!
		no

	# A spinner's motion is SMIL, inside the SVG, which `prefers-reduced-motion` in CSS cannot
	# reach: with reduced motion asked for it is paused, a still drawing that still says
	# "loading" to a screen reader.
	def rendered
		const svg = $spinner..querySelector('svg')
		return unless svg and typeof svg.pauseAnimations == 'function'
		const still = !!(globalThis.matchMedia and globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches)
		still ? svg.pauseAnimations! : svg.unpauseAnimations!

	def mount
		arm!

	def unmount
		clearTimeout(#timer) if #timer
		#timer = null

	def render
		# `active` and `delay` can change from anywhere, so the timer is re-armed whenever
		# either does rather than on mount alone
		if #armedFor != "{store.active}:{store.delay}"
			#armedFor = "{store.active}:{store.delay}"
			arm!
		<self.spectrum-Loading.{store.placementClass}
			.spectrum-Loading--on=shown
			aria-busy=(shown ? store.ariaBusy : '')
		>
			if shown
				<div.spectrum-Loading-box>
					if store.usesSpinner
						# drawn once the spinners' pack has loaded (a chunk of its own, asked for the
						# first time one is wanted); the circle stands in until then
						if spinnersReady
							<Icon$spinner.spectrum-Loading-spinner.{store.sizeClass}.spectrum-Loading-spinner--current=store.current
								name="spinners:{store.spinner}"
								label=store.label
							>
						else
							<ProgressCircle size=store.size color=store.circleColor label=store.label indeterminate=yes>
					elif store.usesIcon
						<Icon.spectrum-Loading-icon
							name=store.icon
							size=store.size
							label=store.label
						>
					else
						<ProgressCircle
							size=store.size
							color=store.circleColor
							label=store.label
							value=store.value
							indeterminate=store.isIndeterminate
						>
					if store.showLabel and store.label
						<div.spectrum-Loading-label ariaHidden='true'> store.label

connectStore(Loading, LoadingStore)
