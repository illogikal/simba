# All of the Breadcrumbs' styles: Spectrum's breadcrumb CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './breadcrumbs.styles'
import { BreadcrumbsStore } from './breadcrumbs.store'
import { connectStore } from '../../lib/store-tag'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'
import { unwatchWidth, watchWidth } from '../../lib/layout'
import { ActionMenu, ActionMenuItem } from '../action-menu/action-menu'
import { internalPath } from '../../lib/links'

export * from './breadcrumbs.store'

# One crumb of a trail: a link to somewhere above this page, or the page itself.
#
#   <BreadcrumbItem href='/reports'> "Reports"
#   <BreadcrumbItem current> "Q3"            # where you are: no link, and announced as current
#   <BreadcrumbItem disabled> "Archive"      # a step that can't be gone back to
#
# The crumb is the element Spectrum lays out, so the class and the list role are on the tag
# itself rather than on something inside it: Spectrum hides the last separator with
# :last-of-type, which only sees real siblings.
export tag BreadcrumbItem
	prop href = ''
	prop current = no
	prop disabled = no

	# `role` on <self> would be set as a property, which ARIA reflects but no attribute selector
	# or test can see, so the list role is set here instead. It never changes after mount.
	def mount
		self.setAttribute('role', 'listitem')

	get isLink
		href and !current and !disabled

	# A crumb into this app is given to the router (route-to), as Link does, so it opens without
	# the page reloading; one to anywhere else is a plain anchor the browser follows (`.external`
	# keeps the router's hands off it). A bare <a href> was caught by the router either way.
	get routePath
		isLink ? internalPath(href) : null

	<self.spectrum-Breadcrumbs-item>
		if isLink and routePath
			<a.spectrum-Breadcrumbs-itemLink href=href route-to=routePath>
				<slot>
		elif isLink
			<a.spectrum-Breadcrumbs-itemLink.external href=href>
				<slot>
		else
			# the current page is not a link to itself, and neither is a step out of reach
			<span.spectrum-Breadcrumbs-itemLink
				.is-disabled=disabled
				ariaCurrent=(current ? 'page' : null)
				ariaDisabled=(disabled ? 'true' : null)
			>
				<slot>
		# Every crumb draws a separator; Spectrum hides the last one with :last-of-type. Which
		# one it is comes from the trail, as a class on it — a crumb is a child, and a parent
		# cannot hand a slotted child a prop — so the chevron is drawn here and the trail's own
		# rules swap it for a character or take it away.
		<span.spectrum-Breadcrumbs-itemSeparator aria-hidden='true'>
			<svg.spectrum-Breadcrumbs-chevron.spectrum-UIIcon.spectrum-UIIcon-ChevronRight100
				viewBox=uiIconBox('ChevronRight100')
				focusable='false'
				aria-hidden='true'
			>
				for part in uiIcon('ChevronRight100')
					<path d=part.d transform=part.transform
						.spectrum-UIIcon--medium=(part.scale == 'medium')
						.spectrum-UIIcon--large=(part.scale == 'large')
					>
# Spectrum breadcrumbs: the trail of where this page sits. The crumbs are its children:
#
#   <Breadcrumbs>
#       <BreadcrumbItem href='/'> "Home"
#       <BreadcrumbItem href='/reports'> "Reports"
#       <BreadcrumbItem current> "Q3"
#
# It is a <nav> with a name of its own, holding a list of crumbs. The last crumb is the page
# you are on: mark it `current` so it is announced that way, and Spectrum will give it the
# weight it gives the end of a trail.
#
# With `overflow`, crumbs that don't fit fold into a menu after the first one, the steps nearest
# the root first: the root and the page you are on always stay. Picking a folded crumb in the
# menu follows its link. The menu is a crumb of its own, moved in among the others in the page
# (not only drawn there), so the order a screen reader reads is the order on screen.
#
#   <Breadcrumbs overflow>
export tag Breadcrumbs
	#folded = [] # the crumbs in the menu, in order: { el, label, disabled }
	#fitting = no

	def mount
		watchWidth(self) do fit!

	def unmount
		unwatchWidth(self)

	def rendered
		fit!

	get crumbs
		Array.from($trail.children).filter do(el) el.classList.contains('spectrum-Breadcrumbs-item') and el != $more

	# Whether the trail sticks out past its own edge: by its crumbs' edges, as Toolbar measures.
	def overflowing
		const box = $trail.getBoundingClientRect!
		crumbs.some do(el)
			const r = el.getBoundingClientRect!
			r.width > 0 and (r.right > box.right + 1 or r.left < box.left - 1)

	# Puts every crumb back, then folds from the second onwards until the trail fits, keeping
	# the first and the last.
	def fit
		return if #fitting or !$trail
		#fitting = yes
		const before = #folded.map(do $1.el)
		for el in crumbs when el.hasAttribute('data-simba-folded')
			el.removeAttribute('data-simba-folded')
			el.style.removeProperty('display')
		const folded = []
		const list = crumbs
		if store.overflow and list.length > 2
			# the menu crumb sits right after the first, in the page's own order
			list[0].after($more) unless $more.previousElementSibling == list[0]
			$more.hidden = no
			let at = 1
			while overflowing! and at < list.length - 1
				const el = list[at]
				el.setAttribute('data-simba-folded', '')
				el.style.setProperty('display', 'none')
				folded.push({ el: el, label: el.textContent.trim!, disabled: !el.querySelector('a[href]') })
				at += 1
		$more.hidden = !folded.length
		#fitting = no
		const changed = folded.length != before.length or folded.some(do(item, i) item.el != before[i])
		#folded = folded
		imba.commit! if changed

	# A crumb picked in the menu: its link is followed, as if it had been pressed where it was.
	def pickFolded e
		const item = #folded[Number(e.detail and e.detail.value)]
		item..el.querySelector('a[href]')..click!

	<self.spectrum-Breadcrumbs-host>
		<nav ariaLabel=(store.label or null)>
			<div$trail.spectrum-Breadcrumbs.{store.trailClass}.{store.sizeClass}.{store.separatorClass} role='list'>
				<slot>
				# always in the page, and hidden while nothing is folded: `fit` moves it to sit after
				# the first crumb, and a crumb drawn only now and then would be put back at the end
				<div$more.spectrum-Breadcrumbs-item.spectrum-Breadcrumbs-more role='listitem' hidden>
					<ActionMenu
						label=store.moreLabel
						icon='FolderBreadcrumb'
						quiet=yes
						size='S'
						@select=pickFolded
					>
						for item, i in #folded
							<ActionMenuItem label=item.label value=String(i) disabled=item.disabled>
					<span.spectrum-Breadcrumbs-itemSeparator aria-hidden='true'>
						<svg.spectrum-Breadcrumbs-chevron.spectrum-UIIcon.spectrum-UIIcon-ChevronRight100
							viewBox=uiIconBox('ChevronRight100')
							focusable='false'
							aria-hidden='true'
						>
							for part in uiIcon('ChevronRight100')
								<path d=part.d transform=part.transform
									.spectrum-UIIcon--medium=(part.scale == 'medium')
									.spectrum-UIIcon--large=(part.scale == 'large')
								>

connectStore(Breadcrumbs, BreadcrumbsStore)
