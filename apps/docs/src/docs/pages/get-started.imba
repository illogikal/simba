import { CodeBlock } from '../code-block'
import { Rich } from '../rich'
import { Link } from 'simba/link'
import { Tabs, Tab } from 'simba/tabs'
import { t } from '../../i18n/index'

# The package is on GitHub Packages as @illogikal/simba; it is installed under
# its plain name (an npm alias), so imports stay 'simba/…'.
const PACKAGE = 'simba@npm:@illogikal/simba'
const NPMRC = '@illogikal:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=$\{GITHUB_TOKEN\}'
const MANAGERS = [
	{ id: 'bun', label: 'bun', install: "bun add {PACKAGE}", configFile: 'bunfig.toml', config: '[install.scopes]\n"@illogikal" = \{ url = "https://npm.pkg.github.com/", token = "$GITHUB_TOKEN" \}' }
	{ id: 'npm', label: 'npm', install: "npm install {PACKAGE}", configFile: '.npmrc', config: NPMRC }
	{ id: 'pnpm', label: 'pnpm', install: "pnpm add {PACKAGE}", configFile: '.npmrc', config: NPMRC }
	{ id: 'yarn', label: 'yarn', install: "yarn add {PACKAGE}", configFile: '.yarnrc.yml', config: 'npmScopes:\n  illogikal:\n    npmRegistryServer: "https://npm.pkg.github.com"\n    npmAuthToken: "$\{GITHUB_TOKEN\}"' }
]

# titles: t("getStarted.sections.<id>")
const SECTIONS = [
	{ id: 'install' }
	{ id: 'compile' }
	{ id: 'theme' }
	{ id: 'icons' }
	{ id: 'button' }
	{ id: 'store' }
	{ id: 'restyle' }
]

# How to use simba in an Imba app, from install to the first button.
export tag GetStartedPage
	manager = 'bun'

	get current
		MANAGERS.find(do $1.id == manager) or MANAGERS[0]

	<self.docs-Guide>
		<h1.docs-H1> t("guides.getStarted")
		<p.docs-DocPage-description>
			t("getStarted.description")

		<nav.docs-Guide-toc aria-label=t('getStarted.toc')>
			for s in SECTIONS
				<Link href="#{s.id}" quiet> t("getStarted.sections.{s.id}")

		<section id='install'>
			<h2.docs-H2> t("getStarted.sections.install")
			<p> <Rich text=t("getStarted.install.registry")>
			# simba Tabs; the code under them is what each one shows, so they have no panel of their own
			<Tabs.docs-GetStarted-managers
				label=t('getStarted.install.manager')
				selected=manager
				compact=yes
				@change=(manager = e.detail.key if e.detail and e.detail.key)
			>
				for m in MANAGERS
					<Tab value=m.id> m.label
			<CodeBlock title=current.configFile code=current.config>
			<p> <Rich text=t("getStarted.install.alias")>
			<CodeBlock title=t('getStarted.terminal') language='shell' code=current.install>

		<section id='compile'>
			<h2.docs-H2> t("getStarted.sections.compile")
			<p> <Rich text=t("getStarted.compile.browser")>
			<CodeBlock title='tools/build-client.ts' code="""
import \{ imbaPlugin, collectedCss \} from 'simba/bun-plugin'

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

			<p> <Rich text=t("getStarted.compile.preload")>
			<CodeBlock title='preload.ts' code="import \{ plugin \} from 'bun'\nimport \{ imbaPlugin \} from 'simba/bun-plugin'\n\nplugin(imbaPlugin('node'))">

		<section id='theme'>
			<h2.docs-H2> t("getStarted.sections.theme")
			<p> <Rich text=t("getStarted.theme.apply")>
			<CodeBlock title='src/main.imba' code="""
import \{ theme \} from 'simba/theme'

theme.apply!
theme.set('color', 'system')   # 'light' | 'dark' | 'system'
theme.set('scale', 'medium')   # 'medium' | 'large'
theme.set('dir', 'ltr')        # 'ltr' | 'rtl'

imba.mount <app>
"""
			>
			<p> <Rich text=t("getStarted.theme.manual")>
			<CodeBlock title='public/index.html' code='<html lang="en" dir="ltr" class="spectrum spectrum--light spectrum--medium">'>
			<p> <Rich text=t("getStarted.theme.strings")>
			<CodeBlock title='src/main.imba' code="""
import \{ setStrings, stringsIn \} from 'simba'

setStrings(stringsIn('de')) # simba's own German
setStrings(loading: 'Wird geladen …', pending: 'läuft') # or your own words
"""
			>

		<section id='icons'>
			<h2.docs-H2> t("getStarted.sections.icons")
			<p> <Rich text=t("getStarted.icons.serve")>
			<CodeBlock title='server.ts' code="""
// the package ships Spectrum's workflow icons under its own icons/ folder
const iconDir = 'node_modules/simba/icons'

// inside your fetch handler
const icon = /^\\/icons\\/([A-Za-z0-9]+)\\.svg$/.exec(pathname)
if (icon) return new Response(Bun.file(`$\{iconDir\}/$\{icon[1]\}.svg`), \{
	headers: \{ 'content-type': 'image/svg+xml' \},
\})
"""
			>
			<p> <Rich text=t("getStarted.icons.packs")>
			<CodeBlock title='src/main.imba' code="""
import \{ registerIconPack, urlIconPack, inlineIconPack, setDefaultIconPack \} from 'simba'

# your own library, hosted: one small request per icon, cached on its own
registerIconPack(urlIconPack(name: 'acme', baseUrl: 'https://icons.acme.com', sizes: [18, 24]))

# or a handful compiled into the app, with nothing to fetch at all
registerIconPack(inlineIconPack(name: 'brand', icons: \{ Logo: '<svg viewBox="0 0 24 24">…</svg>' \}))

# <Icon name='acme:Rocket'> draws from the pack its prefix names;
# an unprefixed name goes to the default pack, which you can change:
setDefaultIconPack('acme')
"""
			>
			<p> <Rich text=t("getStarted.icons.sprite")>

		<section id='button'>
			<h2.docs-H2> t("getStarted.sections.button")
			<p> t("getStarted.button.attributes")
			<CodeBlock title='src/app.imba' code="""
import \{ Button \} from 'simba/button'

tag app
	<self>
		<Button @click=save> "Save"
		<Button variant='secondary' treatment='outline'> "Cancel"
		<Button variant='danger' icon='Delete'> "Delete"
"""
			>
			<p> <Rich text=t("getStarted.button.next")>

		<section id='store'>
			<h2.docs-H2> t("getStarted.sections.store")
			<p> t("getStarted.store.intro")
			<CodeBlock title='src/app.imba' code="""
import \{ Button, createButtonStore \} from 'simba/button'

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
			<h2.docs-H2> t("getStarted.sections.restyle")
			<p> <Rich text=t("getStarted.restyle.mods")>
			<CodeBlock title='src/app.imba' code="""
# one button
<Button [--mod-button-border-radius:4px]> "Square-ish"

# every button and font in the app
global css .spectrum
	--mod-button-font-weight: 600
	--spectrum-sans-font-family-stack: 'Inter', sans-serif
"""
			>
