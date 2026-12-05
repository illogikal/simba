import { docs, docForPath } from './docs/registry'
import { DocPage } from './docs/doc-page'
import { ThemeSwitcher } from './docs/theme-switcher'

tag HomePage
	<self>
		<h1.isn-H1> "imba-spectrum-next"
		<p.isn-DocPage-description>
			"Imba components styled by Adobe Spectrum CSS. Each component has its own stylesheet "
			"that imports the Spectrum package it is built on, and a doc spec that drives its page here: "
			"a live preview, options, a two-way code editor, the API and Spectrum's --mod-* overrides."
		<h3.isn-H3> "Use a component"
		<pre.isn-Pre> <code>
			"import 'imba-spectrum-next/theme.css'\nimport \{ Button, theme \} from 'imba-spectrum-next'\n\ntheme.apply!\n\n<Button variant='accent' @click=save> \"Save\""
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

export tag app-root
	def mount
		imba.router.on('change') do imba.commit!

	<self.isn-Site>
		<header.isn-Site-header>
			<a.isn-Site-brand route-to='/'>
				"imba-spectrum"
				<small> "next"
			<ThemeSwitcher>
		<nav.isn-Site-nav aria-label='Components'>
			<p.isn-Site-navHeading> "Components"
			for doc in docs
				<a.isn-Site-navLink
					route-to="/components/{doc.id}"
					.is-selected=(imba.router.pathname == "/components/{doc.id}")
					aria-current=(imba.router.pathname == "/components/{doc.id}" ? 'page' : null)
				> doc.name
		<main.isn-Site-main>
			const path = imba.router.pathname
			const spec = docForPath(path)
			if spec
				<DocPage key=spec.id spec=spec>
			elif path == '/' or path == ''
				<HomePage>
			else
				<NotFound>
