import { connectStore } from 'simba/store-tag'
import { ActionButton } from 'simba/action-button'
import { Button, namedError } from 'simba/button'
import { Checkbox } from 'simba/checkbox'
import { DatePicker } from 'simba/date-picker'
import { Divider } from 'simba/divider'
import { Heading } from 'simba/heading'
import { Picker } from 'simba/picker'
import { Radio, RadioGroup } from 'simba/radio'
import { ScrollMenu } from 'simba/scroll-menu'
import { Switch } from 'simba/switch'
import { TextArea } from 'simba/text-area'
import { TextField } from 'simba/text-field'
import { t } from '../../i18n/index'
import { pause } from '../pretend'
import { FormsStore, SECTIONS, EMAIL_TOPICS, SIDEBAR } from './forms.store'

# the fields each section checks before it saves
const FIELDS = { profile: ['username', 'email'], account: ['name'] }

def say key, options = {}
	t("showcase.forms.{key}", options)

def choices group, ids
	ids.map(do(id) id + '=' + say(group + '.' + id)).join(',')

# The top of a section: its name, what it is for, and a rule under them.
tag FormsHeading
	prop section = ''

	<self>
		<Heading level=3 size='S' noMargin=yes> say("{section}.title")
		<p.showcase-Muted> say("{section}.subtitle")
		<Divider size='S'>

# Account settings in five sections beside a menu that follows the scrolling; each section
# checks its own fields and saves on its own.
export tag FormsTemplate
	def field name
		store.shows(name) ? 'invalid' : 'neutral'

	def problem name
		const key = store.problemWith(name)
		key ? say("errors.{key}") : ''

	# The save of one section: its fields are checked first, and if any of them has a problem
	# the button goes back as it was (a ValidationError) while the fields say what to fix.
	def saver section
		do(signal)
			const fields = FIELDS[section] or []
			store.touchAll(fields)
			throw namedError('ValidationError', 'invalid') unless store.isValid(fields)
			await pause(800, signal)

	# the ScrollMenu's entries; built in a loop, since `.map(do { … })` trips the compiler
	get menu
		const list = []
		for id in SECTIONS
			list.push { key: "forms-{id}", label: say("{id}.title") }
		list

	def touched e
		store.touch(e.target.name) if e.target.name

	<self.showcase-Window.showcase-Forms>
		<div.showcase-Panel>
			<Heading level=2 size='L' noMargin=yes> say('title')
			<p.showcase-Muted> say('subtitle')
		<Divider size='S'>
		<ScrollMenu.showcase-Fill label=say('title') offset=80 sections=menu>
			<section.showcase-Stack.showcase-Forms-section id='forms-profile' @focusout=touched>
				<FormsHeading section='profile'>
				<TextField name='username' fullWidth=yes label=say('profile.username') helpText=say('profile.usernameHelp')
					value=store.username validation=field('username') errorText=problem('username')
					@input.self=(store.set('username', $1.detail.value))>
				<Picker fullWidth=yes label=say('profile.email') placeholder=say('profile.emailPlaceholder') value=store.email
					options=choices('addresses', ['m', 'google', 'support']) validation=field('email') errorText=problem('email')
					helpText=say('profile.emailHelp') @change.self=(store.set('email', $1.detail.value))>
				<TextArea fullWidth=yes rows=4 label=say('profile.bio') placeholder=say('profile.bioPlaceholder') maxLength=160 showCount=yes
					value=store.bio @input.self=(store.set('bio', $1.detail.value))>
				<div.showcase-Stack>
					for url, i in store.urls
						<TextField name="url{i}" type='url' fullWidth=yes label=(i == 0 ? say('profile.urls') : say('profile.urlNumber', number: i + 1))
							value=url validation=field("url{i}") errorText=problem("url{i}") @input.self=(store.setUrl(i, $1.detail.value))>
					<div> <ActionButton icon='Add' size='S' label=say('profile.addUrl') @click=store.addUrl!>
				<div> <Button variant='accent' action=saver('profile') successLabel=say('saved')> say('profile.save')

			<section.showcase-Stack.showcase-Forms-section id='forms-account' @focusout=touched>
				<FormsHeading section='account'>
				<TextField name='name' fullWidth=yes label=say('account.name') value=store.name validation=field('name') errorText=problem('name')
					@input.self=(store.set('name', $1.detail.value))>
				<DatePicker label=say('account.birthday') value=store.birthday helpText=say('account.birthdayHelp')
					@change.self=(store.set('birthday', $1.detail.value))>
				<Picker label=say('account.language') value=store.language options=choices('languages', ['en', 'de', 'es', 'ja', 'zh'])
					@change.self=(store.set('language', $1.detail.value))>
				<div> <Button variant='accent' action=saver('account') successLabel=say('saved')> say('account.save')

			<section.showcase-Stack.showcase-Forms-section id='forms-appearance'>
				<FormsHeading section='appearance'>
				<Picker label=say('appearance.font') value=store.font options=choices('fonts', ['inter', 'manrope', 'system'])
					helpText=say('appearance.fontHelp') @change.self=(store.set('font', $1.detail.value))>
				<RadioGroup label=say('appearance.theme') horizontal=yes value=store.theme @change.self=(store.set('theme', $1.detail.value))>
					<Radio value='light' label=say('appearance.light')>
					<Radio value='dark' label=say('appearance.dark')>
				<div.showcase-Forms-themes>
					for theme in ['light', 'dark']
						<button.showcase-Forms-theme .is-picked=(store.theme == theme) type='button' aria-pressed=String(store.theme == theme) @click=store.set('theme', theme)>
							<span.showcase-Forms-swatch .is-dark=(theme == 'dark')>
								<span>
								<span>
								<span>
							<span> say("appearance.{theme}")
				<div> <Button variant='accent' action=saver('appearance') successLabel=say('saved')> say('appearance.save')

			<section.showcase-Stack.showcase-Forms-section id='forms-notifications'>
				<FormsHeading section='notifications'>
				<RadioGroup label=say('notifications.notifyAbout') value=store.notify @change.self=(store.set('notify', $1.detail.value))>
					for id in ['all', 'mentions', 'nothing']
						<Radio value=id label=say("notifications.notify.{id}")>
				<Heading level=4 size='XS' noMargin=yes> say('notifications.emails')
				for topic in EMAIL_TOPICS
					<div.showcase-Forms-switch>
						<Switch label=say("notifications.topics.{topic}.title") labelFirst=yes fullWidth=yes checked=store.emails.get(topic)
							disabled=(topic == 'security') @change.self=(store.setEmail(topic, $1.detail.checked))>
						<p.showcase-Muted> say("notifications.topics.{topic}.text")
				<Checkbox label=say('notifications.mobile') checked=store.mobile @change.self=(store.set('mobile', $1.detail.checked))>
				<div> <Button variant='accent' action=saver('notifications') successLabel=say('saved')> say('notifications.save')

			<section.showcase-Stack.showcase-Forms-section id='forms-display'>
				<FormsHeading section='display'>
				<p> say('display.sidebar')
				for item in SIDEBAR
					<Checkbox label=say("display.items.{item}") checked=store.sidebar.includes(item)
						@change.self=(store.toggleSidebar(item, $1.detail.checked))>
				<div> <Button variant='accent' action=saver('display') successLabel=say('saved')> say('display.save')

connectStore(FormsTemplate, FormsStore)

global css .showcase-Forms
	align-content: start
	--mod-scroll-menu-height: 40rem

global css .showcase-Forms .spectrum-ScrollMenu
	padding-inline: var(--spectrum-spacing-300)

global css .showcase-Forms-section
	max-inline-size: 36rem
	padding-block-end: var(--spectrum-spacing-600)

global css .showcase-Forms-switch
	padding: var(--spectrum-spacing-200) var(--spectrum-spacing-300)
	border: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
	border-radius: var(--spectrum-corner-radius-200)

global css .showcase-Forms-themes
	display: flex
	gap: var(--spectrum-spacing-300)

global css .showcase-Forms-theme
	display: flex
	flex-direction: column
	align-items: center
	gap: var(--spectrum-spacing-100)
	padding: var(--spectrum-spacing-100)
	border: 2px solid var(--spectrum-gray-300)
	border-radius: var(--spectrum-corner-radius-200)
	background: none
	color: inherit
	font: inherit
	cursor: pointer

global css .showcase-Forms-theme.is-picked
	border-color: var(--spectrum-accent-color-900)

# a miniature of the page in that theme: three bars of "content"
global css .showcase-Forms-swatch
	display: flex
	flex-direction: column
	gap: 6px
	inline-size: 9rem
	padding: 10px
	box-sizing: border-box
	border-radius: var(--spectrum-corner-radius-100)
	background-color: #ecedef

global css .showcase-Forms-swatch > span
	block-size: 14px
	border-radius: 4px
	background-color: #fff

global css .showcase-Forms-swatch.is-dark
	background-color: #1e1e1e

global css .showcase-Forms-swatch.is-dark > span
	background-color: #3a3a3a
