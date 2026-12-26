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
		for part in [$headerContent, $nav, $aside, $footer] when part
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

	def closeNav
		return unless store.navOpen
		store.set('navOpen', no)
		imba.commit!
		$menu..querySelector('button')..focus!

	def handleKeydown e
		closeNav! if e.key == 'Escape' and drawerOpen

	# A link followed in the panel closes it: the page it opens is what the reader came for.
	# Heard on the way down (capture): a router that takes the click over stops it there.
	def handleNavClick e
		closeNav! if drawerOpen and e.target.closest('a[href]')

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
			<Underlay.spectrum-AppFrame-underlay open=drawerOpen contained=store.contained @press=closeNav!>
			# A contained frame is an app shown inside a page, which has its own `main` already: a
			# second one would be two mains (axe), so there the page part is a plain box.
			<{store.contained ? 'div' : 'main'}.spectrum-AppFrame-main>
				<slot>
			<aside$aside.spectrum-AppFrame-aside>
				<slot name='aside'>
		<footer$footer.spectrum-AppFrame-footer>
			<slot name='footer'>

connectStore(AppFrame, AppFrameStore)
