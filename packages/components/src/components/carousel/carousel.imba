# All of the Carousel's styles. Spectrum has no carousel, so every rule is simba's own, in
# the file's "Local styles" section.
import './carousel.styles'
import '../../lib/press.styles'
import { CarouselStore } from './carousel.store'
import { connectStore } from '../../lib/store-tag'
import { uiIcon } from '../../lib/ui-icons.generated'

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
	#observer = null

	get slides
		Array.from($track ? $track.children : [])

	def mount
		countSlides!
		watchSlides!
		startTimer!
		#visibility = do
			globalThis.document.hidden ? stopTimer! : startTimer!
		globalThis.document.addEventListener('visibilitychange', #visibility)

	def unmount
		stopTimer!
		#observer.disconnect() if #observer
		#observer = null
		globalThis.document.removeEventListener('visibilitychange', #visibility)

	def rendered
		countSlides!
		scrollToIndex!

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
		$track.scrollTo({ left: left, behavior: 'smooth' })

	# Which slide the strip has come to rest on, read back from the scroll position. This is
	# what keeps the dots honest when the carousel was scrolled by hand rather than pressed.
	def handleScroll
		return unless $track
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

	def startTimer
		stopTimer!
		return unless store.autoplay and store.count > 1
		# A reader who has asked for less motion gets no timer at all. This is read here rather
		# than left to CSS because CSS can only make the movement instant, not stop it coming.
		return if globalThis.matchMedia and globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches
		#timer = globalThis.setInterval(&, store.interval) do
			# at the end of a carousel that does not loop, there is nowhere to go, so it stops
			if !store.loop and store.atEnd
				stopTimer!
			else
				go(store.index + 1)

	def stopTimer
		globalThis.clearInterval(#timer) if #timer
		#timer = null

	def handleKeydown e
		if e.key == 'ArrowRight' then (e.preventDefault!; next!)
		elif e.key == 'ArrowLeft' then (e.preventDefault!; previous!)
		elif e.key == 'Home' then (e.preventDefault!; go(0))
		elif e.key == 'End' then (e.preventDefault!; go(store.lastIndex))

	def render
		<self.isn-Carousel
			# A carousel is a region with a name, and `aria-roledescription` is what tells a
			# screen reader it is a carousel rather than any other group of things.
			role='group'
			ariaRoleDescription='carousel'
			ariaLabel=(store.label or null)
			@pointerenter=stopTimer
			@pointerleave=startTimer
			@focusin=stopTimer
			@focusout=startTimer
		>
			<div.isn-Carousel-viewport>
				if store.showsArrows
					<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable.isn-Carousel-arrow.isn-Carousel-arrow--previous
						type='button'
						disabled=!store.canGoBack
						ariaLabel=store.previousLabel
						@click=previous
					>
						<svg.isn-Carousel-chevron.spectrum-UIIcon.spectrum-UIIcon-ChevronLeft100
							focusable='false'
							aria-hidden='true'
						>
							for part in uiIcon('ChevronLeft100')
								<path d=part.d
									.spectrum-UIIcon--medium=(part.scale == 'medium')
									.spectrum-UIIcon--large=(part.scale == 'large')
								>
				# The strip itself: one tab stop, so the arrow keys have somewhere to land, and
				# `aria-live` off — a carousel that announced every slide as it went past would
				# talk over whatever else the reader was doing.
				<div$track.isn-Carousel-track
					tabIndex='0'
					style="--isn-carousel-per-view: {Math.max(1, Math.round(store.perView))}"
					@scroll.passive.debounce(120ms)=handleScroll
					@keydown=handleKeydown
				>
					<slot>
				if store.showsArrows
					<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable.isn-Carousel-arrow.isn-Carousel-arrow--next
						type='button'
						disabled=!store.canGoForward
						ariaLabel=store.nextLabel
						@click=next
					>
						<svg.isn-Carousel-chevron.spectrum-UIIcon.spectrum-UIIcon-ChevronRight100
							focusable='false'
							aria-hidden='true'
						>
							for part in uiIcon('ChevronRight100')
								<path d=part.d
									.spectrum-UIIcon--medium=(part.scale == 'medium')
									.spectrum-UIIcon--large=(part.scale == 'large')
								>
			if store.showsDots
				<div.isn-Carousel-dots>
					for _, i in Array.from({ length: store.dotCount })
						<button.isn-Carousel-dot.spectrum-Pressable
							.is-current=(i == store.index)
							type='button'
							ariaLabel="{i + 1}"
							ariaCurrent=(i == store.index ? 'true' : null)
							@click=(go(i))
						>

connectStore(Carousel, CarouselStore)
