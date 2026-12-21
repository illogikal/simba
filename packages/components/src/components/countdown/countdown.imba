# All of the Countdown's styles: Spectrum ships none for this one, so the tag's own rules are
# the whole of countdown.styles.imba.
import './countdown.styles'
import { CountdownStore } from './countdown.store'
import { connectStore } from '../../lib/store-tag'

export * from './countdown.store'

# How long until a moment, counted down a unit at a time. Its data lives in a CountdownStore
# (countdown.store.imba):
#
#   <Countdown to='2027-01-01T00:00:00Z'>
#   <Countdown to=launch units='days,hours' @finish=open>
#   <Countdown to=started countUp pad units='hours,minutes,seconds'>
#
# The tag owns one timer, started on mount and cleared on unmount, which writes the clock into
# the store; everything shown is worked out from that. The timer stops when the moment is
# reached, unless it is counting up, so a finished countdown costs nothing.
#
# Past the moment with `countUp` set, one word after the numbers says which way they run —
# "3 days" and then "ago". Only the word, because the numbers and their units are already
# there in the reader's own language; `agoWord` is what it says, and `setStrings` translates
# it for a whole app at once.
#
# It is a `timer`, which screen readers do not announce as it runs — a number changing every
# second would talk over everything else. The whole reading is on the element as its label,
# so it can be asked for at any point, and `finish` fires once, as the moment passes.
export tag Countdown
	def tick
		store.setNow(Date.now())
		if store.isFinished and !#finished
			#finished = yes
			stop!
			emit('finish', { to: store.to })

	def stop
		globalThis.clearInterval(#timer) if #timer
		#timer = null

	def start
		stop!
		#watching = "{store.to}|{store.interval}|{store.running}|{store.countUp}"
		#finished = no
		store.setNow(Date.now())
		return unless $web$ and store.running
		# nothing to count: no target, or a moment that has been and gone with no count up
		return if store.isFinished
		#timer = globalThis.setInterval((do tick!), Math.max(16, store.interval))

	def mount
		start!

	def unmount
		stop!

	def rendered
		# the moment, the tick or the running flag changed under the tag: begin again
		start! if #watching != "{store.to}|{store.interval}|{store.running}|{store.countUp}"

	# what a screen reader is given, and what the element says it is
	get accessibleValue
		const parts = store.parts.map(do(part) "{part.value} {store.label(part.unit, part.value)}").join(', ')
		store.agoText ? "{parts} {store.agoText}" : parts

	<self.spectrum-Countdown
		.is-finished=store.isFinished
		role='timer'
		ariaLabel=accessibleValue
	>
		for part in store.parts
			<div.spectrum-Countdown-part ariaHidden='true'>
				<span.spectrum-Countdown-value> store.write(part.value)
				if store.labels
					<span.spectrum-Countdown-label> store.label(part.unit, part.value)
		if store.agoText
			<div.spectrum-Countdown-ago ariaHidden='true'> store.agoText

connectStore(Countdown, CountdownStore)
