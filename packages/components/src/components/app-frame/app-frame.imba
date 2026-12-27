# The AppFrame's own rules: there is no Spectrum CSS for an app's shell, so they are all in the
# file's "Local styles" section.
import './app-frame.styles'
import { AppFrameStore } from './app-frame.store'
import { connectStore } from '../../lib/store-tag'
import { layoutLength, applyLayoutVars, unwatchWidth, watchWidth } from '../../lib/layout'
import { ActionButton } from '../action-button/action-button'
import { Underlay } from '../underlay/underlay'

export * from './app-frame.store'

# The shell of an app: a header across the top, a navigation down the side, the page, and an
# aside and a footer if it has them. Each is the landmark a screen reader expects — banner,
# navigation, main, complementary, contentinfo — so nothing on the page sits outside one.
#
#   <AppFrame navLabel='Site'>
#   	<a slot='header' href='/'> "Simba"
#   	<SideNav slot='nav' …>
#   	<Container> <PageHeader heading='Inbox'>; …
#
# The header stays at the top and the navigation beside the page, scrolling on its own. Below
# `narrowAt` — the frame's own width, so a frame in a preview behaves like one on a phone — the
# navigation becomes a panel that slides in from the start, opened by a menu button the frame
# puts in its header: Escape or a press outside closes it, focus goes into it when it opens and
# back to the button when it closes, and while it is shut nothing in it can be tabbed to.
let nextFrameId = 0

export tag AppFrame
	#width = -1
	#headerWatch = null
	# the navigation's id, which the menu button points at
	#navId = "simba-app-frame-nav-{++nextFrameId}"

	get narrow
		const line = Number.parseFloat(layoutLength(store.narrowAt))
		line > 0 and #width >= 0 and #width < line

	get drawerOpen
		narrow and store.navOpen

	def mount
		watchWidth(self) do(width)
			const was = narrow
			#width = width
			store.set('navOpen', no) if was and !narrow
			imba.commit! if narrow != was
		# the navigation is stuck below the header, which needs the header's height as a number:
		# it changes as the header wraps, and with the language
		if $header and globalThis.ResizeObserver
			#headerWatch = new globalThis.ResizeObserver do
				self.style.setProperty('--spectrum-app-frame-header-height', "{Math.round($header.offsetHeight)}px")
			#headerWatch.observe($header)

	def unmount
		unwatchWidth(self)
		#headerWatch..disconnect!

	def rendered
		applyLayoutVars(self, {
			'--spectrum-app-frame-nav-width': layoutLength(store.navWidth)
			'--spectrum-app-frame-aside-width': layoutLength(store.asideWidth)
		})
		# A part nobody gave is not drawn, and not a landmark with nothing in it.
		for part in [$headerContent, $nav, self.querySelector('.spectrum-AppFrame-aside'), $footer] when part
			const empty = part.childElementCount == 0
			part.hidden = empty unless part.hidden == empty
		$header.hidden = $headerContent.hidden and !(narrow and !$nav.hidden) if $header
		# A shut panel is out of the Tab order and the accessibility tree: `inert` does both.
		if $nav
			const shut = narrow and !store.navOpen
			if shut != $nav.hasAttribute('inert')
				shut ? $nav.setAttribute('inert', '') : $nav.removeAttribute('inert')

	def openNav
		store.set('navOpen', yes)
		imba.commit!
		# into the panel, on its first control
		globalThis.setTimeout(&, 0) do
			const first = $nav..querySelector('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])')
			first..focus!

	# Shuts the panel. Focus goes back to the menu button that opened it, unless the panel was
	# left by following a link: then it goes to the page that link opens (`focusPage`).
	def closeNav toPage = no
		return unless store.navOpen
		store.set('navOpen', no)
		imba.commit!
		if toPage
			focusPage!
		else
			$menu..querySelector('button')..focus!

	# After a link in the panel, focus moves to the new page's first heading — where a reader who
	# followed it wants to be — rather than back to the menu button they left the page by. The
	# page may arrive a little later (a router that loads it lazily), so the heading is looked for
	# frame by frame for up to a second; one that was there before the link isn't the new page's.
	# With no heading at all, the page area itself takes focus.
	def focusPage
		# found rather than referenced: a `$name` on a tag whose name is chosen at render time
		# (main, or a div when contained) is not kept
		const area = self.querySelector('.spectrum-AppFrame-main')
		return unless area
		const before = area.querySelector('h1, h2')
		let frames = 0
		const look = do
			const heading = area.querySelector('h1, h2')
			if heading and heading != before
				heading.setAttribute('tabindex', '-1') unless heading.hasAttribute('tabindex')
				heading.focus!
			elif frames++ < 60
				globalThis.requestAnimationFrame(look)
			else
				area.setAttribute('tabindex', '-1') unless area.hasAttribute('tabindex')
				area.focus!
		globalThis.requestAnimationFrame(look)

	def handleKeydown e
		closeNav! if e.key == 'Escape' and drawerOpen

	# A link followed in the panel closes it: the page it opens is what the reader came for.
	# Heard on the way down (capture): a router that takes the click over stops it there.
	def handleNavClick e
		closeNav(yes) if drawerOpen and e.target.closest('a[href]')

	<self.spectrum-AppFrame
		.spectrum-AppFrame--sticky=store.stickyHeader
		.spectrum-AppFrame--contained=store.contained
		.is-narrow=narrow
		.is-navOpen=drawerOpen
		@keydown=handleKeydown
	>
		<header$header.spectrum-AppFrame-header>
			if narrow
				<ActionButton$menu.spectrum-AppFrame-menu
					icon='MenuHamburger'
					label=store.menuLabel
					hideLabel=yes
					quiet=yes
					controls=#navId
					selected=drawerOpen
					@click=(drawerOpen ? closeNav! : openNav!)
				>
			<div$headerContent.spectrum-AppFrame-headerContent>
				<slot name='header'>
		<div.spectrum-AppFrame-body>
			<nav$nav.spectrum-AppFrame-nav id=#navId ariaLabel=(store.navLabel or null) @click.capture=handleNavClick>
				<slot name='nav'>
			# A contained frame is an app shown inside a page, which has its own `main` already: a
			# second one would be two mains (axe), so there the page part is a plain box.
			<{store.contained ? 'div' : 'main'}.spectrum-AppFrame-main>
				<slot>
			# contained, the aside is a plain box too: a complementary landmark must be top level
			# (axe: landmark-complementary-is-top-level), and this one sits in the page's main
			<{store.contained ? 'div' : 'aside'}.spectrum-AppFrame-aside>
				<slot name='aside'>
		# Over the header and the page alike while the panel is open (it is a child of the frame,
		# not of the body under the header), and under the panel itself.
		<Underlay.spectrum-AppFrame-underlay open=drawerOpen contained=store.contained @press=closeNav!>
		<footer$footer.spectrum-AppFrame-footer>
			<slot name='footer'>

connectStore(AppFrame, AppFrameStore)
