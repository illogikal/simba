# All of the Tabs' styles: Spectrum's tabs CSS, copied into Imba by `bun run styles`, and the
# tag's own rules in the file's "Local styles" section.
import './tabs.styles'
import { TabsStore } from './tabs.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import { Picker } from '../picker/picker'

export * from './tabs.store'

# One tab of a strip: the name of a panel, and the thing you press to open it.
#
#   <Tab value='overview'> "Overview"
#   <Tab value='usage' icon='Data'> "Usage"
#   <Tab value='billing' disabled> "Billing"
#
# It is a real `<button>` with `role='tab'`, so it is reachable and pressable by keyboard, and
# a screen reader is told which panel it opens and whether it is the open one. A tab with no
# `value` falls back to the words in it, so a strip of plain tabs needs none at all — but two
# tabs reading the same thing then share one, and a value of its own is the better answer.
#
# **Not `key`.** Imba takes a `key` attribute for its own list caching and never passes it on,
# so a tab written `<Tab key='usage'>` would quietly be a tab with no key at all — which is
# how the scroll menu ended up scrolling to a section called "What we do with your data".
#
# The panel it opens is named by `panel`, which is the id of the element holding it. Without
# one the tab still works; `aria-controls` is simply left off rather than pointed at nothing.
export tag Tab
	prop value = ''
	prop icon = ''
	prop disabled = no
	prop panel = ''

	# What this tab is called when no key was given: the words it shows, trimmed. Read once
	# per render rather than stored, since the words can change.
	get tabKey
		value or (self.textContent or '').trim()

	get isDisabled
		disabled

	# **Which tab is open is the strip's to say, not the tab's.** A slotted child renders
	# before its parent does, so a tab cannot read the answer during its own render: it would
	# always be drawing the previous pass's selection, one commit behind. So the tab draws
	# everything that is its own — its key, its icon, whether it is disabled — and the strip
	# writes `aria-selected`, the tab order and the selected class onto it afterwards, in one
	# place, where the answer is known (see `markTabs` in Tabs).
	# `aria-controls` names the panel, and only where there is one: written in the markup it came
	# out as `aria-controls=""` on every tab without a panel, an attribute pointing at nothing,
	# which axe fails. It is dashed and set here because `ariaControls` is not a reflected DOM
	# property (test/aria-names.test.ts): as a property it would never reach the element.
	def rendered
		if panel
			setAttribute('aria-controls', panel)
		else
			removeAttribute('aria-controls')

	<self.spectrum-Tabs-itemHost
		role='tab'
		ariaDisabled=(disabled ? 'true' : null)
	>
		# One flag per line: `.is-selected=selected.is-disabled=disabled` on one line parses as
		# `selected.isDisabled = disabled`, which assigns to a boolean and throws at runtime.
		<div$item.spectrum-Tabs-item
			.is-disabled=disabled
		>
			if icon
				<Icon.spectrum-Tabs-itemIcon name=icon size='S'>
			<span.spectrum-Tabs-itemLabel>
				<slot>

# Spectrum tabs: a strip of names across the top of something, one of them open.
#
#   <Tabs label='Report' @change=(show($1.detail.key))>
#       <Tab key='overview'> "Overview"
#       <Tab key='usage'> "Usage"
#
#   <Tabs orientation='vertical' quiet>…        # down the side of a panel
#   <Tabs emphasized selected='usage'>…         # accent color, and open on Usage
#   <Tabs orientation='overflow'>…              # a picker of the tabs, for a narrow space
#
# **Overflow.** With `orientation='overflow'` the tabs are put away and a quiet Picker stands
# in for them, as Spectrum draws it: it names the open tab and lists every tab, disabled ones
# included and not pickable. Its rows are read from the tabs themselves after each render —
# a slotted tab renders before the strip does, so the rows are one pass behind and the strip
# renders once more when they change. The strip is then not a tablist: there are no tabs on
# screen for a reader to arrow along, only the picker, which reads out the open tab.
#
# All of its own data lives in a TabsStore (tabs.store.imba); the tabs are its children.
#
# **The line under the open tab is measured, not drawn in CSS.** Spectrum gives
# `.spectrum-Tabs-selectionIndicator` its color, its thickness and its transition and nothing
# else: where it is and how long it is have to be set from the open tab's own box. That is why
# the strip watches itself with a ResizeObserver — a font finishing loading, a panel opening
# beside it or a window being made narrower all move the tabs, and a line that was placed once
# on mount would be left behind. (The old implementation placed it twice, 50ms apart, and hoped.)
#
# **Keyboard.** Arrow keys move along the strip in the direction it runs, Home and End jump to
# its ends, and disabled tabs are stepped over. Space and Enter open the focused tab. With
# `followFocus` the arrow keys open each tab as they reach it; without it — the default —
# moving focus only moves focus, which is what you want when a panel costs something to open.
export tag Tabs
	#observer = null
	# the picker's rows in the overflow form, as the tabs were when last read
	#rows = ''

	get tabs
		Array.from(self.querySelectorAll('[role="tab"]'))

	# The tabs a reader can actually get to.
	get usableTabs
		tabs.filter(do(tab) !tab.isDisabled)

	# Which tab is open: the one whose key matches, or the first usable one when the store
	# names nothing (or names something that is no longer there).
	get selectedTab
		const key = store.selected
		const named = key ? tabs.find(do(tab) tab.tabKey == key) : null
		return named if named and !named.isDisabled
		usableTabs[0] or null

	def mount
		watchSize!

	def unmount
		#observer.disconnect() if #observer
		#observer = null

	def rendered
		# The strip is a tablist whatever is in it, and a name on a landmark is worth having —
		# except in the overflow form, where the picker is all there is.
		if store.isOverflow
			self.removeAttribute('role')
			self.removeAttribute('aria-orientation')
			self.removeAttribute('aria-label')
			const rows = overflowRows
			if rows != #rows
				#rows = rows
				imba.commit!
		else
			self.setAttribute('role', 'tablist')
			self.setAttribute('aria-orientation', store.ariaOrientation)
			self.setAttribute('aria-label', store.label) if store.label
		markTabs!
		placeIndicator!

	# The tabs as the Picker's rows: `value=words`, one per line (so a comma in a tab's words
	# is safe), and `!` on a tab that can't be opened.
	get overflowRows
		const lines = for tab in tabs
			const words = (tab.textContent or '').trim() or tab.tabKey
			"{tab.tabKey}={words}{tab.isDisabled ? '!' : ''}"
		lines.join('\n')

	def handleOverflowPick e
		const key = e.detail.value
		open(tabs.find(do(tab) tab.tabKey == key))

	# Writes the open tab's state onto the tabs themselves. Roving focus: only the open tab is
	# in the tab order, and the arrow keys move between them — tabbing into a strip of twelve
	# tabs should land on the open one, not walk through all twelve on the way to the panel.
	def markTabs
		const open = selectedTab
		for tab in tabs
			const isOpen = tab == open
			tab.setAttribute('aria-selected', isOpen ? 'true' : 'false')
			tab.tabIndex = isOpen and !tab.isDisabled ? 0 : -1
			const item = tab.querySelector('.spectrum-Tabs-item')
			item.classList.toggle('is-selected', isOpen) if item

	# Spectrum supplies the line's color and its transition; where it goes is this.
	def placeIndicator
		return unless $indicator
		const open = selectedTab
		# No tab open means no line, rather than a line of nothing somewhere at the start.
		unless open
			$indicator.style.opacity = '0'
			return
		$indicator.style.opacity = ''
		if store.isOverflow and $picker
			# the line goes under the picker, which is where the open tab's name is
			$indicator.style.height = ''
			$indicator.style.width = "{$picker.offsetWidth}px"
			$indicator.style.transform = "translateX({$picker.offsetLeft}px)"
		elif store.isVertical
			$indicator.style.width = ''
			$indicator.style.height = "{open.offsetHeight}px"
			$indicator.style.transform = "translateY({open.offsetTop}px)"
		else
			$indicator.style.height = ''
			$indicator.style.width = "{open.offsetWidth}px"
			$indicator.style.transform = "translateX({open.offsetLeft}px)"

	def watchSize
		return unless globalThis.ResizeObserver
		#observer = new globalThis.ResizeObserver(do placeIndicator!)
		#observer.observe(self)

	def open tab
		return unless tab and !tab.isDisabled
		const key = tab.tabKey
		return if key == store.selected
		store.select(key)
		emit('change', { key: key, tab: tab })
		imba.commit!

	def handleClick e
		const tab = e.target.closest('[role="tab"]')
		return unless tab and self.contains(tab)
		# A disabled tab is still in the page and still announced, it simply does nothing. It
		# is not `pointer-events: none`, which would leave a tooltip on it unreachable too.
		return if tab.isDisabled
		open(tab)

	def handleKeydown e
		# in the overflow form the keys are the picker's, and there are no tabs to move along
		return if store.isOverflow
		const key = e.key
		const forward = store.isVertical ? 'ArrowDown' : 'ArrowRight'
		const back = store.isVertical ? 'ArrowUp' : 'ArrowLeft'

		if key == 'Enter' or key == ' ' or key == 'Spacebar'
			const tab = e.target.closest('[role="tab"]')
			return unless tab
			e.preventDefault!
			open(tab)
			return

		let next = null
		const usable = usableTabs
		return unless usable.length
		const here = usable.indexOf(e.target.closest('[role="tab"]'))

		if key == forward
			next = usable[(here + 1) % usable.length]
		elif key == back
			next = usable[(here - 1 + usable.length) % usable.length]
		elif key == 'Home'
			next = usable[0]
		elif key == 'End'
			next = usable[usable.length - 1]
		return unless next

		e.preventDefault!
		# The tab order follows focus, so there is never more than one tab in it: focus has to
		# be movable before the tab is open, or roving focus would stop the arrow keys dead,
		# and leaving the old one at 0 would put two tabs in the page's tab order.
		for tab in tabs
			tab.tabIndex = -1
		next.tabIndex = 0
		next.focus()
		open(next) if store.followFocus

	<self.spectrum-Tabs.{store.orientationClass}.{store.sizeClass}.{store.modifierClass}
		@click=handleClick
		@keydown=handleKeydown
	>
		# `.stop`: the picker's own `change` would otherwise reach a page listening for the
		# strip's, with a different detail
		if store.isOverflow
			<Picker$picker.spectrum-Tabs-picker
				quiet=yes
				size=store.size
				options=#rows
				value=(selectedTab ? selectedTab.tabKey : '')
				disabled=(usableTabs.length == 0)
				@change.stop=handleOverflowPick
			>
		<slot>
		<div$indicator.spectrum-Tabs-selectionIndicator aria-hidden='true'>

connectStore(Tabs, TabsStore)
