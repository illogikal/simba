import { CodeBlock } from '../code-block'

# The package is on GitHub Packages as @illogikal/imba-spectrum-next; it is installed under
# its plain name (an npm alias), so imports stay 'imba-spectrum-next/…'.
const PACKAGE = 'imba-spectrum-next@npm:@illogikal/imba-spectrum-next'
const NPMRC = '@illogikal:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=$\{GITHUB_TOKEN\}'
const MANAGERS = [
	{ id: 'bun', label: 'bun', install: "bun add {PACKAGE}", config_file: 'bunfig.toml', config: '[install.scopes]\n"@illogikal" = \{ url = "https://npm.pkg.github.com/", token = "$GITHUB_TOKEN" \}' }
	{ id: 'npm', label: 'npm', install: "npm install {PACKAGE}", config_file: '.npmrc', config: NPMRC }
	{ id: 'pnpm', label: 'pnpm', install: "pnpm add {PACKAGE}", config_file: '.npmrc', config: NPMRC }
	{ id: 'yarn', label: 'yarn', install: "yarn add {PACKAGE}", config_file: '.yarnrc.yml', config: 'npmScopes:\n  illogikal:\n    npmRegistryServer: "https://npm.pkg.github.com"\n    npmAuthToken: "$\{GITHUB_TOKEN\}"' }
]

const SECTIONS = [
	{ id: 'install', title: '1. Install' }
	{ id: 'compile', title: '2. Compile Imba from node_modules' }
	{ id: 'theme', title: '3. Apply the theme' }
	{ id: 'icons', title: '4. Serve the icons' }
	{ id: 'button', title: '5. Add a button' }
	{ id: 'store', title: '6. Drive it from a store' }
	{ id: 'restyle', title: '7. Restyle' }
]

# How to use imba-spectrum-next in an Imba app, from install to the first button.
export tag GetStartedPage
	manager = 'bun'

	get current
		MANAGERS.find(do $1.id == manager) or MANAGERS[0]

	<self.isn-Guide>
		<h1.isn-H1> "Get started"
		<p.isn-DocPage-description>
			"Imba components styled by Adobe Spectrum. Each component is three Imba files: the tag, "
			"Spectrum's CSS copied into Imba (.styles.imba) and a mobx-state-tree store with all of its data (.store.imba). "
			"These steps take about 10 minutes in an existing Imba + Bun project."

		<nav.isn-Guide-toc aria-label='On this page'>
			for s in SECTIONS
				<a href="#{s.id}"> s.title

		<section id='install'>
			<h2.isn-H2> "1. Install"
			<p>
				"The package is on GitHub Packages as "
				<code> "@illogikal/imba-spectrum-next"
				". Point the "
				<code> "@illogikal"
				" scope at GitHub's registry, with a GitHub token that can read packages ("
				<code> "read:packages"
				") in "
				<code> "GITHUB_TOKEN"
				":"
			<div.isn-Tabs.isn-Tabs--compact role='tablist' aria-label='Package manager'>
				for m in MANAGERS
					<button.isn-Tab
						type='button'
						role='tab'
						aria-selected=(manager == m.id ? 'true' : 'false')
						.is-selected=(manager == m.id)
						@click=(manager = m.id)
					> m.label
			<CodeBlock title=current.config_file code=current.config>
			<p>
				"Then install it under its plain name, so every import is "
				<code> "imba-spectrum-next/…"
				":"
			<CodeBlock title='Terminal' code=current.install>

		<section id='compile'>
			<h2.isn-H2> "2. Compile Imba from node_modules"
			<p>
				"The package ships Imba source, not compiled JavaScript, so your build compiles the .imba files inside "
				<code> "node_modules/imba-spectrum-next"
				" too. The package brings the Bun plugin that does it ("
				<code> "imba-spectrum-next/bun-plugin"
				"); use it for the browser build:"
			<CodeBlock title='tools/build-client.ts' code="""
import \{ imbaPlugin, collectedCss \} from 'imba-spectrum-next/bun-plugin'

await Bun.build(\{
	entrypoints: ['src/main.imba'],
	outdir: 'public/assets',
	target: 'browser',
	plugins: [imbaPlugin('browser')],
\})

// Imba emits the CSS of `css` blocks separately: write it next to app.js
await Bun.write('public/assets/app.css', [...collectedCss.values()].join('\\n'))
"""
			>

			<p>
				"Code that Bun runs directly (a server, tests) needs the plugin too, from a preload file listed in "
				<code> "bunfig.toml"
				" ("
				<code> "preload = ['./preload.ts']"
				"):"
			<CodeBlock title='preload.ts' code="import \{ plugin \} from 'bun'\nimport \{ imbaPlugin \} from 'imba-spectrum-next/bun-plugin'\n\nplugin(imbaPlugin('node'))">

		<section id='theme'>
			<h2.isn-H2> "3. Apply the theme"
			<p>
				"Importing the package brings the Spectrum tokens. "
				<code> "theme.apply!"
				" puts the color, scale and direction classes on <html> and keeps them in sync with the theme store (saved in localStorage)."
			<CodeBlock title='src/main.imba' code="""
import \{ theme \} from 'imba-spectrum-next/theme'

theme.apply!
theme.set('color', 'system')   # 'light' | 'dark' | 'system'
theme.set('scale', 'medium')   # 'medium' | 'large'
theme.set('dir', 'ltr')        # 'ltr' | 'rtl'

imba.mount <app>
"""
			>
			<p> "Without theme.apply!, put the classes on <html> yourself:"
			<CodeBlock title='public/index.html' code='<html lang="en" dir="ltr" class="spectrum spectrum--light spectrum--medium">'>

		<section id='icons'>
			<h2.isn-H2> "4. Serve the icons"
			<p>
				"Icons are Spectrum workflow icons, loaded by name from "
				<code> "/icons/<Name>.svg"
				". Serve them from the package (the docs server does the same), or point the components elsewhere with "
				<code> "setIconBaseUrl(url)"
				"."
			<CodeBlock title='server.ts' code="""
const iconDir = 'node_modules/@adobe/spectrum-css-workflow-icons/dist/assets/svg'

// inside your fetch handler
const icon = /^\\/icons\\/([A-Za-z0-9]+)\\.svg$/.exec(pathname)
if (icon) return new Response(Bun.file(`$\{iconDir\}/S2_Icon_$\{icon[1]\}_20_N.svg`), \{
	headers: \{ 'content-type': 'image/svg+xml' \},
\})
"""
			>

		<section id='button'>
			<h2.isn-H2> "5. Add a button"
			<p>
				"Attributes work like any Imba tag. Every component page has an editor: change the options there and copy the code."
			<CodeBlock title='src/app.imba' code="""
import \{ Button \} from 'imba-spectrum-next/button'

tag app
	<self>
		<Button @click=save> "Save"
		<Button variant='secondary' treatment='outline'> "Cancel"
		<Button variant='negative' icon='Delete'> "Delete"
"""
			>
			<p>
				<a route-to='/components/button'> "Open the Button page"
				" · "
				<a route-to='/preview'> "Preview every component"

		<section id='store'>
			<h2.isn-H2> "6. Drive it from a store"
			<p>
				"All of a component's data lives in a mobx-state-tree store. Pass your own and change it from anywhere: "
				"the button re-renders. Invalid values are ignored, so the store always holds something Spectrum can draw."
			<CodeBlock title='src/app.imba' code="""
import \{ Button, createButtonStore \} from 'imba-spectrum-next/button'

const save = createButtonStore(label: 'Save')

def submit
	save.setPending(yes)
	await api.save!
	save.update(pending: no, label: 'Saved')

tag app
	<self> <Button store=save @click=submit>
"""
			>

		<section id='restyle'>
			<h2.isn-H2> "7. Restyle"
			<p>
				"Set Spectrum's --mod-* custom properties on a component or any ancestor. Each component page lists them, "
				"with their current values, under Mods. For app-wide changes, override the tokens; the "
				<a route-to='/variables'> "CSS variables"
				" page lists all of them."
			<CodeBlock title='src/app.imba' code="""
# one button
<Button [--mod-button-border-radius:4px]> "Square-ish"

# every button and font in the app
global css .spectrum
	--mod-button-font-weight: 600
	--spectrum-sans-font-family-stack: 'Inter', sans-serif
"""
			>
