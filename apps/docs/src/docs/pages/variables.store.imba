import { types } from 'mobx-state-tree'
import { storeActions } from 'imba-spectrum-next/store-tag'
import { filterVariables, KINDS, GROUPS, referenceChain } from '../css-vars'

const KIND_VALUES = KINDS.map(do $1.value)
const GROUP_VALUES = ['all', ...GROUPS.map(do $1.value)]
export const PAGE_SIZE = 150

# State of the CSS variables page: the filters (saved in the URL) and, as volatile
# state, the variables read from the page's stylesheets with their resolved values.
export const VariablesStore = types.model('VariablesStore', {
	search: types.optional(types.string, '')
	kinds: types.array(types.enumeration('VarKind', KIND_VALUES))
	group: types.optional(types.enumeration('VarGroup', GROUP_VALUES), 'all')
	onlyReferences: types.optional(types.boolean, no)
	showChain: types.optional(types.boolean, no)
	limit: types.optional(types.number, PAGE_SIZE)
}).volatile(do
	{
		vars: []
		rawByName: new Map
	}
).views(do(store)
	{
		get total
			store.vars.length

		get filtered
			filterVariables(store.vars, {
				search: store.search
				kinds: store.kinds.slice!
				group: store.group
				onlyReferences: store.onlyReferences
			})

		get visible
			store.filtered.slice(0, store.limit)

		get hasMore
			store.filtered.length > store.limit

		# visible variables grouped as [[group, label, vars]] in GROUPS order
		get sections
			const out = []
			for g in GROUPS
				const items = store.visible.filter(do $1.group == g.value)
				out.push([g.value, g.label, items]) if items.length
			out

		kindSelected: do(kind) store.kinds.includes(kind)

		chain: do(name) referenceChain(name, store.rawByName)

		# non-default filters as a query string, for shareable links
		get query
			const params = new URLSearchParams
			params.set('search', store.search) if store.search
			params.set('kinds', store.kinds.join(',')) if store.kinds.length
			params.set('group', store.group) if store.group != 'all'
			params.set('onlyReferences', 'true') if store.onlyReferences
			params.set('showChain', 'true') if store.showChain
			params.toString!
	}
).actions(do(store)
	{
		...storeActions(store)
		load: do(vars)
			store.vars = vars
			store.rawByName = new Map(vars.map(do [$1.name, $1.raw]))
		toggleKind: do(kind)
			return unless KIND_VALUES.includes(kind)
			if store.kinds.includes(kind)
				store.kinds.remove(kind)
			else
				store.kinds.push(kind)
			store.limit = PAGE_SIZE
		setSearch: do(text)
			store.search = text
			store.limit = PAGE_SIZE
		showMore: do store.limit += PAGE_SIZE
		clearFilters: do
			store.search = ''
			store.kinds.clear!
			store.group = 'all'
			store.onlyReferences = no
			store.limit = PAGE_SIZE
		loadQuery: do(search)
			const params = new URLSearchParams(search)
			store.search = params.get('search') or ''
			store.kinds.replace((params.get('kinds') or '').split(',').filter(do KIND_VALUES.includes($1)))
			store.set('group', params.get('group') or 'all')
			store.onlyReferences = params.get('onlyReferences') == 'true'
			store.showChain = params.get('showChain') == 'true'
	}
)
