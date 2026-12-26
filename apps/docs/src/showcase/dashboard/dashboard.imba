import { connectStore } from 'simba/store-tag'
import { ActionButton } from 'simba/action-button'
import { ActionGroup } from 'simba/action-group'
import { Avatar } from 'simba/avatar'
import { Button } from 'simba/button'
import { Counter } from 'simba/counter'
import { DatePicker } from 'simba/date-picker'
import { Detail } from 'simba/detail'
import { Heading } from 'simba/heading'
import { Icon } from 'simba/icon'
import { Meter } from 'simba/meter'
import { Picker } from 'simba/picker'
import { Search } from 'simba/search'
import { StatusLight } from 'simba/status-light'
import { Table } from 'simba/table'
import { Tab, Tabs } from 'simba/tabs'
import { Well } from 'simba/well'
import { i18n, t } from '../../i18n/index'
import { money } from '../pretend'
import { DashboardStore, SECTIONS, TABS, SALES, SOURCES } from './dashboard.store'

const NOTIFICATIONS = [
	{ id: 'payout', variant: 'positive' }
	{ id: 'refund', variant: 'notice' }
	{ id: 'failed', variant: 'negative' }
	{ id: 'signup', variant: 'info' }
]
const REPORTS = [
	{ id: 'monthly', kb: 240 }
	{ id: 'quarterly', kb: 1100 }
	{ id: 'churn', kb: 86 }
	{ id: 'tax', kb: 410 }
]

def say key, options = {}
	t("showcase.dashboard.{key}", options)

# One number with what it is, an icon and how it moved since the last period.
tag DashboardKpi
	prop label = ''
	prop icon = ''
	prop change = ''

	<self.showcase-Kpi>
		<div.showcase-Row>
			<Detail.showcase-Grow noMargin=yes> label
			<Icon name=icon size='S'>
		<div.showcase-Kpi-value> <slot>
		<p.showcase-Muted> change

# Where a chart goes once simba has one (TODO.md): the box keeps the layout honest meanwhile.
tag ChartPlaceholder
	prop label = ''

	<self>
		<Well.showcase-Chart label=label>
			<Icon name='ChartBarVert' size='XL'>
			<p> say('chart.soon')
			<p.showcase-Muted> say('chart.todo')

# An analytics dashboard: KPI cards that follow the dates picked, a chart's place, recent sales,
# and three more tabs of traffic, reports and notifications.
export tag DashboardTemplate
	# the reports as the Table's rows: "name | period | size", one per line
	get reportRows
		const size = new Intl.NumberFormat(i18n.locale, style: 'unit', unit: 'kilobyte')
		const rows = []
		for report in REPORTS
			rows.push [say("reports.items.{report.id}"), say("reports.periods.{report.id}"), size.format(report.kb)].join(' | ')
		rows.join('\n')

	def rangePicked e
		store.setRange(e.detail.value, e.detail.end)

	<self.showcase-Window.showcase-Dashboard>
		<header.showcase-Row.showcase-Dashboard-bar>
			<Picker label=say('team') quiet=yes value=store.team
				options="acme={say('teams.acme')},monsters={say('teams.monsters')}"
				@change.self=(store.set('team', $1.detail.value))>
			<ActionGroup quiet=yes label=say('nav')>
				for section in SECTIONS
					<ActionButton item=yes quiet=yes selected=(store.section == section)
						label=say("sections.{section}") @click=store.set('section', section)>
			<span.showcase-Grow>
			<Search label=say('search') placeholder=say('search')>
			<Avatar size='M' name=say('people.you') src='/images/showcase/person.jpg'>
		<div.showcase-Panel.showcase-Stack>
			<div.showcase-Row.showcase-Dashboard-title>
				<Heading.showcase-Grow level=2 size='L' noMargin=yes> say('title')
				<DatePicker range=yes label=say('range') value=store.from end=store.to @change.self=rangePicked>
				<Button icon='Download' variant='accent'> say('download')
			<Tabs quiet=yes label=say('title') selected=store.tab @change.self=(store.set('tab', $1.detail.key))>
				for tab in TABS
					<Tab value=tab panel="dashboard-{tab}"> say("tabs.{tab}")
			<section.showcase-Stack id="dashboard-{store.tab}" role='tabpanel' aria-label=say("tabs.{store.tab}")>
				if store.tab == 'overview'
					<div.showcase-Kpis>
						<DashboardKpi label=say('kpi.revenue') icon='ChartTrend' change=say('kpi.revenueChange')>
							<Counter value=store.revenue format='currency' currency='USD' decimals=2 locale=i18n.locale>
						<DashboardKpi label=say('kpi.subscriptions') icon='UserGroup' change=say('kpi.subscriptionsChange')>
							<Counter value=store.subscriptions prefix='+' locale=i18n.locale>
						<DashboardKpi label=say('kpi.sales') icon='ShoppingCart' change=say('kpi.salesChange')>
							<Counter value=store.sales prefix='+' locale=i18n.locale>
						<DashboardKpi label=say('kpi.active') icon='Visibility' change=say('kpi.activeChange')>
							<Counter value=573 prefix='+' locale=i18n.locale>
					<div.showcase-Dashboard-split>
						<div.showcase-Card>
							<Heading level=3 size='S'> say('chart.title')
							<ChartPlaceholder label=say('chart.title')>
						<div.showcase-Card>
							<Heading level=3 size='S' noMargin=yes> say('recent.title')
							<p.showcase-Muted> say('recent.subtitle', count: 265)
							<ul.showcase-Dashboard-sales>
								for sale in SALES
									<li.showcase-Row>
										<Avatar size='M' name=say("people.{sale.id}")>
										<div.showcase-Grow>
											<div> say("people.{sale.id}")
											<div.showcase-Muted> say("emails.{sale.id}")
										<strong> "+{money(sale.amount, i18n.locale)}"
				elif store.tab == 'analytics'
					<div.showcase-Card.showcase-Stack>
						<Heading level=3 size='S' noMargin=yes> say('sources.title')
						for source in SOURCES
							<Meter fullWidth=yes label=say("sources.{source.id}") value=source.share>
				elif store.tab == 'reports'
					<Table label=say('reports.title') sortable=yes
						columns="name={say('reports.name')}, period={say('reports.period')}, size={say('reports.size')}"
						rows=reportRows>
				else
					<ul.showcase-Stack.showcase-Dashboard-notes>
						for note in NOTIFICATIONS
							<li.showcase-Row .is-read=store.isRead(note.id)>
								<StatusLight variant=note.variant label=say("notes.{note.id}.title")>
								<span.showcase-Grow.showcase-Muted> say("notes.{note.id}.text")
								<Button size='S' variant='secondary' treatment='outline' disabled=store.isRead(note.id) @click=store.markRead(note.id)>
									say(store.isRead(note.id) ? 'notes.done' : 'notes.markRead')

connectStore(DashboardTemplate, DashboardStore)

global css .showcase-Dashboard
	align-content: start

global css .showcase-Dashboard-bar
	flex-wrap: wrap
	padding: var(--spectrum-spacing-200) var(--spectrum-spacing-300)
	border-block-end: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)

global css .showcase-Dashboard-title
	flex-wrap: wrap
	align-items: flex-end

global css .showcase-Kpis
	display: grid
	grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr))
	gap: var(--spectrum-spacing-300)

global css .showcase-Card, .showcase-Kpi
	padding: var(--spectrum-spacing-300)
	border: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
	border-radius: var(--spectrum-corner-radius-200)
	background-color: var(--spectrum-background-layer-1-color)
	min-inline-size: 0

global css .showcase-Kpi-value
	font-size: var(--spectrum-font-size-700)
	font-weight: var(--spectrum-bold-font-weight)
	margin-block: var(--spectrum-spacing-100)

global css .showcase-Dashboard-split
	display: grid
	grid-template-columns: minmax(0, 4fr) minmax(0, 3fr)
	gap: var(--spectrum-spacing-300)

global css .showcase-Chart
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center
	gap: var(--spectrum-spacing-100)
	min-block-size: 18rem
	text-align: center
	color: var(--spectrum-neutral-subdued-content-color-default)

global css .showcase-Chart p
	margin: 0

global css .showcase-Dashboard-sales, .showcase-Dashboard-notes
	list-style: none
	margin: 0
	padding: 0
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-300)

global css .showcase-Dashboard-notes li
	padding: var(--spectrum-spacing-200)
	border: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
	border-radius: var(--spectrum-corner-radius-200)

global css .showcase-Dashboard-notes li.is-read
	opacity: 0.6

global css @media(max-width: 1100px)
	.showcase-Dashboard-split
		grid-template-columns: minmax(0, 1fr)
