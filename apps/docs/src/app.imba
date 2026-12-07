import { docs, docForPath } from './docs/registry'
import { DocPage } from './docs/doc-page'
import { ThemeSwitcher } from './docs/theme-switcher'
import { CodeBlock } from './docs/code-block'
import { GetStartedPage } from './docs/pages/get-started'
import { PreviewPage } from './docs/pages/preview'
import { VariablesPage } from './docs/pages/variables'
import { ColorStudioPage } from './docs/pages/color-studio'

# Pages that aren't a component, in sidebar order.
const GUIDES = [
	{ path: '/get-started', title: 'Get started' }
	{ path: '/preview', title: 'Preview components' }
	{ path: '/variables', title: 'CSS variables' }
	{ path: '/colors', title: 'Color studio' }
]

tag HomePage
	<self>
		<h1.isn-H1> "imba-spectrum-next"
		<p.isn-DocPage-description>
			"Imba components styled by Adobe Spectrum. Each component is three Imba files: the tag, "
			"Spectrum's CSS copied into Imba (.styles.imba) and a mobx-state-tree store with all of its data (.store.imba). "
			"Its page here has a live preview, options, a two-way code editor, the API and Spectrum's --mod-* overrides."
		<CodeBlock title='Use a component' language='imba' code="import \{ theme \} from 'imba-spectrum-next/theme'\nimport \{ Button \} from 'imba-spectrum-next/button'\n\ntheme.apply!\n\n<Button variant='accent' @click=save> \"Save\"">
		<div.isn-Cards>
			for g in GUIDES
				<a.isn-Card route-to=g.path>
					# h2: the guides come before the "Components" heading
					<h2> g.title
		<h2.isn-H2> "Components"
		<div.isn-Cards>
			for doc in docs
				<a.isn-Card route-to="/components/{doc.id}">
					<h3> doc.name
					<p> doc.description

tag NotFound
	<self>
		<h1.isn-H1> "Not found"
		<p.isn-DocPage-description> "There is no page at {imba.router.pathname}."
		<a route-to='/'> "Back to the overview"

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
	const name = docForPath(path)..name or GUIDES.find(do $1.path == path)..title
	name ? "{name} · imba-spectrum-next" : 'imba-spectrum-next'

export tag app-root
	def mount
		imba.router.on('change') do imba.commit!

	def rendered
		# screen readers announce the new title after a route change
		globalThis.document.title = pageTitle(imba.router.pathname)

	<self.isn-Site>
		<header.isn-Site-header>
			<a.isn-Site-brand route-to='/'>
				"imba-spectrum"
				<small> "next"
			<ThemeSwitcher>
		<nav.isn-Site-nav aria-label='Site'>
			<p.isn-Site-navHeading> "Guides"
			for g in GUIDES
				<NavLink path=g.path title=g.title>
			<p.isn-Site-navHeading> "Components"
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
			elif path == '/' or path == ''
				<HomePage>
			else
				<NotFound>
