import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

export const PAGINATION_SIZES = ['S', 'M', 'L', 'XL']

# The three ways Spectrum pages through a list:
#   button     Previous and Next, and nothing else — for a list nobody counts
#   explicit   a box to type a page number into, and how many there are
#   page       a numbered button per page, with gaps where there are too many to draw
export const PAGINATION_VARIANTS = ['button', 'explicit', 'page']

# Everything a Pagination shows. Add a field per attribute; `<Pagination total=20>` sets it.
export const PaginationStore = types.model('PaginationStore', {
	variant: types.optional(types.enumeration('PaginationVariant', PAGINATION_VARIANTS), 'button')
	# the page being looked at, counted from 1
	page: types.optional(types.number, 1)
	# how many pages there are. Below 1 it is treated as 1: there is always a page.
	total: types.optional(types.number, 1)
	size: types.optional(types.enumeration('PaginationSize', PAGINATION_SIZES), 'M')
	# what the whole thing is called, for a screen reader
	label: types.optional(types.string, '')
	previousLabel: types.optional(types.string, do strings.previous)
	nextLabel: types.optional(types.string, do strings.next)
	pageLabel: types.optional(types.string, do strings.page)
	ofLabel: types.optional(types.string, do strings.of)
	# how many numbered buttons to draw either side of the current page, in the 'page' variant
	siblings: types.optional(types.number, 2)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		get lastPage
			Math.max(1, Math.floor(store.total))

		# a page number outside 1..last is pulled back between them rather than drawn as a page
		# that is not there
		get currentPage
			Math.min(Math.max(Math.floor(store.page), 1), store.lastPage)

		get isFirst
			store.currentPage <= 1

		get isLast
			store.currentPage >= store.lastPage

		get counterText
			"{store.ofLabel} {store.lastPage}"

		get variantClass
			store.variant == 'button' ? '' : "spectrum-Pagination--{store.variant}"

		get buttonSize
			store.size

		# The numbered buttons, with 0 standing for a gap. The first and last pages are always
		# drawn, the current page sits in the middle of a run of its neighbours, and what is
		# left over on either side becomes a gap — so the row stays the same width however many
		# pages there are.
		get pages
			const last = store.lastPage
			const current = store.currentPage
			const span = Math.max(0, Math.floor(store.siblings))
			const out = []
			const from = Math.max(2, current - span)
			const to = Math.min(last - 1, current + span)
			out.push(1)
			out.push(0) if from > 2
			let n = from
			while n <= to
				out.push(n)
				n += 1
			out.push(0) if to < last - 1
			out.push(last) if last > 1
			out
	}
).actions(do(store)
	{
		...storeActions(store)

		# the one way the page number changes: everything else goes through here, so it is
		# never set to a page that is not there
		def setPage page
			const wanted = Math.floor(Number(page))
			return if Number.isNaN(wanted)
			store.page = Math.min(Math.max(wanted, 1), store.lastPage)

		def previous
			store.setPage(store.currentPage - 1)

		def next
			store.setPage(store.currentPage + 1)
	}
)

# A PaginationStore from loose values (invalid ones are dropped instead of throwing).
export const createPaginationStore = storeFactory(PaginationStore)
