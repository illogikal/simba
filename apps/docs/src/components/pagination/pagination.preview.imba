import { Pagination, PaginationStore } from 'simba/pagination'
import { changedValues } from '../../docs/preview-values'

# Renders a Pagination for the docs from the playground's values (see pagination.docs.ts),
# carried into the tag by one PaginationStore.
#
# Only what the playground changed is pushed into the store (`changedValues`), so a page
# really turned here stays turned, and the page it lands on goes back to the playground —
# which is where the Options tab and the code window read it from.
export tag PaginationPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = PaginationStore.create!

	#applied = {}

	def turned e
		# the component's own `change` carries the page it landed on; anything else bubbling
		# up from inside it is not ours to answer
		return unless change and e.detail
		#applied = { ...#applied, page: e.detail.page }
		change('page', e.detail.page)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<Pagination store=store style=styleText @change=turned>
