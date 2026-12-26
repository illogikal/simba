import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'
import { TableStore, naturalSort } from 'simba/table'

export const ROLES = ['admin', 'editor', 'viewer']
export const STATUSES = ['active', 'invited', 'suspended']
export const PAGE_SIZE = 8

# One account. The person's name is the page's (showcase.admin.people.<id>); the rest is data.
const User = types.model('AdminUser', {
	id: types.identifier
	email: types.string
	role: types.enumeration('AdminRole', ROLES)
	status: types.enumeration('AdminStatus', STATUSES)
	seen: types.number # days since they were last seen
})

const seed = do(id, role, status, seen)
	{ id: id, email: "{id.replace('-', '.')}@example.com", role: role, status: status, seen: seen }

const PEOPLE = [
	seed('olivia-martin', 'admin', 'active', 0), seed('jackson-lee', 'editor', 'active', 1)
	seed('isabella-nguyen', 'editor', 'active', 3), seed('william-kim', 'viewer', 'invited', 0)
	seed('sofia-davis', 'admin', 'active', 0), seed('liam-chen', 'viewer', 'active', 12)
	seed('emma-garcia', 'editor', 'suspended', 40), seed('noah-patel', 'viewer', 'active', 2)
	seed('ava-rossi', 'viewer', 'invited', 0), seed('lucas-muller', 'editor', 'active', 6)
	seed('mia-tanaka', 'viewer', 'active', 9), seed('ethan-novak', 'viewer', 'suspended', 75)
	seed('amelia-silva', 'editor', 'active', 1), seed('james-okafor', 'viewer', 'active', 20)
	seed('harper-jensen', 'admin', 'active', 4), seed('henry-dubois', 'viewer', 'invited', 0)
	seed('ella-kowalski', 'editor', 'active', 15), seed('leo-moreau', 'viewer', 'active', 30)
]

# The user admin table: who is in it, the search and the filters over it, the page shown, and
# the Table's own store, which keeps the sort and the ticked rows.
export const AdminStore = types.model('AdminStore', {
	users: types.optional(types.array(User), PEOPLE)
	query: types.optional(types.string, '')
	roles: types.optional(types.string, '')
	statuses: types.optional(types.string, '')
	page: types.optional(types.number, 1)
	table: types.optional(TableStore, { sortable: yes, sortRows: no, selection: 'multiple', striped: yes, sortColumn: 'name' })
}).views(do(store)
	{
		# Everyone through the search and the filters, in the table's sort order. `nameOf(user)`
		# and `cellsOf(user)` give the words, which are the page's.
		listFor: do(nameOf, cellsOf)
			const words = store.query.trim!.toLowerCase!
			const roles = store.roles.split(',').map(do $1.trim!).filter(Boolean)
			const statuses = store.statuses.split(',').map(do $1.trim!).filter(Boolean)
			const list = store.users.filter(do(user)
				return no if roles.length and !roles.includes(user.role)
				return no if statuses.length and !statuses.includes(user.status)
				!words or "{nameOf(user)} {user.email}".toLowerCase!.includes(words)
			)
			const columns = ['email', 'name', 'role', 'status', 'seen']
			const at = columns.indexOf(store.table.sortColumn)
			if at >= 0
				const flip = store.table.sortDirection == 'desc' ? -1 : 1
				list.sort do(a, b)
					return flip * (a.seen - b.seen) if columns[at] == 'seen'
					flip * naturalSort(cellsOf(a)[at], cellsOf(b)[at])
			list

		pages: do(count)
			Math.max(1, Math.ceil(count / PAGE_SIZE))

		get picked
			store.table.selectedItems
	}
).actions(do(store)
	{
		...storeActions(store)

		filter: do(key, value)
			store[key] = value
			store.page = 1

		# what the bulk actions do to the ticked rows (keyed by email)
		setRole: do(role)
			for user in store.users
				user.role = role if store.picked.includes(user.email)

		setStatus: do(status)
			for user in store.users
				user.status = status if store.picked.includes(user.email)
			store.table.set('selected', '')

		removePicked: do
			const gone = store.picked.slice!
			for user in store.users.filter(do gone.includes($1.email))
				store.users.remove(user)
			store.table.set('selected', '')

		clearPicked: do
			store.table.set('selected', '')
	}
)
