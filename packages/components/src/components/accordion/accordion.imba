# All of the Accordion's styles: Spectrum's accordion CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './accordion.styles'
import { AccordionStore } from './accordion.store'
import { connectStore } from '../../lib/store-tag'

export * from './accordion.store'

let nextId = 0

# One section of an accordion: a heading you press, and what it hides.
#
#   <AccordionItem label='Shipping'> "Arrives in three days."
#   <AccordionItem label='Returns' expanded> "Thirty days, no questions."
#   <AccordionItem label='Warranty' disabled> "Not for this one."
#
# Pressing the heading emits `toggle` with the new state. A section keeps its own open state,
# so an accordion of sections works with nothing wired up; `single` on the accordion is what
# makes them shut each other.
export tag AccordionItem
	prop label = ''
	# A bare attribute in Imba — `<AccordionItem expanded>` — sets the string "expanded" rather
	# than true, so these are read for truth and never written out with String().
	prop expanded = no
	prop disabled = no
	# Which heading this is in the page's outline. Spectrum writes an h3; what the right level
	# is depends on what the accordion sits under, so the page says. It is written as a heading
	# role rather than an h-tag, which is the same thing to a screen reader and lets the level
	# be a number rather than six near-identical tags.
	prop headingLevel = 3

	# the heading and its content point at each other, so the two are a pair for a screen reader
	#id = "isn-accordion-{nextId++}"

	def act
		return if disabled
		expanded = !expanded
		emit('toggle', expanded)

	<self.isn-AccordionItem.spectrum-Accordion-item .is-open=expanded .is-disabled=disabled>
		<div.spectrum-Accordion-itemHeading role='heading' ariaLevel=String(headingLevel)>
			<button.spectrum-Accordion-itemHeader
				type='button'
				id="{#id}-header"
				disabled=disabled
				ariaExpanded=(expanded ? 'true' : 'false')
				aria-controls="{#id}-content"
				@click=act
			>
				label
			<span.spectrum-Accordion-itemIconContainer aria-hidden='true'>
				# Spectrum turns the indicator when a section opens, and sizes it by the
				# accordion's size, but leaves the drawing to whoever builds it. The turn is
				# on this span, not on the svg: a transform set on the svg never lands, not
				# even inline and !important (see accordion.styles.imba).
				<span.isn-AccordionItem-chevron>
					<svg.spectrum-Accordion-itemIndicator.isn-AccordionItem-chevronMark
						viewBox='0 0 10 10'
						fill='none'
						stroke='currentColor'
						stroke-width='1.5'
						stroke-linecap='round'
						stroke-linejoin='round'
						focusable='false'
					>
						<path d='M4 2.5L6.5 5 4 7.5'>
		# The content slides open and shut rather than appearing: the wrapper is a one-row grid
		# whose row goes from 0fr to 1fr, which is the one way to animate to a height nobody
		# knows in advance. `hidden` cannot be used for that — a display of none has nothing to
		# animate from — so a shut section is `visibility: hidden` instead, which keeps it out
		# of the tab order and out of a screen reader just the same (accordion.styles.imba).
		<div.isn-AccordionItem-content .is-open=expanded>
			<div.spectrum-Accordion-itemContent
				id="{#id}-content"
				role='region'
				aria-labelledby="{#id}-header"
			>
				<slot>

# Spectrum accordion: a stack of sections, each a heading you press and what it hides. The
# sections are its children:
#
#   <Accordion>
#       <AccordionItem label='Shipping' expanded> "Arrives in three days."
#       <AccordionItem label='Returns'> "Thirty days, no questions."
#
#   <Accordion single>     # opening one shuts the others
#   <Accordion density='compact' size='S'>
#
# With `single`, the accordion listens for a section opening and shuts the rest. It asks the
# sections themselves rather than keeping a list: they are its children, and each one already
# knows whether it is open.
export tag Accordion
	get sections
		Array.from(self.querySelectorAll('.isn-AccordionItem'))

	def ontoggle e
		return unless store.single and e.detail
		for section in sections when section != e.target
			section.expanded = no
		imba.commit!

	<self.isn-Accordion.spectrum-Accordion.{store.sizeClass}.{store.densityClass}
		.is-disabled=store.disabled
		@toggle=ontoggle
	>
		<slot>

connectStore(Accordion, AccordionStore)
