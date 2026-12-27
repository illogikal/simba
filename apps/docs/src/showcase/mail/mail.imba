import { connectStore } from 'simba/store-tag'
import { ActionButton } from 'simba/action-button'
import { ActionGroup } from 'simba/action-group'
import { Avatar } from 'simba/avatar'
import { Badge } from 'simba/badge'
import { Button } from 'simba/button'
import { Divider } from 'simba/divider'
import { Heading } from 'simba/heading'
import { IllustratedMessage } from 'simba/illustrated-message'
import { Picker } from 'simba/picker'
import { Search } from 'simba/search'
import { SideNav, SideNavItem } from 'simba/side-nav'
import { SplitView } from 'simba/split-view'
import { Switch } from 'simba/switch'
import { TextArea } from 'simba/text-area'
import { AppFrame } from 'simba/app-frame'
import { Flex } from 'simba/flex'
import { Spacer } from 'simba/spacer'
import { i18n, t } from '../../i18n/index'
import { lookup, pause } from '../pretend'
import { MailStore, FOLDERS, CATEGORIES } from './mail.store'

const FOLDER_ICONS = lookup('inbox=Email, drafts=FileText, sent=Send, junk=ReportAbuse, trash=Delete, archive=Archive')
const CATEGORY_ICONS = lookup('social=People, updates=InfoCircle, forums=Comment, shopping=ShoppingCart, promotions=Tag')
const TAG_COLORS = { meeting: 'seafoam', work: 'indigo', important: 'magenta', personal: 'yellow', budget: 'fuchsia' }

# the sender with a photo; the rest show their initials
const PHOTOS = { m4: '/images/showcase/person.jpg' }

def words id, part
	t("showcase.mail.messages.{id}.{part}")

# "25 minutes ago", "3 days ago", in the page's language
def ago minutes
	const say = new Intl.RelativeTimeFormat(i18n.locale, numeric: 'auto')
	return say.format(-minutes, 'minute') if minutes < 60
	return say.format(-Math.round(minutes / 60), 'hour') if minutes < 1440
	return say.format(-Math.round(minutes / 1440), 'day') if minutes < 10080
	say.format(-Math.round(minutes / 10080), 'week')

# One row of the message list: a button, so the list is walked with Tab and opened with Enter.
tag MailRow
	prop message
	prop current = no

	<self>
		<button.showcase-MailRow .is-current=current .is-unread=!message.read type='button'>
			<Flex align='center' inline=yes>
				<strong.showcase-Grow> words(message.id, 'from')
				<span.showcase-Muted> ago(message.minutesAgo)
			<span.showcase-MailRow-subject> words(message.id, 'subject')
			<span.showcase-MailRow-preview> words(message.id, 'body')
			<Flex.showcase-MailRow-tags align='center' inline=yes>
				for tagName in message.tags
					<Badge size='S' variant=TAG_COLORS[tagName]> t("showcase.mail.tags.{tagName}")

# The open message: the toolbar over it, who sent it, the words, and a reply box under them.
tag MailReader
	prop mail

	def send signal
		await pause(900, signal)
		mail.set('reply', '')

	<self.showcase-MailReader>
		const message = mail.open
		<Flex.showcase-MailReader-tools align='center'>
			<ActionGroup quiet=yes label=t("showcase.mail.actions.label")>
				<ActionButton item=yes quiet=yes icon='Archive' label=t("showcase.mail.actions.archive") hideLabel=yes disabled=!message @click=mail.move('archive')>
				<ActionButton item=yes quiet=yes icon='ReportAbuse' label=t("showcase.mail.actions.junk") hideLabel=yes disabled=!message @click=mail.move('junk')>
				<ActionButton item=yes quiet=yes icon='Delete' label=t("showcase.mail.actions.trash") hideLabel=yes disabled=!message @click=mail.move('trash')>
				<ActionButton item=yes quiet=yes icon='Clock' label=t("showcase.mail.actions.snooze") hideLabel=yes disabled=!message>
			<Spacer>
			<ActionGroup quiet=yes label=t("showcase.mail.actions.respond")>
				<ActionButton item=yes quiet=yes icon='Comment' label=t("showcase.mail.actions.reply") hideLabel=yes disabled=!message>
				<ActionButton item=yes quiet=yes icon='Share' label=t("showcase.mail.actions.forward") hideLabel=yes disabled=!message>
				<ActionButton item=yes quiet=yes icon='Email' label=t("showcase.mail.actions.unread") hideLabel=yes disabled=!message @click=mail.markUnread!>
		<Divider size='S'>
		if message
			<Flex.showcase-MailReader-head align='center'>
				<Avatar size='L' name=words(message.id, 'from') src=(PHOTOS[message.id] or '')>
				<div.showcase-Grow>
					<Heading level=3 size='S' noMargin=yes> words(message.id, 'from')
					<p.showcase-MailReader-subject> words(message.id, 'subject')
					<p.showcase-Muted> t("showcase.mail.replyTo", address: words(message.id, 'address'))
				<span.showcase-Muted> ago(message.minutesAgo)
			<Divider size='S'>
			<div.showcase-MailReader-body tabIndex=0 aria-label=words(message.id, 'subject')>
				for paragraph in words(message.id, 'full').split('\n\n')
					<p> paragraph
			<Divider size='S'>
			<form.showcase-Stack.showcase-Fill.showcase-MailReader-reply @submit.prevent>
				<TextArea fullWidth=yes rows=4 label=t("showcase.mail.replyLabel", name: words(message.id, 'from'))
					value=mail.reply @input.self=(mail.set('reply', $1.detail.value))>
				<Flex align='center'>
					<Switch label=t("showcase.mail.mute") checked=mail.muted @change.self=(mail.set('muted', $1.detail.checked))>
					<Spacer>
					<Button variant='accent' size='S' disabled=!mail.reply.trim! action=send.bind(self) successLabel=t("showcase.mail.sent")>
						t("showcase.mail.send")
		else
			<IllustratedMessage illustration='file' heading=t("showcase.mail.noneOpen") description=t("showcase.mail.noneOpenHint")>

# A mail client in three resizable panes: folders, the list of messages, the open message.
export tag MailTemplate
	def textOf message
		['from', 'subject', 'body'].map(do words(message.id, $1)).join(' ')

	<self.showcase-Window.showcase-Mail>
		const list = store.listFor(textOf)
		# A contained AppFrame: the account and folders down the side, and the list and the open
		# message side by side, resizable, as the page. Narrower than 800px — the frame's own width
		# — the folders become a panel behind a menu button.
		<AppFrame contained=yes stickyHeader=no navWidth='13rem' narrowAt=800
			navLabel=t("showcase.mail.folders.label") menuLabel=t('app.menu')>
			<Flex.showcase-Mail-nav slot='nav' direction='column'>
				<Picker label=t("showcase.mail.account") fullWidth=yes quiet=yes value=store.account
					options="work={t('showcase.mail.accounts.work')},personal={t('showcase.mail.accounts.personal')}"
					@change.self=(store.set('account', $1.detail.value))>
				<SideNav hasIcon=yes label=t("showcase.mail.folders.label") value=store.folder @select=(store.openFolder($1.detail.value))>
					for folder in FOLDERS
						<SideNavItem value=folder icon=FOLDER_ICONS[folder] label=t("showcase.mail.folders.{folder}")>
				<SideNav hasIcon=yes label=t("showcase.mail.categories.label")>
					<SideNavItem heading=t("showcase.mail.categories.label")>
						for category in CATEGORIES
							<SideNavItem value=category icon=CATEGORY_ICONS[category] label=t("showcase.mail.categories.{category}")>
			<SplitView sizes=[42, 58] min=25 label=t("showcase.mail.panes")>
				<Flex.showcase-Fill.showcase-Mail-list direction='column' padding='300'>
					<Flex align='center'>
						<Heading.showcase-Grow level=2 size='M' noMargin=yes> t("showcase.mail.folders.{store.folder}")
						if store.unreadIn(store.folder)
							<Badge size='S' variant='accent'> t("showcase.mail.unreadCount", count: store.unreadIn(store.folder))
					<ActionGroup compact=yes label=t("showcase.mail.show")>
						<ActionButton item=yes size='S' selected=!store.unreadOnly label=t("showcase.mail.all") @click=store.set('unreadOnly', no)>
						<ActionButton item=yes size='S' selected=store.unreadOnly label=t("showcase.mail.unread") @click=store.set('unreadOnly', yes)>
					<Search fullWidth=yes label=t("showcase.mail.search") placeholder=t("showcase.mail.search") value=store.query
						@input.self=(store.set('query', $1.detail.value)) @clear=(store.set('query', ''))>
					<div.showcase-Mail-rows role='list' tabIndex=0 aria-label=t("showcase.mail.folders.{store.folder}")>
						for message in list
							<MailRow role='listitem' key=message.id message=message current=(message.id == store.openId) @click=store.pick(message.id)>
						if !list.length
							<p.showcase-Muted> t("showcase.mail.empty")
				<MailReader.showcase-Panel mail=store>

connectStore(MailTemplate, MailStore)

global css .showcase-Mail
	block-size: 44rem

# The frame fills the window, and its page part is a column the split view fills, so the list and
# the open message each scroll in their own pane.
global css .showcase-Mail .spectrum-AppFrame
	block-size: 100%

global css .showcase-Mail .spectrum-AppFrame-main
	display: flex
	flex-direction: column

global css .showcase-Mail .spectrum-SplitView-host
	flex: 1 1 auto
	min-block-size: 0

global css .showcase-Mail .spectrum-SplitView
	block-size: 100%

global css .showcase-Mail-list, .showcase-MailReader
	block-size: 100%
	box-sizing: border-box
	overflow: hidden

global css .showcase-Mail-rows
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-100)
	overflow-y: auto
	flex: 1 1 auto
	min-block-size: 0

global css .showcase-MailRow
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-75)
	inline-size: 100%
	padding: var(--spectrum-spacing-200)
	border: var(--spectrum-border-width-100) solid var(--spectrum-gray-200)
	border-radius: var(--spectrum-corner-radius-200)
	background: transparent
	color: inherit
	font: inherit
	text-align: start
	cursor: pointer

global css .showcase-MailRow@hover
	background-color: var(--spectrum-gray-100)

global css .showcase-MailRow.is-current
	background-color: var(--spectrum-gray-200)

global css .showcase-MailRow@focus-visible
	outline: 2px solid var(--spectrum-focus-indicator-color)
	outline-offset: 2px

global css .showcase-MailRow strong
	font-weight: var(--spectrum-regular-font-weight)

global css .showcase-MailRow.is-unread strong
	font-weight: var(--spectrum-bold-font-weight)

global css .showcase-MailRow-subject
	font-size: var(--spectrum-font-size-75)
	font-weight: var(--spectrum-medium-font-weight)

global css .showcase-MailRow-preview
	display: -webkit-box
	-webkit-line-clamp: 2
	-webkit-box-orient: vertical
	overflow: hidden
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-neutral-subdued-content-color-default)

global css .showcase-MailRow-tags
	flex-wrap: wrap
	gap: var(--spectrum-spacing-75)

global css .showcase-MailReader
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-200)

global css .showcase-MailReader-tools
	gap: var(--spectrum-spacing-100)

global css .showcase-MailReader-subject
	margin: 0
	font-size: var(--spectrum-font-size-75)

global css .showcase-MailReader-body
	flex: 1 1 auto
	min-block-size: 0
	overflow-y: auto
	white-space: pre-line
	font-size: var(--spectrum-font-size-100)
	line-height: 1.6

global css .showcase-MailReader-body p
	margin-block: 0 var(--spectrum-spacing-300)

global css @media(max-width: 900px)
	.showcase-Mail
		block-size: auto
	.showcase-Mail-nav
		display: none
