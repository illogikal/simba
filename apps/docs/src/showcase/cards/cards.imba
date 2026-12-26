import { connectStore } from 'simba/store-tag'
import { Avatar } from 'simba/avatar'
import { Button } from 'simba/button'
import { Counter } from 'simba/counter'
import { Divider } from 'simba/divider'
import { Heading } from 'simba/heading'
import { Picker } from 'simba/picker'
import { Radio, RadioGroup } from 'simba/radio'
import { StatusLight } from 'simba/status-light'
import { Switch } from 'simba/switch'
import { TextArea } from 'simba/text-area'
import { TextField } from 'simba/text-field'
import { i18n, t } from '../../i18n/index'
import { pause } from '../pretend'
import { CardsStore, MEMBERS, SHARED, COOKIES } from './cards.store'

const NOTIFY = ['everything', 'available', 'ignoring']
const DOC_LINK = 'https://example.com/link/to/document'

def say key, options = {}
	t("showcase.cards.{key}", options)

# "id=Label,…" for a Picker, from keys under showcase.cards.<group>
def options group, ids
	ids.map(do(id) id + '=' + say(group + '.' + id)).join(',')

# the twelve months by name, in the page's language
def months
	const name = new Intl.DateTimeFormat(i18n.locale, month: 'long')
	const list = []
	let m = 0
	while m < 12
		list.push "{m + 1}={name.format(new Date(2026, m, 1))}"
		m += 1
	list.join(',')

def years
	const now = new Date!.getFullYear!
	const list = []
	let y = now
	while y < now + 10
		list.push "{y}={y}"
		y += 1
	list.join(',')

# A card's frame: its title, a line under it, then whatever it holds.
tag ShowcaseCard
	prop title = ''
	prop subtitle = ''

	<self.showcase-Card.showcase-Stack>
		<div>
			<Heading level=2 size='S' noMargin=yes> title
			<p.showcase-Muted> subtitle if subtitle
		<slot>

# A person in a list: their face, name and address, and whatever goes at the end of the row.
tag PersonRow
	prop who = ''

	<self.showcase-Row>
		<Avatar size='M' name=say("people.{who}") src=(who == 'sofia' ? '/images/showcase/person.jpg' : '')>
		<div.showcase-Grow>
			<div> say("people.{who}")
			<div.showcase-Muted> say("emails.{who}")
		<slot>

# Eight cards of the kind every app has somewhere: sign-up, payment, team, sharing, a report,
# cookies, notifications and a repository.
export tag CardsTemplate
	def copyLink signal
		await globalThis.navigator.clipboard.writeText(DOC_LINK) if globalThis.navigator.clipboard
		await pause(300, signal)

	def report signal
		await pause(900, signal)
		store.set('subject', '')

	<self.showcase-Cards.showcase-Fill>
		<ShowcaseCard title=say('signup.title') subtitle=say('signup.subtitle')>
			<div.showcase-Cards-pair>
				<Button variant='secondary' treatment='outline' fullWidth=yes> say('signup.github')
				<Button variant='secondary' treatment='outline' fullWidth=yes> say('signup.google')
			<p.showcase-Cards-or> say('signup.or')
			<TextField type='email' fullWidth=yes label=say('email') placeholder=say('emailPlaceholder')
				value=store.signupEmail @input.self=(store.set('signupEmail', $1.detail.value))>
			<TextField type='password' fullWidth=yes label=say('password')>
			<Button variant='accent' fullWidth=yes> say('signup.create')

		<ShowcaseCard title=say('payment.title') subtitle=say('payment.subtitle')>
			<RadioGroup label=say('payment.method') horizontal=yes value=store.payment @change.self=(store.set('payment', $1.detail.value))>
				<Radio value='card' label=say('payment.card')>
				<Radio value='paypal' label=say('payment.paypal')>
				<Radio value='apple' label=say('payment.apple')>
			<TextField fullWidth=yes label=say('payment.name') autoComplete='cc-name'>
			<TextField fullWidth=yes label=say('payment.number') autoComplete='cc-number' placeholder='0000 0000 0000 0000'>
			<div.showcase-Cards-trio>
				<Picker fullWidth=yes label=say('payment.month') placeholder=say('payment.month') options=months! value=store.month @change.self=(store.set('month', $1.detail.value))>
				<Picker fullWidth=yes label=say('payment.year') placeholder=say('payment.year') options=years! value=store.year @change.self=(store.set('year', $1.detail.value))>
				<TextField fullWidth=yes label=say('payment.cvc') autoComplete='cc-csc' placeholder='123'>
			<Button variant='accent' fullWidth=yes> say('continue')

		<ShowcaseCard title=say('team.title') subtitle=say('team.subtitle')>
			for who in MEMBERS
				<PersonRow who=who>
					<Picker quiet=yes label=say('team.role') value=store.roles.get(who) options=options('roles', ['owner', 'member', 'billing', 'viewer'])
						@change.self=(store.setRole(who, $1.detail.value))>

		<ShowcaseCard title=say('share.title') subtitle=say('share.subtitle')>
			<div.showcase-Row.showcase-Cards-link>
				<TextField.showcase-Grow fullWidth=yes readOnly=yes label=say('share.link') value=DOC_LINK>
				<Button variant='secondary' noWrap=yes action=copyLink.bind(self) successLabel=say('share.copied')> say('share.copy')
			<Divider size='S'>
			<Heading level=3 size='XS' noMargin=yes> say('share.people')
			for who in SHARED
				<PersonRow who=who>
					<Picker quiet=yes label=say('share.access') value=store.access.get(who) options=options('access', ['edit', 'view'])
						@change.self=(store.setAccess(who, $1.detail.value))>

		<ShowcaseCard title=say('issue.title') subtitle=say('issue.subtitle')>
			<div.showcase-Cards-pair>
				<Picker fullWidth=yes label=say('issue.area') value=store.area options=options('areas', ['team', 'billing', 'account', 'deployments', 'support'])
					@change.self=(store.set('area', $1.detail.value))>
				<Picker fullWidth=yes label=say('issue.level') value=store.level options=options('levels', ['1', '2', '3', '4'])
					@change.self=(store.set('level', $1.detail.value))>
			<TextField fullWidth=yes label=say('issue.subject') placeholder=say('issue.subjectPlaceholder')
				value=store.subject @input.self=(store.set('subject', $1.detail.value))>
			<TextArea fullWidth=yes rows=4 label=say('issue.description') placeholder=say('issue.descriptionPlaceholder')>
			<div.showcase-Row.showcase-Cards-end>
				<Button variant='secondary' treatment='outline'> say('cancel')
				<Button variant='accent' disabled=!store.subject.trim! action=report.bind(self) successLabel=say('issue.sent')> say('issue.submit')

		<ShowcaseCard title=say('cookies.title') subtitle=say('cookies.subtitle')>
			for id in COOKIES
				<div>
					<Switch label=say("cookies.{id}.title") labelFirst=yes fullWidth=yes checked=store.cookies.get(id)
						disabled=(id == 'necessary') @change.self=(store.setCookie(id, $1.detail.checked))>
					<p.showcase-Muted> say("cookies.{id}.text")
			<Button variant='secondary' treatment='outline' fullWidth=yes> say('cookies.save')

		<ShowcaseCard title=say('notify.title') subtitle=say('notify.subtitle')>
			<RadioGroup label=say('notify.title') value=store.notify @change.self=(store.set('notify', $1.detail.value))>
				for id in NOTIFY
					<Radio value=id label=say("notify.{id}.title")>
			<p.showcase-Muted> say("notify.{store.notify}.text")

		<ShowcaseCard title=say('repo.title') subtitle=say('repo.subtitle')>
			<div.showcase-Row.showcase-Cards-repo>
				<StatusLight variant='seafoam' label=say('repo.language')>
				<span.showcase-Row>
					<Counter value=store.stars locale=i18n.locale>
					<span> say('repo.stars')
				<span.showcase-Muted> say('repo.updated')
			<Button variant=(store.starred ? 'accent' : 'secondary') treatment=(store.starred ? 'fill' : 'outline')
				icon=['Star', 'StarFilled'][+store.starred] @click=store.toggleStar!>
				say(store.starred ? 'repo.starred' : 'repo.star')

connectStore(CardsTemplate, CardsStore)

global css .showcase-Cards
	columns: 3 20rem
	column-gap: var(--spectrum-spacing-300)

global css .showcase-Cards > *
	break-inside: avoid
	margin-block-end: var(--spectrum-spacing-300)

global css .showcase-Cards-pair
	display: grid
	grid-template-columns: 1fr 1fr
	gap: var(--spectrum-spacing-200)

global css .showcase-Cards-trio
	display: grid
	grid-template-columns: 1fr 1fr 1fr
	gap: var(--spectrum-spacing-200)
	align-items: end

global css .showcase-Cards-or
	margin: 0
	text-align: center
	text-transform: uppercase
	font-size: var(--spectrum-font-size-50)
	letter-spacing: 0.06em
	color: var(--spectrum-neutral-subdued-content-color-default)

global css .showcase-Cards-link, .showcase-Cards-end
	align-items: flex-end

global css .showcase-Cards-end
	justify-content: space-between

global css .showcase-Cards-repo
	flex-wrap: wrap
	gap: var(--spectrum-spacing-300)
