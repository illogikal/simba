# All of the ScrollMenu's styles. Spectrum has no scroll menu, so every rule is simba's own,
# in the file's "Local styles" section.
import './scroll-menu.styles'
import { ScrollMenuStore } from './scroll-menu.store'
import { connectStore } from '../../lib/store-tag'
import { Tab, Tabs, TabsStore } from '../tabs/tabs'

export * from './scroll-menu.store'

# A long page beside a menu of its sections, with the section you are reading marked.
#
#   <ScrollMenu sections=[{ key: 'intro', label: 'Introduction' }, { key: 'terms', label: 'Terms' }]>
#       <section id='intro'> …
#       <section id='terms'> …
#
# The menu is a strip of Tabs down the side; pressing one scrolls to that section, and
# scrolling marks the section you have reached. On a narrow window the menu goes above the
# content and runs across instead.
#
# **The sections are matched to the content by id**: a section named `intro` points at the
# element with `id='intro'` inside the content. Anything the page puts in the slot is content;
# nothing is wrapped or rearranged.
#
# **What marks the section is an IntersectionObserver**, not a scroll handler: the browser
# tells us when a section comes into view, which costs nothing while nothing is happening.
# (The old implementation added a `scroll` listener to every ancestor of itself, and removed
# none of them — each listener was a fresh closure, so `removeEventListener` never matched —
# then recomputed the position of every section on every frame of every scroll, and
# positioned a `fixed` menu by hand where `position: sticky` does it in CSS.)
export tag ScrollMenu
	#observer = null
	#tabsStore = TabsStore.create({ orientation: 'vertical', quiet: yes })

	get content
		$content

	# The elements the sections name, in the order the page has them.
	get sectionElements
		return [] unless $content
		store.sections.map(do(section) $content.querySelector("#" + section.key)).filter(do(el) !!el)

	def mount
		watchSections!

	def unmount
		#observer.disconnect() if #observer
		#observer = null

	def rendered
		# the menu follows the store, and the strip is a Tabs of its own
		#tabsStore.set('orientation', 'vertical')
		#tabsStore.set('selected', store.currentKey)
		#tabsStore.set('label', store.label)

	# One observer over all the sections. The top of the content — plus whatever `offset` the
	# page asked for — is the line that decides: the section whose top is last above it is the
	# one being read, which is how a reader thinks about it even when two are on screen.
	def watchSections
		return unless globalThis.IntersectionObserver and $content
		#observer.disconnect() if #observer
		const margin = "-{Math.max(0, store.offset)}px 0px -70% 0px"
		#observer = new globalThis.IntersectionObserver(handleIntersect.bind(self), {
			root: $content
			rootMargin: margin
			threshold: 0.3
		})
		for element in sectionElements
			#observer.observe(element)

	# What the observer tells us is that something crossed the line, not which section is now
	# at the top — and a smooth scroll crosses it while it is still moving, which once left the
	# menu marking the section above the one it had just scrolled to. So the observer is only a
	# nudge: the answer is measured, here, and measured again when the scrolling stops (the
	# content's own debounced `scroll`, declared in the markup so it goes away with the element).
	def updateCurrent
		return unless $content
		const box = $content.getBoundingClientRect()
		const edge = box.top + Math.max(0, store.offset)
		const elements = sectionElements
		return unless elements.length
		let reached = ''

		# At the bottom of the content the rule above gives the wrong answer and cannot help
		# it: the last sections can never reach the line, because there is nothing below them
		# to scroll up. A reader who is at the end is reading the end, so the last section with
		# any of itself in view is the one marked.
		const atEnd = $content.scrollTop + $content.clientHeight >= $content.scrollHeight - 2
		for element, i in elements
			const top = element.getBoundingClientRect().top
			const key = store.sections[i] ? store.sections[i].key : ''
			if atEnd
				reached = key if top < box.bottom
			elif top - edge <= 1
				reached = key

		return unless reached and reached != store.currentKey
		store.select(reached)
		emit('change', store.detail)
		imba.commit!

	def handleIntersect entries
		updateCurrent!

	def goTo key
		const element = $content and $content.querySelector("#" + key)
		return unless element
		store.select(key)
		# the content is the scroller, so the section is scrolled inside it rather than the page
		$content.scrollTo({ top: element.offsetTop - $content.offsetTop - Math.max(0, store.offset), behavior: 'smooth' })
		emit('select', store.detail)
		imba.commit!

	def handleTabChange e
		goTo(e.detail.key)

	def render
		<self.spectrum-ScrollMenu.{store.sideClass}>
			<div.spectrum-ScrollMenu-menu style="--spectrum-scroll-menu-width: {store.menuWidth}">
				<Tabs store=#tabsStore @change=handleTabChange>
					for section in store.sections
						<Tab value=section.key disabled=section.disabled panel=section.key>
							section.label or section.key
			<div$content.spectrum-ScrollMenu-content
				tabIndex='0'
				@scroll.passive.debounce(80ms)=updateCurrent
				role='region'
				ariaLabel=(store.label or null)
			>
				<slot>

connectStore(ScrollMenu, ScrollMenuStore)
