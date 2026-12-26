import { connectStore } from 'simba/store-tag'
import { ActionBar } from 'simba/action-bar'
import { ActionButton } from 'simba/action-button'
import { ActionGroup } from 'simba/action-group'
import { Button } from 'simba/button'
import { Heading } from 'simba/heading'
import { IllustratedMessage } from 'simba/illustrated-message'
import { Pagination } from 'simba/pagination'
import { Picker } from 'simba/picker'
import { Search } from 'simba/search'
import { Table } from 'simba/table'
import { TagGroup } from 'simba/tag-group'
import { Flex } from 'simba/flex'
import { i18n, t } from '../../i18n/index'
import { AdminStore, ROLES, STATUSES, PAGE_SIZE } from './admin.store'

def say key, options = {}
	t("showcase.admin.{key}", options)

# A user's row as the Table's text cells: email (the row's key), name, role, status, last seen.
def cellsOf user
	const seen = user.seen ? new Intl.RelativeTimeFormat(i18n.locale, numeric: 'auto').format(-user.seen, 'day') : say('online')
	[user.email, say("people.{user.id}"), say("roles.{user.role}"), say("statuses.{user.status}"), seen]

def nameOf user
	say("people.{user.id}")

# A user admin table: search and filters over a sortable, striped table whose rows can be
# ticked, pages under it, and a bar of bulk actions that slides in while rows are ticked.
export tag AdminTemplate
	get columns
		['email', 'name', 'role', 'status', 'seen'].map(do(key) key + '=' + say("columns.{key}")).join(', ')

	# the tags of a filter: "admin=Admin, editor=Editor", read by TagGroup like the Picker's options
	def tags group, ids
		ids.map(do(id) say("{group}.{id}")).join(', ')

	# TagGroup reports the tags picked by their words; the store keeps their keys
	def picked group, ids, labels
		ids.filter(do(id) labels.includes(say("{group}.{id}"))).join(',')

	<self.showcase-Window.showcase-Admin>
		const list = store.listFor(nameOf, cellsOf)
		const pages = store.pages(list.length)
		const page = Math.min(store.page, pages)
		const shown = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
		<Flex direction='column' padding='300'>
			<Flex.showcase-Admin-head align='center'>
				<div.showcase-Grow>
					<Heading level=2 size='M' noMargin=yes> say('title')
					<p.showcase-Muted> say('subtitle', count: store.users.length)
				<Button variant='accent' icon='UserAdd'> say('invite')
			<Flex.showcase-Admin-filters align='center'>
				<Search label=say('search') placeholder=say('searchPlaceholder') value=store.query
					@input.self=store.filter('query', $1.detail.value) @clear=store.filter('query', '')>
				<TagGroup label=say('filterRoles') tags=tags('roles', ROLES) selection='multiple'
					@change.self=store.filter('roles', picked('roles', ROLES, $1.detail.selected))>
				<TagGroup label=say('filterStatus') tags=tags('statuses', STATUSES) selection='multiple'
					@change.self=store.filter('statuses', picked('statuses', STATUSES, $1.detail.selected))>
			if shown.length
				<Table store=store.table label=say('title') columns=columns rows=shown.map(do cellsOf($1).join(' | ')).join('\n')
					@sort=store.set('page', 1)>
				<Flex align='center'>
					<p.showcase-Muted.showcase-Grow> say('showing', from: (page - 1) * PAGE_SIZE + 1, to: (page - 1) * PAGE_SIZE + shown.length, count: list.length)
					<Pagination variant='explicit' total=pages page=page label=say('pages') @change.self=store.set('page', $1.detail.page)>
			else
				<IllustratedMessage illustration='noSearchResults' heading=say('empty') description=say('emptyHint')>
			<ActionBar open=(store.picked.length > 0) emphasized=yes label=say('bulk') selection=say('selected', count: store.picked.length)
				@close=store.clearPicked!>
				<Flex align='center'>
					<Picker quiet=yes label=say('setRole') placeholder=say('setRole') value=''
						options=ROLES.map(do(id) id + '=' + say("roles.{id}")).join(',') @change.self=store.setRole($1.detail.value)>
					<ActionGroup quiet=yes label=say('bulk')>
						<ActionButton item=yes icon='UserLock' label=say('suspend') @click=store.setStatus('suspended')>
						<ActionButton item=yes icon='CheckmarkCircle' label=say('activate') @click=store.setStatus('active')>
						<ActionButton item=yes icon='Delete' label=say('remove') @click=store.removePicked!>

connectStore(AdminTemplate, AdminStore)

global css .showcase-Admin .spectrum-Table-host
	inline-size: 100%

global css .showcase-Admin-head
	align-items: flex-start

global css .showcase-Admin-filters
	flex-wrap: wrap
	align-items: flex-end
	gap: var(--spectrum-spacing-400)
