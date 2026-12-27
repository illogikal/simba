import { connectStore } from 'simba/store-tag'
import { Avatar } from 'simba/avatar'
import { Button } from 'simba/button'
import { ColorField } from 'simba/color-field'
import { ContextualHelp } from 'simba/contextual-help'
import { Divider } from 'simba/divider'
import { FontField } from 'simba/font-field'
import { Heading } from 'simba/heading'
import { Picker } from 'simba/picker'
import { SideNav, SideNavItem } from 'simba/side-nav'
import { Slider } from 'simba/slider'
import { SpacingField } from 'simba/spacing-field'
import { Switch } from 'simba/switch'
import { TextField } from 'simba/text-field'
import { Flex } from 'simba/flex'
import { Grid } from 'simba/grid'
import { AppFrame } from 'simba/app-frame'
import { PageHeader } from 'simba/page-header'
import { t } from '../../i18n/index'
import { lookup, pause } from '../pretend'
import { SettingsStore, PAGES, CHANNELS } from './settings.store'

const PAGE_ICONS = lookup('general=Settings, appearance=ColorFill, notifications=Bell')
const ZONES = ['Europe/London', 'Europe/Berlin', 'America/New_York', 'America/Los_Angeles', 'Asia/Tokyo', 'Asia/Shanghai']

def say key, options = {}
	t("showcase.settings.{key}", options)

# "Europe/London=London (GMT)" for each zone, named in the page's language
def zones
	const list = []
	for zone in ZONES
		const city = zone.split('/')[1].replace('_', ' ')
		const offset = new Intl.DateTimeFormat('en', timeZone: zone, timeZoneName: 'short').formatToParts(new Date).find(do $1.type == 'timeZoneName')
		list.push "{zone}={city} ({offset ? offset.value : zone})"
	list.join(',')

# A field with a ? beside it that says what the setting does.
tag SettingsField
	prop help = ''
	prop title = ''

	<self.showcase-Row.showcase-Settings-field>
		<div.showcase-Grow> <slot>
		<ContextualHelp heading=title body=help>

# What the workspace will look like: a small card drawn with the settings as they stand.
tag SettingsPreview
	prop settings

	<self.showcase-Settings-preview style=settings.previewStyle .is-compact=settings.compact aria-label=say('appearance.preview') role='img'>
		<div.showcase-Settings-sample>
			<Flex align='center'>
				<Avatar size='M' name=say('appearance.sampleName')>
				<div>
					<strong> say('appearance.sampleName')
					<div.showcase-Muted> say('appearance.sampleRole')
			<p> say('appearance.sampleText')
			<Flex align='center'>
				<span.showcase-Settings-button> say('appearance.sampleAction')
				<span.showcase-Settings-button.is-outline> say('appearance.sampleSecondary')

# Workspace settings: a side menu of pages, the workspace's look edited with simba's own
# design-token fields beside a live preview, and notification switches with quiet hours.
export tag SettingsTemplate
	def save signal
		await pause(700, signal)

	# A contained AppFrame: the sections down the side and the one open beside them. Narrower than
	# 700px (the frame's own width) the sections become a panel behind a menu button.
	<self.showcase-Window.showcase-Settings>
		<AppFrame contained=yes stickyHeader=no navWidth='14rem' narrowAt=700 navLabel=say('title') menuLabel=t('app.menu')>
			<div slot='nav'>
				<Heading level=2 size='S'> say('title')
				<SideNav hasIcon=yes label=say('title') value=store.page @select=(store.set('page', $1.detail.value))>
					for page in PAGES
						<SideNavItem value=page icon=PAGE_ICONS[page] label=say("{page}.title")>
			<Flex.showcase-Settings-main direction='column' padding='300'>
				<PageHeader heading=say("{store.page}.title") description=say("{store.page}.subtitle") level=3 size='M'>
				<Divider size='S'>
				if store.page == 'general'
					<TextField fullWidth=yes label=say('general.name') placeholder=say('general.namePlaceholder') value=store.name
						@input.self=(store.set('name', $1.detail.value))>
					<Picker fullWidth=yes label=say('general.timezone') value=store.timezone options=zones! @change.self=(store.set('timezone', $1.detail.value))>
				elif store.page == 'appearance'
					<Grid.showcase-Settings-look columns='2' gap='500' align='start' stackBelow='560'>
						<Flex direction='column'>
							<SettingsField title=say('appearance.accent') help=say('appearance.accentHelp')>
								<ColorField fullWidth=yes label=say('appearance.accent') value=store.accent palette=['#3b63fb', '#7e4bff', '#e8833a', '#2d9d78', '#d7373f']
									@change.self=(store.set('accent', $1.detail.value))>
							<SettingsField title=say('appearance.font') help=say('appearance.fontHelp')>
								<FontField fullWidth=yes facet='family' variables=yes label=say('appearance.font') family=store.font
									@change.self=(store.set('font', $1.detail.value or store.font))>
							<SettingsField title=say('appearance.spacing') help=say('appearance.spacingHelp')>
								<SpacingField fullWidth=yes variables=yes label=say('appearance.spacing') value=store.spacing
									@change.self=(store.set('spacing', $1.detail.value or store.spacing))>
							<SettingsField title=say('appearance.radius') help=say('appearance.radiusHelp')>
								<Slider label=say('appearance.radius') min=0 max=24 step=1 value=store.radius showValue=yes
									@input.self=(store.set('radius', $1.detail.value))>
							<Switch label=say('appearance.compact') checked=store.compact @change.self=(store.set('compact', $1.detail.checked))>
							<Switch label=say('appearance.motion') checked=store.reduceMotion @change.self=(store.set('reduceMotion', $1.detail.checked))>
						<Flex direction='column'>
							<p.showcase-Muted> say('appearance.preview')
							<SettingsPreview settings=store>
							<div> <Button variant='secondary' treatment='outline' disabled=!store.changed @click=store.resetLook!> say('appearance.reset')
				else
					for id in CHANNELS
						<Switch label=say("notifications.channels.{id}") labelFirst=yes fullWidth=yes checked=store.channels.get(id)
							@change.self=(store.setChannel(id, $1.detail.checked))>
					<Divider size='S'>
					<Heading level=4 size='XS' noMargin=yes> say('notifications.quiet')
					<Slider range=yes label=say('notifications.hours') min=0 max=24 step=1 value=store.dayStart secondValue=store.dayEnd showValue=yes
						@input.self=(store.update({ dayStart: $1.detail.value, dayEnd: $1.detail.secondValue }))>
					<p.showcase-Muted> say('notifications.hoursText', from: store.dayStart, to: store.dayEnd)
				<Flex.showcase-Settings-actions align='center'>
					<Button variant='accent' action=save.bind(self) successLabel=say('saved')> say('save')

connectStore(SettingsTemplate, SettingsStore)

global css .showcase-Settings-main
	max-inline-size: 60rem

global css .showcase-Settings-field
	align-items: flex-end

global css .showcase-Settings-actions
	justify-content: flex-end
	padding-block-start: var(--spectrum-spacing-300)

global css .showcase-Settings-preview
	padding: var(--spectrum-spacing-400)
	border-radius: var(--spectrum-corner-radius-300)
	background-color: var(--spectrum-gray-100)
	font-family: var(--showcase-font)

global css .showcase-Settings-sample
	display: flex
	flex-direction: column
	gap: var(--showcase-gap)
	padding: var(--showcase-gap)
	border-radius: var(--showcase-radius)
	background-color: var(--spectrum-background-layer-2-color)
	border: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)

global css .showcase-Settings-sample p
	margin: 0

global css .is-compact .showcase-Settings-sample
	gap: calc(var(--showcase-gap) / 2)
	padding: calc(var(--showcase-gap) / 2)
	font-size: var(--spectrum-font-size-75)

global css .showcase-Settings-button
	padding: 6px 14px
	border-radius: var(--showcase-radius)
	background-color: var(--showcase-accent)
	color: white
	font-weight: var(--spectrum-bold-font-weight)
	font-size: var(--spectrum-font-size-75)

global css .showcase-Settings-button.is-outline
	background-color: transparent
	color: var(--showcase-accent)
	box-shadow: inset 0 0 0 2px var(--showcase-accent)
