# All of the Carousel's styles. Spectrum has no carousel, so every rule is simba's own, in
# the file's "Local styles" section.
import './carousel.styles'
import '../../lib/press.styles'
import { CarouselStore } from './carousel.store'
import { connectStore } from '../../lib/store-tag'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './carousel.store'

# A strip of slides with one of them in view.
#
#   <Carousel label='Our rooms'>
#       <div> …
#       <div> …
#
#   <Carousel autoplay interval=4000 loop>      # moves on by itself, and comes round again
#   <Carousel perView=3 dots=no>                # a shelf of three, scrolled a slide at a time
#
# All of its own data lives in a CarouselStore (carousel.store.imba); the slides are its
# children, whatever they are.
#
# **It is a scroll container, not a transform.** The slides sit in a row that scrolls, with
# CSS scroll-snap holding them in place, so a finger swipe, a trackpad flick and a scrollbar
# all work for nothing and the browser keeps the slides where they should be while the window
# is resized. The chevrons and the dots scroll it; nothing is moved by script. (The old
# implementation pulled in Swiper — 40kB to animate a transform — and could not be driven by
# the keyboard at all.)
#
# **Autoplay is the dangerous part**, so it is off by default and stops at the first sign that
# somebody is reading: the pointer over it, the keyboard in it, the tab in the background. For
# a reader who has asked for less motion it never starts, because moving content on a timer is
# exactly what that setting is about.
#
# **Keyboard.** The strip is one tab stop; the arrow keys move a slide at a time, Home and End
# go to the ends. The chevrons and the dots are buttons of their own.
export tag Carousel
	#timer = null
	# the frame loop that drifts the strip, and the one that eases a single step: two kinds of
	# movement that must not cancel each other
	#drift = null
	#step = null
	# Set while something says the carousel should be still: the pointer over it, the keyboard
	# in it, the tab in the background. Kept here rather than worked out again on each render,
	# because a drifting strip fires scroll events, a scroll event re-renders, and a render
	# that started the drift again would undo the pause a moment after it was asked for.
	#paused = no
	#observer = null

	# The slides the page wrote. A drifting carousel repeats them to hide the wrap, and those
	# copies are not slides: they must not be counted, pointed at, or given a dot.
	get slides
		Array.from($track ? $track.children : []).filter(do !$1.hasAttribute('data-carousel-copy'))

	get copies
		Array.from($track ? $track.children : []).filter(do $1.hasAttribute('data-carousel-copy'))

	def mount
		countSlides!
		watchSlides!
		startMotion!
		#visibility = do
			globalThis.document.hidden ? stopMotion! : startMotion!
		globalThis.document.addEventListener('visibilitychange', #visibility)

	def unmount
		stopMotion!
		#observer.disconnect() if #observer
		#observer = null
		globalThis.document.removeEventListener('visibilitychange', #visibility)

	def rendered
		countSlides!
		# A page can turn drifting on and off while the carousel is up, so the copies are put
		# there or taken away to match before anything is moved.
		drifts ? addCopies! : removeCopies!
		if drifts
			startDrift! unless #drift or #paused
		else
			stopDrift!
			# a step that is already under way is left to finish: restarting it on every render
			# would keep it at the beginning
			scrollToIndex! unless #step

	# The slides are the page's children, so how many there are is only known by looking — and
	# it can change while the carousel is up.
	def countSlides
		const count = slides.length
		store.setCount(count) unless count == store.count

	def watchSlides
		return unless globalThis.MutationObserver
		#observer = new globalThis.MutationObserver(do countSlides!)
		#observer.observe($track, { childList: yes })

	# **Scrolling, not moving.** The strip is put where the index says; the browser does the
	# animating, and `scroll-behavior` in the stylesheet is what makes it smooth — which also
	# means a reader who has asked for less motion gets the jump instead, from CSS, without
	# this having to know anything about it.
	def scrollToIndex
		return unless $track
		const slide = slides[store.index]
		return unless slide
		const left = slide.offsetLeft - $track.offsetLeft
		return if Math.abs($track.scrollLeft - left) < 2
		return stepTo(left) if store.timesItsOwnSteps
		$track.scrollTo({ left: left, behavior: 'smooth' })

	# A step over a time the page asked for. The browser's own smooth scrolling is better at
	# this — it matches the system's settings and gives up gracefully when a finger takes over
	# — but it runs for as long as it likes, so a page that wants a slower or quicker step has
	# to be given one. Eased, so it starts and stops gently rather than sliding at one rate.
	def stepTo left
		globalThis.cancelAnimationFrame(#step) if #step
		#step = null
		return unless $track
		# Snapping has to come off for as long as the step runs. The browser snaps back to the
		# nearest slide every time the scroll position is set, so a step moved a few pixels at a
		# time would stand still until it passed the halfway mark and then jump the rest — which
		# is exactly what a page asking for a slower step does not want. The class is put on the
		# element rather than rendered, so that turning it on and off cannot cause a render in
		# the middle of the movement.
		$track.classList.add('spectrum-Carousel-track--stepping')
		const from = $track.scrollLeft
		const distance = left - from
		const ms = Math.max(1, store.slideMs)
		let started = null
		const step = do(now)
			started ??= now
			const t = Math.min(1, (now - started) / ms)
			const eased = t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2
			$track.scrollLeft = from + distance * eased
			if t < 1
				#step = globalThis.requestAnimationFrame(step)
			else
				#step = null
				$track.classList.remove('spectrum-Carousel-track--stepping')
		#step = globalThis.requestAnimationFrame(step)

	# Which slide the strip has come to rest on, read back from the scroll position. This is
	# what keeps the dots honest when the carousel was scrolled by hand rather than pressed.
	def handleScroll
		return unless $track
		# A drifting strip is always between slides, and a step this tag is animating is
		# already going where it was told: reading an index back from either would fight them.
		return if #drift or #step
		let nearest = 0
		let best = Infinity
		for slide, i in slides
			const distance = Math.abs((slide.offsetLeft - $track.offsetLeft) - $track.scrollLeft)
			if distance < best
				best = distance
				nearest = i
		return if nearest == store.index
		store.set('index', nearest)
		emit('change', store.detail)
		imba.commit!

	def go index
		const was = store.index
		store.go(index)
		return if store.index == was
		emit('change', store.detail)
		imba.commit!
		scrollToIndex!

	def next do go(store.index + 1)
	def previous do go(store.index - 1)

	# A reader who has asked for less motion gets none of it: no timer, no drift. This is read
	# here rather than left to CSS because CSS can only make a movement instant, not stop it
	# coming.
	get allowsMotion
		!(globalThis.matchMedia and globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches)

	# Whether the strip should be drifting: the page asked for continuous motion, asked for the
	# carousel to move itself, and nobody has asked for less motion.
	get drifts
		store.isContinuous and store.autoplay and store.count > 1 and allowsMotion

	def startMotion
		#paused = no
		stopTimer!
		stopDrift!
		return unless store.autoplay and store.count > 1 and allowsMotion
		store.isContinuous ? startDrift! : startTimer!

	def stopMotion
		#paused = yes
		stopTimer!
		stopDrift!
		stopStep!

	def stopStep
		globalThis.cancelAnimationFrame(#step) if #step
		#step = null
		$track and $track.classList.remove('spectrum-Carousel-track--stepping')

	def startTimer
		stopTimer!
		#timer = globalThis.setInterval(&, store.interval) do
			# at the end of a carousel that does not loop, there is nowhere to go, so it stops
			if !store.loop and store.atEnd
				stopTimer!
			else
				go(store.index + 1)

	def stopTimer
		globalThis.clearInterval(#timer) if #timer
		#timer = null

	# **Drifting.** The strip is scrolled a few pixels every frame rather than a slide at a
	# time, which is the only way to get a steady pace: a step animates and then waits, and no
	# amount of shortening the wait makes that look like movement. The copies after the last
	# slide are what the strip runs into as it passes the end, so the jump back to the start —
	# exactly one strip's width — lands on the same picture and cannot be seen.
	def startDrift
		stopDrift!
		return unless $track
		addCopies!
		let last = null
		const step = do(now)
			#drift = globalThis.requestAnimationFrame(step)
			if last == null
				last = now
				return
			const elapsed = now - last
			last = now
			const width = stripWidth
			return unless width > 0
			# a slide's width over the time a slide is meant to take, which is what makes the
			# pace the same whatever the slides are and however wide the window is
			const perMs = (width / Math.max(1, store.count)) / Math.max(1, store.slideMs)
			let next = $track.scrollLeft + perMs * elapsed
			# the copies start exactly one strip's width along, so this lands on the same frame
			next = next - width if next >= width
			$track.scrollLeft = next
		#drift = globalThis.requestAnimationFrame(step)

	def stopDrift
		globalThis.cancelAnimationFrame(#drift) if #drift
		#drift = null

	# How wide the slides the page wrote are, together: the distance the strip travels before
	# it is back where it started.
	get stripWidth
		const list = slides
		return 0 unless list.length and $track
		const first = list[0]
		const last = list[list.length - 1]
		(last.offsetLeft + last.offsetWidth) - first.offsetLeft

	# The copies that make the wrap invisible. They are marked, kept out of `slides`, and
	# hidden from a screen reader, which should hear the slides once each and not twice.
	def addCopies
		return unless $track and slides.length > 1
		return if copies.length == slides.length
		removeCopies!
		for slide in slides
			const copy = slide.cloneNode(yes)
			copy.setAttribute('data-carousel-copy', 'true')
			copy.setAttribute('aria-hidden', 'true')
			copy.removeAttribute('id')
			$track.appendChild(copy)

	def removeCopies
		return unless $track
		for copy in copies
			copy.remove!

	def handleKeydown e
		if e.key == 'ArrowRight' then (e.preventDefault!; next!)
		elif e.key == 'ArrowLeft' then (e.preventDefault!; previous!)
		elif e.key == 'Home' then (e.preventDefault!; go(0))
		elif e.key == 'End' then (e.preventDefault!; go(store.lastIndex))

	def render
		<self.spectrum-Carousel
			# A carousel is a region with a name, and `aria-roledescription` is what tells a
			# screen reader it is a carousel rather than any other group of things.
			role='group'
			ariaRoleDescription='carousel'
			ariaLabel=(store.label or null)
			@pointerenter=stopMotion
			@pointerleave=startMotion
			@focusin=stopMotion
			@focusout=startMotion
		>
			<div.spectrum-Carousel-viewport>
				if store.showsArrows
					<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable.spectrum-Carousel-arrow.spectrum-Carousel-arrow--previous
						type='button'
						disabled=!store.canGoBack
						ariaLabel=store.previousLabel
						@click=previous
					>
						<svg.spectrum-Carousel-chevron.spectrum-UIIcon.spectrum-UIIcon-ChevronLeft100
							viewBox=uiIconBox('ChevronLeft100')
							focusable='false'
							aria-hidden='true'
						>
							for part in uiIcon('ChevronLeft100')
								<path d=part.d transform=part.transform
									.spectrum-UIIcon--medium=(part.scale == 'medium')
									.spectrum-UIIcon--large=(part.scale == 'large')
								>
				# The strip itself: one tab stop, so the arrow keys have somewhere to land, and
				# `aria-live` off — a carousel that announced every slide as it went past would
				# talk over whatever else the reader was doing.
				<div$track.spectrum-Carousel-track
					.spectrum-Carousel-track--drifting=(store.isContinuous and store.autoplay)
					tabIndex='0'
					style="--spectrum-carousel-per-view: {Math.max(1, Math.round(store.perView))}"
					@scroll.passive.debounce(120ms)=handleScroll
					@keydown=handleKeydown
				>
					<slot>
				if store.showsArrows
					<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable.spectrum-Carousel-arrow.spectrum-Carousel-arrow--next
						type='button'
						disabled=!store.canGoForward
						ariaLabel=store.nextLabel
						@click=next
					>
						<svg.spectrum-Carousel-chevron.spectrum-UIIcon.spectrum-UIIcon-ChevronRight100
							viewBox=uiIconBox('ChevronRight100')
							focusable='false'
							aria-hidden='true'
						>
							for part in uiIcon('ChevronRight100')
								<path d=part.d transform=part.transform
									.spectrum-UIIcon--medium=(part.scale == 'medium')
									.spectrum-UIIcon--large=(part.scale == 'large')
								>
			if store.showsDots
				<div.spectrum-Carousel-dots>
					for _, i in Array.from({ length: store.dotCount })
						<button.spectrum-Carousel-dot.spectrum-Pressable
							.is-current=(i == store.index)
							type='button'
							ariaLabel="{i + 1}"
							ariaCurrent=(i == store.index ? 'true' : null)
							@click=(go(i))
						>

connectStore(Carousel, CarouselStore)
