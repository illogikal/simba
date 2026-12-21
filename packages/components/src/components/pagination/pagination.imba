# All of the Pagination's styles: Spectrum's pagination CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './pagination.styles'
import { PaginationStore } from './pagination.store'
import { connectStore } from '../../lib/store-tag'
import { Button } from '../button/button'
import { ActionButton } from '../action-button/action-button'

export * from './pagination.store'

# Spectrum pagination: the way through a list that is too long for one screen, in the three
# shapes Spectrum draws — Previous and Next on their own, a box to type a page number into, or
# a numbered button per page. Its own data lives in a PaginationStore (pagination.store.imba).
#
#   <Pagination total=12 @change=(do load($1.detail.page))>
#   <Pagination variant='explicit' total=20 page=4>
#   <Pagination variant='page' total=40 page=12 siblings=1>
#   <Pagination store=myStore>
#
# Emits `change` with `{ page }` whenever the page changes, and never with a page that is not
# there: the store holds the number between 1 and the last page.
export tag Pagination
	def goTo page
		const before = store.currentPage
		store.setPage(page)
		return if store.currentPage == before
		emit('change', { page: store.currentPage })

	def handleInput e
		# while a number is being typed, "1" on the way to "12" is a page of its own: the store
		# is told only once the field is left or Enter is pressed
		return unless e.key == 'Enter'
		goTo(e.target.value)

	def handleBlur e
		goTo(e.target.value)
		# whatever was typed, the field goes back to showing the page it landed on
		e.target.value = String(store.currentPage)

	def render
		<self.spectrum-Pagination.{store.variantClass}
			role='navigation'
			ariaLabel=(store.label or null)
		>
			if store.variant == 'page'
				<ActionButton.spectrum-Pagination-prevButton
					icon='ChevronLeft'
					label=store.previousLabel
					hideLabel=yes
					quiet=yes
					size=store.buttonSize
					disabled=(store.disabled or store.isFirst)
					@click=(goTo(store.currentPage - 1))
				>
				for page, at in store.pages
					if page == 0
						<span.spectrum-Pagination-gap ariaHidden='true'> "…"
					else
						<ActionButton.spectrum-Pagination-page
							label=String(page)
							quiet=(page != store.currentPage)
							selected=(page == store.currentPage)
							size=store.buttonSize
							disabled=store.disabled
							ariaCurrent=(page == store.currentPage ? 'page' : null)
							@click=(goTo(page))
						>
				<ActionButton.spectrum-Pagination-nextButton
					icon='ChevronRight'
					label=store.nextLabel
					hideLabel=yes
					quiet=yes
					size=store.buttonSize
					disabled=(store.disabled or store.isLast)
					@click=(goTo(store.currentPage + 1))
				>
			elif store.variant == 'explicit'
				<ActionButton.spectrum-Pagination-prevButton
					icon='ChevronLeft'
					label=store.previousLabel
					hideLabel=yes
					quiet=yes
					size=store.buttonSize
					disabled=(store.disabled or store.isFirst)
					@click=(goTo(store.currentPage - 1))
				>
				# a number field rather than a label: the whole point of this shape is jumping
				# to a page without pressing Next twelve times
				<input.spectrum-Pagination-field.spectrum-Pagination-textfield
					type='number'
					inputMode='numeric'
					min=1
					max=store.lastPage
					value=String(store.currentPage)
					disabled=store.disabled
					ariaLabel=store.pageLabel
					@keydown=handleInput
					@blur=handleBlur
					# A field fires `change` of its own when it is left, and that one has no
					# detail on it. Left to bubble it reaches whatever is listening for this
					# component's `change`, which then reads `e.detail.page` of nothing.
					@change.stop
				>
				<span.spectrum-Pagination-counter> store.counterText
				<ActionButton.spectrum-Pagination-nextButton
					icon='ChevronRight'
					label=store.nextLabel
					hideLabel=yes
					quiet=yes
					size=store.buttonSize
					disabled=(store.disabled or store.isLast)
					@click=(goTo(store.currentPage + 1))
				>
			else
				<Button.spectrum-Pagination-prevButton
					variant='secondary'
					treatment='outline'
					label=store.previousLabel
					size=store.buttonSize
					disabled=(store.disabled or store.isFirst)
					@click=(goTo(store.currentPage - 1))
				>
				<Button.spectrum-Pagination-nextButton
					variant='secondary'
					treatment='outline'
					label=store.nextLabel
					size=store.buttonSize
					disabled=(store.disabled or store.isLast)
					@click=(goTo(store.currentPage + 1))
				>

connectStore(Pagination, PaginationStore)
