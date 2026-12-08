import { docs, docForPath } from './docs/registry'
import { DocPage } from './docs/doc-page'
import { ThemeSwitcher } from './docs/theme-switcher'
import { CodeBlock } from './docs/code-block'
import { t } from './i18n/index'
import lion from './assets/lion.png'
import { GetStartedPage } from './docs/pages/get-started'
import { PreviewPage } from './docs/pages/preview'
import { VariablesPage } from './docs/pages/variables'
import { ColorStudioPage } from './docs/pages/color-studio'
import { FormSubmitPage } from './docs/pages/form-submit'
import { WhyPage } from './docs/pages/why'
import { Button } from 'simba/button'

# Pages that aren't a component, in sidebar order.
const GUIDES = [
	{ path: '/why', key: 'guides.why' }
	{ path: '/get-started', key: 'guides.getStarted' }
	{ path: '/preview', key: 'guides.preview' }
	{ path: '/variables', key: 'guides.variables' }
	{ path: '/colors', key: 'guides.colors' }
	{ path: '/form-submit', key: 'guides.formSubmit' }
]

tag HomePage
	<self>
		<h1.isn-H1> "simba"
		<p.isn-DocPage-description>
			t("app.home.description")
		<div.isn-Why-ctas>
			<Button variant='accent' size='L' href='/why'> t("app.home.why")
			<Button variant='secondary' treatment='outline' size='L' href='/get-started'> t("guides.getStarted")
		<CodeBlock title=t('app.home.useComponent') language='imba' code="import \{ theme \} from 'simba/theme'\nimport \{ Button \} from 'simba/button'\n\ntheme.apply!\n\n<Button variant='accent' @click=save> \"Save\"">
		<div.isn-Cards>
			for g in GUIDES
				<a.isn-Card route-to=g.path>
					# h2: the guides come before the "Components" heading
					<h2> t(g.key)
		<h2.isn-H2> t("app.components")
		<div.isn-Cards>
			for doc in docs
				<a.isn-Card route-to="/components/{doc.id}">
					<h3> doc.name
					<p> doc.description

tag NotFound
	<self>
		<h1.isn-H1> t("app.notFound.title")
		<p.isn-DocPage-description> t("app.notFound.body", path: imba.router.pathname)
		<a route-to='/'> t("app.notFound.back")

tag NavLink
	prop path
	prop title
	<self[d:contents]>
		<a.isn-Site-navLink
			route-to=path
			.is-selected=(imba.router.pathname == path)
			ariaCurrent=(imba.router.pathname == path ? 'page' : null)
		> title

# The browser tab's title for a path: the page's own name first.
def pageTitle path
	const guide = GUIDES.find(do $1.path == path)
	const title = docForPath(path)..name or (guide ? t(guide.key) : null)
	title ? t("app.pageTitle", name: title) : 'simba'

export tag app-root
	def mount
		imba.router.on('change') do imba.commit!

	def rendered
		# screen readers announce the new title after a route change
		globalThis.document.title = pageTitle(imba.router.pathname)

	<self.isn-Site>
		<header.isn-Site-header>
			<a.isn-Site-brand route-to='/'>
				<img.isn-Site-brandLogo src=lion alt="">
				t("app.brandName")
			<ThemeSwitcher>
		<nav.isn-Site-nav aria-label=t('app.siteNav')>
			<p.isn-Site-navHeading> t("app.guides")
			for g in GUIDES
				<NavLink path=g.path title=t(g.key)>
			<p.isn-Site-navHeading> t("app.components")
			for doc in docs
				<NavLink path="/components/{doc.id}" title=doc.name>
		<main.isn-Site-main>
			const path = imba.router.pathname
			const spec = docForPath(path)
			if spec
				<DocPage key=spec.id spec=spec>
			elif path == '/get-started'
				<GetStartedPage>
			elif path == '/preview'
				<PreviewPage>
			elif path == '/variables'
				<VariablesPage>
			elif path == '/colors'
				<ColorStudioPage>
			elif path == '/form-submit'
				<FormSubmitPage>
			elif path == '/why'
				<WhyPage>
			elif path == '/' or path == ''
				<HomePage>
			else
				<NotFound>
