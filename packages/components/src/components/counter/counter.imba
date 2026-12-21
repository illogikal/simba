# All of the Counter's styles: Spectrum ships none for this one, so the tag's own rules are
# the whole of counter.styles.imba.
import './counter.styles'
import { CounterStore } from './counter.store'
import { connectStore } from '../../lib/store-tag'

export * from './counter.store'

# A number that counts up to its value instead of appearing at it. Its data lives in a
# CounterStore (counter.store.imba):
#
#   <Counter value=45231.89 decimals=2 format='currency'>
#   <Counter value=573 duration=2000 suffix=' orders' @complete=done>
#   <Counter store=sales>
#
# The count is one requestAnimationFrame loop with an ease in and out, started when the tag is
# mounted and again whenever `value` changes — from wherever the count had got to, so a value
# that moves while it is counting is followed rather than restarted from zero.
#
# What it reads out is the final number, not the blur of digits on the way there: the counting
# text is `aria-hidden`, and a visually hidden span beside it holds the value the count ends
# on. For anyone who asked for less movement the number is simply there, at once.
export tag Counter
	# the value the running count is heading for, so a changed `value` can be noticed
	get target
		#target

	get reduced
		try
			const query = globalThis.matchMedia and globalThis.matchMedia('(prefers-reduced-motion: reduce)')
			query and query.matches ? yes : no
		catch
			no

	# ease in and out, the shape a count wants: quick in the middle, gentle at both ends
	def ease fraction
		fraction < 0.5 ? 4 * fraction ** 3 : 1 - ((-2 * fraction + 2) ** 3) / 2

	def stop
		globalThis.cancelAnimationFrame(#frame) if #frame
		#frame = null

	# Counts from where the number is now to the store's value. A duration of 0, a reader who
	# asked for less movement, or a tag rendered on the server all land on the value at once.
	def count
		#target = store.value
		stop!
		const from = store.shown
		const to = store.value
		if from == to
			store.setCounting(no)
			return
		if !$web$ or reduced or store.duration <= 0 or !globalThis.requestAnimationFrame
			store.finish!
			emit('complete', { value: store.value })
			return
		const started = Date.now()
		store.setCounting(yes)
		const step = do
			const elapsed = Date.now() - started
			const fraction = Math.min(1, elapsed / store.duration)
			store.setShown(from + (to - from) * ease(fraction))
			if fraction < 1
				#frame = globalThis.requestAnimationFrame(step)
			else
				#frame = null
				store.finish!
				emit('complete', { value: store.value })
		#frame = globalThis.requestAnimationFrame(step)

	# start again from `from`, as if the tag had just been mounted
	def restart
		store.setShown(store.from)
		count!

	def mount
		restart!

	def unmount
		stop!

	def rendered
		# a value set after mount (a page's own data arriving, the playground's field) counts
		# from where the number is now
		count! if #target != store.value

	<self.spectrum-Counter>
		<span.spectrum-Counter-value ariaHidden='true'> store.text
		<span.spectrum-Counter-final> store.finalText

connectStore(Counter, CounterStore)
