import { docIds } from './docs/registry'
import { GUIDES } from './docs/guides'
import { app } from './app.store'
import { reactive } from 'simba/store-tag'
import { DocPage } from './docs/doc-page'
import { loadComponent, loadedComponent } from './docs/component-loader'
import { ThemeSwitcher } from './docs/theme-switcher'
import { CodeBlock } from './docs/code-block'
import { t } from './i18n/index'
import lion from './assets/lion.png'
import { Button } from 'simba/button'
import { Card } from 'simba/card'
import { Search } from 'simba/search'
import { SideNav, SideNavItem } from 'simba/side-nav'
import { Link } from 'simba/link'
import { AppFrame } from 'simba/app-frame'
import { Container } from 'simba/container'
import { Spacer } from 'simba/spacer'

# Each guide page's code, by path; it loads when the page opens. The list of guides — where they
# are and what they are called — is in `docs/guides`, which `app.store` reads too; only the
# loading lives here, because a dynamic `import()` is a closure and a store holds values.
const LOADERS = {
	'/why': do import('./docs/pages/why').then(do $1.WhyPage)
	'/get-started': do import('./docs/pages/get-started').then(do $1.GetStartedPage)
	'/preview': do import('./docs/pages/preview').then(do $1.PreviewPage)
	'/showcase': do import('./docs/pages/showcase').then(do $1.ShowcasePage)
	'/layouts': do import('./docs/pages/layouts').then(do $1.LayoutsPage)
	'/variables': do import('./docs/pages/variables').then(do $1.VariablesPage)
	'/colors': do import('./docs/pages/color-studio').then(do $1.ColorStudioPage)
	'/theme': do import('./docs/pages/theme').then(do $1.ThemePage)
	'/form-submit': do import('./docs/pages/form-submit').then(do $1.FormSubmitPage)
	'/data': do import('./docs/pages/data').then(do $1.DataPage)
}

# loaded guide page tags, by path
const guidePages = {}

tag HomePage
	<self>
		<h1.docs-H1> "simba"
		<p.docs-DocPage-description>
			t("app.home.description")
		<div.docs-Why-ctas>
			<Button variant='accent' size='L' href='/why'> t("app.home.why")
			<Button variant='secondary' treatment='outline' size='L' href='/get-started'> t("guides.getStarted")
		<CodeBlock title=t('app.home.useComponent') language='imba' code="import \{ theme \} from 'simba/theme'\nimport \{ Button \} from 'simba/button'\n\ntheme.apply!\n\n<Button variant='accent' @click=save> \"Save\"">
		# the guides' titles are h2s: they come before the "Components" heading
		<div.docs-Cards>
			for g in GUIDES
				<Card.docs-Card title=t(g.key) href=g.path headingLevel=2>
		<h2.docs-H2> t("app.components")
		<div.docs-Cards>
			for id in docIds
				<Card.docs-Card title=t("components.{id}.name") description=t("components.{id}.description") href="/components/{id}" headingLevel=3>

tag NotFound
	<self>
		<h1.docs-H1> t("app.notFound.title")
		<p.docs-DocPage-description> t("app.notFound.body", path: app.route.path)
		<Link href='/'> t("app.notFound.back")

# Letters as the sidebar filter compares them: any case, and an accent matches the letter
# without one, so "uber" finds "Über".
def plainText text
	String(text or '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase!

# The browser tab's title for the page now open: the page's own name first. It reads the store's
# views rather than working the path out again, but stays here rather than becoming a view
# itself: it needs `t`, and the translations are not observable (see `app.store`).
def pageTitle
	const id = app.route.docId
	const guide = app.route.guide
	const title = id ? t("components.{id}.name") : (guide ? t(guide.key) : null)
	title ? t("app.pageTitle", name: title) : 'simba'

export tag app-root
	#loading = {}
	#failed = {}

	# The components whose name, in the page's language, or whose id holds what was typed. A
	# getter here, not a view on the store, for the i18n reason above.
	get navMatches
		const query = plainText(app.nav.highlight)
		return docIds unless query
		docIds.filter(do(id) plainText(t("components.{id}.name")).includes(query) or id.includes(query))

	# Typing narrows the list; the field's own input event, which bubbles up after it with no
	# detail, is passed over.
	def filterNav e
		return unless e.detail and typeof e.detail.value == 'string'
		app.nav.typed(e.detail.value)

	# Enter opens the first component left in the list.
	def openFirstMatch e
		return unless e.detail
		const first = navMatches[0]
		imba.router.go("/components/{first}") if first and app.nav.highlight

	# Starts loading a page's code once and renders nothing meanwhile (chunks are small and
	# local, so this is a blink). If the chunk can't be fetched — a flaky connection, or a
	# deploy that replaced it — the page says so and offers to try again.
	def load key, start
		unless #loading[key]
			#loading[key] = start!.then((do imba.commit!), do(error)
				#failed[key] = error
				imba.commit!
			)
		if #failed[key]
			<div.docs-PageError role='alert'>
				<p> t("app.pageFailed")
				<Button variant='secondary' treatment='outline' @click=retry(key)> t("app.retry")

	# a fresh attempt at a chunk that failed
	def retry key
		delete #failed[key]
		delete #loading[key]
		imba.commit!

	def mount
		# The router remains the navigator; the store follows it. The re-render comes from the
		# store being read in the render, so there is no `imba.commit!` here any more.
		imba.router.on('change') do app.route.went(imba.router.pathname)

	def rendered
		# screen readers announce the new title after a route change
		globalThis.document.title = pageTitle()

	# The site's shell is simba's AppFrame: the header across the top, the navigation beside the
	# page (a panel behind a menu button when the window is narrow), and the page. It measures
	# its own header for the sticky navigation, and gives each part its landmark.
	<self>
		<AppFrame.docs-Site navLabel=t('app.siteNav') menuLabel=t('app.menu') navWidth='220' narrowAt='760'>
			<a.docs-Site-brand slot='header' route-to='/'>
				<img.docs-Site-brandLogo src=lion alt="">
				t("app.brandName")
			<Spacer slot='header'>
			<ThemeSwitcher slot='header'>
			# In the navigation, two of simba's SideNavs, guides and components, each a navigation of
			# its own named like the heading over it; the filter sits between them, over the list it
			# narrows. The rows are plain links, which the router takes over, and the row whose href
			# is the page's path is the current one.
			<div.docs-Site-nav slot='nav'>
				<h2.docs-Site-navHeading> t("app.guides")
				<SideNav.docs-Site-sideNav label=t("app.guides") value=app.route.path>
					for g in GUIDES
						<SideNavItem label=t(g.key) href=g.path>
				<h2.docs-Site-navHeading> t("app.components")
				# simba's own Search: typing narrows the list below to what matches, Enter opens the
				# first of them, and the cross (or Escape) brings the whole list back.
				<Search.docs-Site-navSearch
					size='S'
					label=t('app.filterComponents')
					value=app.nav.query
					@input=filterNav
					@search=openFirstMatch
					@clear=app.nav.clear!
				>
				<SideNav.docs-Site-sideNav label=t("app.components") value=app.route.path>
					for id in navMatches
						<SideNavItem label=t("components.{id}.name") href="/components/{id}" highlight=app.nav.highlight>
				if navMatches.length == 0
					<p.docs-Site-navEmpty role='status'> t("app.noComponentsMatch", query: app.nav.highlight)
			# the page, kept to a readable width
			<Container.docs-Site-main size='L' centered=no padding='clamp(16px, 4vw, 40px)'>
				const path = app.route.path
				const id = app.route.docId
				if id
					const loaded = loadedComponent(id)
					if loaded
						<DocPage key=id spec=loaded.spec preview=loaded.preview>
					else
						load(id, do loadComponent(id))
				elif app.route.guide
					const Page = guidePages[path]
					if Page
						<{Page} key=path>
					else
						load(path, do LOADERS[path]!.then(do(page) guidePages[path] = page))
				elif app.route.isHome
					<HomePage>
				else
					<NotFound>

# Renders under a Reaction, so reading `app.route.path` and `app.nav.query` above is all the
# wiring there is: the store changes, the site redraws. It replaces the `imba.commit!` that the
# router's 'change' used to call, and the redraw Imba gave a tag field when `navQuery` was one.
#
# `AppRootComponent` is what Imba names the class for `tag app-root` — a dashed tag name is not
# an identifier, so the generated name is the only way to reach the class from here. Renaming the
# tag would give a plain name but also change the custom element, and `main.imba` mounts
# `<app-root>`.
reactive(AppRootComponent)
