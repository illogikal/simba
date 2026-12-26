import { AppFrame } from 'simba/app-frame'
import { ActionButton } from 'simba/action-button'
import { Box } from 'simba/box'
import { Button } from 'simba/button'
import { Container } from 'simba/container'
import { Flex } from 'simba/flex'
import { Grid } from 'simba/grid'
import { Link } from 'simba/link'
import { PageHeader } from 'simba/page-header'
import { ScrollArea } from 'simba/scroll-area'
import { Search } from 'simba/search'
import { SideNav, SideNavItem } from 'simba/side-nav'
import { Spacer } from 'simba/spacer'
import { Toolbar } from 'simba/toolbar'
import { CodeBlock } from '../code-block'
import { Rich } from '../rich'
import { t } from '../../i18n/index'

const SECTIONS = ['rows', 'grids', 'surfaces', 'pages', 'frame', 'values']

# The code under each example: what the example above it is, as a page would write it. Code,
# so not translated; the words in it are sample words.
const CODE = {
	rows: """
<Flex align='center'>
	<Heading size='S'> "Inbox"
	<Spacer>
	<Button variant='secondary'> "Mark all read"
	<Button variant='accent'> "Compose"

<Flex direction='column' gap='100' list>
	for message in mail
		<MailRow message=message>
"""
	grids: """
# as many columns as fit, never narrower than 10rem
<Grid columns='auto' minItemWidth='10rem'>
	for card in cards
		<Card …>

# two columns that become one where the grid, not the window, is narrow
<Grid columns='2fr 1fr' stackBelow=520>
	<Chart>
	<RecentSales>
"""
	surfaces: """
<Container size='M'>
	<Grid columns='3' gap='200'>
		<Box> <Detail> "Revenue"; <Heading> "$45,158"
		<Box layer='2' bordered=no> …
		<Box layer='elevated' radius='L' label='Activity'> …
"""
	pages: """
<PageHeader heading='Files' description='Everything your team has shared.'>
	<Button slot='actions' variant='accent'> "Upload"
<Toolbar label='Files'>
	<ActionButton icon='ViewGrid' label='Tiles' hideLabel quiet>
	<ActionButton icon='ViewList' label='List' hideLabel quiet>
	<Spacer>
	<Search ariaLabel='Find a file'>
<ScrollArea maxHeight=240 label='Files'>
	for file in files: <FileRow file=file>
"""
	frame: """
<AppFrame navLabel='Mail' menuLabel='Menu'>
	<strong slot='header'> "Simba Mail"
	<Spacer slot='header'>
	<Avatar slot='header' name=me>
	<SideNav slot='nav' label='Folders' value=folder>
		<SideNavItem label='Inbox' href='/inbox'>
		<SideNavItem label='Sent' href='/sent'>
	<Container> <PageHeader heading='Inbox'>; …
"""
	values: """
<Flex gap='300'>                    # Spectrum's spacing-300
<Flex gap='1.5rem'>                 # any CSS length
<Box padding='300 0'>               # the token above and below, nothing either side
<Grid gap='clamp(8px, 2vw, 24px)'>  # any CSS spacing value
"""
}

# The Layouts guide: what each layout component is for, each with a small live example and the
# code that makes it, and the values their room takes.
export tag LayoutsPage
	def say key, options = {}
		t("layouts.{key}", options)

	<self.docs-DocPage>
		<header>
			<h1.docs-DocPage-title> say('title')
			<p.docs-DocPage-description> say('description')

		<nav.docs-DocPage-toc ariaLabel=say('onThisPage')>
			<ul>
				for id in SECTIONS
					<li> <Link href="#{id}" quiet> say("sections.{id}")

		<section id='rows'>
			<h2.docs-H2> say('sections.rows')
			<p> <Rich text=say('rows.body')>
			<Box.docs-Layouts-demo layer='base'>
				<Flex align='center'>
					<strong> say('demo.inbox')
					<Spacer>
					<Button variant='secondary' treatment='outline' size='S'> say('demo.markRead')
					<Button variant='accent' size='S'> say('demo.compose')
			<CodeBlock title='main.imba' language='imba' code=CODE.rows>

		<section id='grids'>
			<h2.docs-H2> say('sections.grids')
			<p> <Rich text=say('grids.body')>
			<Box.docs-Layouts-demo layer='base'>
				<Flex direction='column' gap='300'>
					<Grid columns='auto' minItemWidth='8rem' gap='200'>
						for n in [1 .. 6]
							<Box padding='200' layer='1'> say('demo.card', n: n)
					<Grid columns='2fr 1fr' stackBelow=520 gap='200'>
						<Box padding='200' layer='1'> say('demo.wide')
						<Box padding='200' layer='1'> say('demo.narrow')
			<CodeBlock title='main.imba' language='imba' code=CODE.grids>

		<section id='surfaces'>
			<h2.docs-H2> say('sections.surfaces')
			<p> <Rich text=say('surfaces.body')>
			<Box.docs-Layouts-demo layer='base'>
				<Grid columns='3' gap='200' stackBelow=480>
					<Box> say('demo.layer1')
					<Box layer='2' bordered=no> say('demo.layer2')
					<Box layer='elevated' radius='L' bordered=no> say('demo.elevated')
			<CodeBlock title='main.imba' language='imba' code=CODE.surfaces>

		<section id='pages'>
			<h2.docs-H2> say('sections.pages')
			<p> <Rich text=say('pages.body')>
			<Box.docs-Layouts-demo layer='base'>
				<PageHeader heading=say('demo.files') description=say('demo.filesDescription') level=3 size='M'>
					<Button slot='actions' variant='accent' size='S'> say('demo.upload')
				<Toolbar label=say('demo.files')>
					<ActionButton icon='ViewGrid' label=say('demo.tiles') hideLabel=yes quiet=yes size='S'>
					<ActionButton icon='ViewList' label=say('demo.list') hideLabel=yes quiet=yes size='S'>
					<Spacer>
					<Search size='S' ariaLabel=say('demo.find') placeholder=say('demo.find')>
				<ScrollArea.docs-Layouts-scroll maxHeight=120 label=say('demo.files')>
					for n in [1 .. 12]
						<p.docs-Layouts-file> say('demo.file', n: n)
			<CodeBlock title='main.imba' language='imba' code=CODE.pages>

		<section id='frame'>
			<h2.docs-H2> say('sections.frame')
			<p> <Rich text=say('frame.body')>
			<div.docs-Layouts-frame>
				<AppFrame contained=yes navLabel=say('demo.brand') menuLabel=say('demo.menu') narrowAt=600>
					<strong slot='header'> say('demo.brand')
					<SideNav slot='nav' label=say('demo.folders') value='inbox'>
						<SideNavItem label=say('demo.inbox') value='inbox'>
						<SideNavItem label=say('demo.sent') value='sent'>
					<Container size='full' padding='300'>
						<PageHeader heading=say('demo.inbox') level=3 size='M'>
			<CodeBlock title='main.imba' language='imba' code=CODE.frame>

		<section id='values'>
			<h2.docs-H2> say('sections.values')
			<p> <Rich text=say('values.body')>
			<CodeBlock title='main.imba' language='imba' code=CODE.values>

global css .docs-Layouts-demo
	margin-block: var(--spectrum-spacing-300)

global css .docs-Layouts-scroll
	border-block-start: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
	margin-block-start: var(--spectrum-spacing-200)

global css .docs-Layouts-file
	margin: 0
	padding: 6px 8px
	border-block-end: 1px solid var(--spectrum-gray-200)
	font-size: var(--spectrum-font-size-100)

global css .docs-Layouts-frame
	block-size: 260px
	margin-block: var(--spectrum-spacing-300)
	border: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
	border-radius: var(--spectrum-corner-radius-200)
	overflow: auto
