import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'

export const SECTIONS = ['overview', 'customers', 'products', 'settings']
export const TABS = ['overview', 'analytics', 'reports', 'notifications']

# what a single day brings in, on average; the cards multiply it by the days picked
const PER_DAY = { revenue: 1507.73, subscriptions: 78.3, sales: 407.8 }

# The recent sales: who bought (their name is the page's, showcase.dashboard.people.<id>)
# and for how much.
export const SALES = [
	{ id: 'olivia', amount: 1999 }
	{ id: 'jackson', amount: 39 }
	{ id: 'isabella', amount: 299 }
	{ id: 'william', amount: 99 }
	{ id: 'sofia', amount: 39 }
]

# Where visitors came from, as shares of 100.
export const SOURCES = [
	{ id: 'search', share: 46 }
	{ id: 'direct', share: 27 }
	{ id: 'social', share: 18 }
	{ id: 'email', share: 9 }
]

# day → 'YYYY-MM-DD'
def iso date
	date.toISOString!.slice(0, 10)

def daysBefore n
	const d = new Date
	d.setDate(d.getDate! - n)
	iso(d)

# The dashboard: which section and tab are open, the days the numbers cover, and which
# notifications are still unread.
export const DashboardStore = types.model('DashboardStore', {
	section: types.optional(types.string, 'overview')
	tab: types.optional(types.string, 'overview')
	team: types.optional(types.string, 'acme')
	from: types.optional(types.string, daysBefore(29))
	to: types.optional(types.string, daysBefore(0))
	read: types.array(types.string)
}).views(do(store)
	{
		# how many days the range covers, both ends counted
		get days
			const span = (Date.parse(store.to) - Date.parse(store.from)) / 86400000
			Number.isFinite(span) ? Math.max(1, Math.round(span) + 1) : 30

		get revenue
			Math.round(PER_DAY.revenue * store.days * 100) / 100

		get subscriptions
			Math.round(PER_DAY.subscriptions * store.days)

		get sales
			Math.round(PER_DAY.sales * store.days)

		isRead: do(id)
			store.read.includes(id)
	}
).actions(do(store)
	{
		...storeActions(store)

		setRange: do(from, to)
			return unless from and to
			store.from = from
			store.to = to

		markRead: do(id)
			store.read.push(id) unless store.read.includes(id)
	}
)
