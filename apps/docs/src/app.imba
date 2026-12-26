import { docIds, docIdForPath } from './docs/registry'
import { DocPage } from './docs/doc-page'
import { loadComponent, loadedComponent } from './docs/component-loader'
import { ThemeSwitcher } from './docs/theme-switcher'
import { CodeBlock } from './docs/code-block'
import { t } from './i18n/index'
import lion from './assets/lion.png'
import { Button } from 'simba/button'
import { Search } from 'simba/search'

# Pages that aren't a component, in sidebar order. Each page's code loads when it opens.
const GUIDES = [
	{ path: '/why', key: 'guides.why', load: do import('./docs/pages/why').then(do $1.WhyPage) }
	{ path: '/get-started', key: 'guides.getStarted', load: do import('./docs/pages/get-started').then(do $1.GetStartedPage) }
	{ path: '/preview', key: 'guides.preview', load: do import('./docs/pages/preview').then(do $1.PreviewPage) }
	{ path: '/showcase', key: 'guides.showcase', load: do import('./docs/pages/showcase').then(do $1.ShowcasePage) }
	{ path: '/variables', key: 'guides.variables', load: do import('./docs/pages/variables').then(do $1.VariablesPage) }
	{ path: '/colors', key: 'guides.colors', load: do import('./docs/pages/color-studio').then(do $1.ColorStudioPage) }
	{ path: '/theme', key: 'guides.theme', load: do import('./docs/pages/theme').then(do $1.ThemePage) }
	{ path: '/form-submit', key: 'guides.formSubmit', load: do import('./docs/pages/form-submit').then(do $1.FormSubmitPage) }
	{ path: '/data', key: 'guides.data', load: do import('./docs/pages/data').then(do $1.DataPage) }
]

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
		<div.docs-Cards>
			for g in GUIDES
				<a.docs-Card route-to=g.path>
					# h2: the guides come before the "Components" heading
					<h2> t(g.key)
		<h2.docs-H2> t("app.components")
		<div.docs-Cards>
			for id in docIds
				<a.docs-Card route-to="/components/{id}">
					<h3> t("components.{id}.name")
					<p> t("components.{id}.description")

tag NotFound
	<self>
		<h1.docs-H1> t("app.notFound.title")
		<p.docs-DocPage-description> t("app.notFound.body", path: imba.router.pathname)
		<a route-to='/'> t("app.notFound.back")

# Letters as the sidebar filter compares them: any case, and an accent matches the letter
# without one, so "uber" finds "Über".
def plainText text
	String(text or '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase!

tag NavLink
	prop path
	prop title
	# what the sidebar filter has typed: the part of the title it matched is marked
	prop match = ''

	# The title in three parts around the first place `match` appears. Compared letter for letter
	# through plainText, which keeps the length of a string it is given in its composed form, so
	# the positions line up with the title as written.
	get parts
		const at = match ? plainText(title).indexOf(plainText(match)) : -1
		return null if at < 0
		[title.slice(0, at), title.slice(at, at + match.length), title.slice(at + match.length)]

	<self[d:contents]>
		<a.docs-Site-navLink
			route-to=path
			.is-selected=(imba.router.pathname == path)
			ariaCurrent=(imba.router.pathname == path ? 'page' : null)
		>
			if parts
				parts[0]
				<mark.docs-Site-navMatch> parts[1]
				parts[2]
			else
				title

# The browser tab's title for a path: the page's own name first.
def pageTitle path
	const guide = GUIDES.find(do $1.path == path)
	const id = docIdForPath(path)
	const title = id ? t("components.{id}.name") : (guide ? t(guide.key) : null)
	title ? t("app.pageTitle", name: title) : 'simba'

export tag app-root
	#loading = {}
	#failed = {}
	# what the sidebar's filter holds; the component list shows the ones it matches
	navQuery = ''

	# The components whose name, in the page's language, or whose id holds what was typed.
	get navMatches
		const query = plainText(navQuery.trim!)
		return docIds unless query
		docIds.filter(do(id) plainText(t("components.{id}.name")).includes(query) or id.includes(query))

	# Typing narrows the list; the field's own input event, which bubbles up after it with no
	# detail, is passed over.
	def filterNav e
		return unless e.detail and typeof e.detail.value == 'string'
		navQuery = e.detail.value

	# Enter opens the first component left in the list.
	def openFirstMatch e
		return unless e.detail
		const first = navMatches[0]
		imba.router.go("/components/{first}") if first and navQuery.trim!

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
		imba.router.on('change') do imba.commit!
		watchHeader!

	# The sidebar is stuck below the header and scrolls on its own, which needs the header's
	# height as a number. It is not a constant — the header wraps on a narrow window, and a
	# longer brand name or a taller control in another language changes it — so it is measured
	# and written to the root as `--docs-site-header-height`, with a sensible default in the CSS
	# for the first paint and for a browser without ResizeObserver.
	def watchHeader
		return unless $header
		const write = do
			const root = globalThis.document.documentElement
			root.style.setProperty('--docs-site-header-height', "{Math.round($header.offsetHeight)}px")
		write()
		return unless globalThis.ResizeObserver
		#headerWatch = new globalThis.ResizeObserver(write)
		#headerWatch.observe($header)

	def unmount
		#headerWatch.disconnect() if #headerWatch

	def rendered
		# screen readers announce the new title after a route change
		globalThis.document.title = pageTitle(imba.router.pathname)

	<self.docs-Site>
		<header$header.docs-Site-header>
			<a.docs-Site-brand route-to='/'>
				<img.docs-Site-brandLogo src=lion alt="">
				t("app.brandName")
			<ThemeSwitcher>
		<nav.docs-Site-nav aria-label=t('app.siteNav')>
			<p.docs-Site-navHeading> t("app.guides")
			for g in GUIDES
				<NavLink path=g.path title=t(g.key)>
			<p.docs-Site-navHeading> t("app.components")
			# simba's own Search: typing narrows the list below to what matches, Enter opens the
			# first of them, and the cross (or Escape) brings the whole list back.
			<Search.docs-Site-navSearch
				size='S'
				label=t('app.filterComponents')
				value=navQuery
				@input=filterNav
				@search=openFirstMatch
				@clear=(navQuery = '')
			>
			for id in navMatches
				<NavLink path="/components/{id}" title=t("components.{id}.name") match=navQuery.trim!>
			if navMatches.length == 0
				<p.docs-Site-navEmpty role='status'> t("app.noComponentsMatch", query: navQuery.trim!)
		<main.docs-Site-main>
			const path = imba.router.pathname
			const id = docIdForPath(path)
			const guide = GUIDES.find(do $1.path == path)
			if id
				const loaded = loadedComponent(id)
				if loaded
					<DocPage key=id spec=loaded.spec preview=loaded.preview>
				else
					load(id, do loadComponent(id))
			elif guide
				const Page = guidePages[path]
				if Page
					<{Page} key=path>
				else
					load(path, do guide.load!.then(do(page) guidePages[path] = page))
			elif path == '/' or path == ''
				<HomePage>
			else
				<NotFound>
