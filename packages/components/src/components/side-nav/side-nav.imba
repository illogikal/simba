# All of the SideNav's styles: Spectrum's sidenav CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './side-nav.styles'
import { SideNavStore } from './side-nav.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import '../../lib/press.styles'

export * from './side-nav.store'

# Letters as a row's `highlight` compares them: any case, and an accented letter matches the
# letter without its accent, so "uber" marks "Über". Decomposing and dropping the accents keeps
# one letter for one letter in a string written in its composed form, so a place found in this
# text is the same place in the label as written.
def plainLetters text
	String(text or '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase!

# One row of a SideNav: a link to a page, or a heading over a group of them.
#
#   <SideNavItem label='Overview' href='/overview'>
#   <SideNavItem label='Settings' value='settings' icon='Settings'>
#   <SideNavItem heading='Reports'>
#       <SideNavItem label='Daily' href='/reports/daily'>
#
# A row with children draws them indented under it, which is what a multi-level list is. A row
# is a real link when it is given an `href`, and a button otherwise — which is what a list
# whose pages are swapped in without a page load wants.
export tag SideNavItem
	prop label = ''
	# the page this row goes to. A row with one is a link.
	prop href = ''
	# what the row is called when a page tells the list which row it is on. Falls back to the
	# href, so a list of plain links needs neither.
	prop value = null
	# a workflow icon's name, drawn before the words
	prop icon = ''
	# this row is the page the reader is on
	prop selected = no
	prop disabled = no
	# Words over a group of rows rather than a row of its own. A heading is not a link and
	# cannot be pressed.
	prop heading = ''
	# Text to mark in the label, where it first appears: what a filter over the list matched,
	# so the reader sees why the row is still there. Any case, accents or not.
	prop highlight = ''

	# The label in three parts around the first place `highlight` appears, or null.
	get labelParts
		const text = String(label or '')
		const at = highlight ? plainLetters(text).indexOf(plainLetters(highlight)) : -1
		return null if at < 0
		[text.slice(0, at), text.slice(at, at + highlight.length), text.slice(at + highlight.length)]

	get pickedValue
		value ?? (href or label)

	# A row can be told it is the current page for itself, or the list around it can be given
	# the one value and every row works out its own state from that. The list is found once,
	# on mount: a row cannot see it while it is being rendered for the first time, since it is
	# not in the page yet.
	get isCurrent
		return yes if selected
		const nav = #nav
		!!(nav and nav.store and nav.store.isCurrent(pickedValue))

	def mount
		#nav = self.closest('.spectrum-SideNav-host')
		imba.commit! if #nav

	def handleClick e
		if disabled
			e.preventDefault!
			return
		emit('select', { value: pickedValue, label: label, href: href }, { bubbles: yes })

	def render
		if heading
			# still a row of the list around it, or the list would hold something that is not
			# a listitem (axe: aria-required-children)
			<self.spectrum-SideNav-item.spectrum-SideNav-itemHeading.spectrum-SideNav-item role='listitem'>
				<h2.spectrum-SideNav-heading> heading
				<ul.spectrum-SideNav.spectrum-SideNav-itemList role='list'>
					<slot>
		else
			<self.spectrum-SideNav-item
				.is-selected=isCurrent
				.is-disabled=disabled
				role='listitem'
			>
				if href
					<a.spectrum-SideNav-itemLink.spectrum-Pressable
						href=(disabled ? null : href)
						ariaCurrent=(isCurrent ? 'page' : null)
						ariaDisabled=(disabled ? 'true' : null)
						@click=handleClick
					>
						if icon
							<Icon.spectrum-SideNav-itemIcon name=icon size='S'>
						<span.spectrum-SideNav-link-text>
							if labelParts
								labelParts[0]
								<mark.spectrum-SideNav-highlight> labelParts[1]
								labelParts[2]
							else
								label
				else
					<button.spectrum-SideNav-itemLink.spectrum-Pressable
						type='button'
						disabled=disabled
						ariaCurrent=(isCurrent ? 'page' : null)
						@click=handleClick
					>
						if icon
							<Icon.spectrum-SideNav-itemIcon name=icon size='S'>
						<span.spectrum-SideNav-link-text>
							if labelParts
								labelParts[0]
								<mark.spectrum-SideNav-highlight> labelParts[1]
								labelParts[2]
							else
								label
				# rows written inside this one, drawn indented under it
				<ul.spectrum-SideNav.spectrum-SideNav-itemList role='list'>
					<slot>

# Spectrum side navigation: the list of pages down the side of an app. Its own data lives in a
# SideNavStore (side-nav.store.imba); the rows are written as children.
#
#   <SideNav label='Sections' value='reports'>
#       <SideNavItem label='Overview' value='overview'>
#       <SideNavItem label='Reports' value='reports'>
#
#   <SideNav multiLevel hasIcon label='Library'>
#       <SideNavItem heading='Recent'>
#           <SideNavItem label='Today' value='today' icon='Calendar'>
#
# Which row is the page the reader is on can be left to the rows themselves — each takes
# `selected` — or handed to the list as `value`, which marks whichever row carries that value.
# The list is a `navigation` landmark, so a screen reader can jump to it and skip it.
export tag SideNav
	def handleSelect e
		return if store.disabled
		store.select(e.detail and e.detail.value)

	def render
		<self.spectrum-SideNav-host
			.is-disabled=store.disabled
			role='navigation'
			ariaLabel=(store.label or null)
		>
			<ul$list.spectrum-SideNav.spectrum-SideNav-list.{store.navClass}
				role='list'
				@select=handleSelect
			>
				<slot>

connectStore(SideNav, SideNavStore)
