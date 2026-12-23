# The two base styles every popover in the library wears, next to its own class.
#
# `.spectrum-Popup` is the position, and nothing else — it says *where* the popup is, never what it
# looks like, so a popup that paints its own card (the ActionMenu) and one whose card is a
# Spectrum popover inside it (the ComboBox, the DatePicker) can both wear it without either
# having to win a specificity argument with it.
#
# `.spectrum-Popup--bare` is for the second kind: the browser gives every popover a border, a
# background and padding of its own, and when the real card is a child, all three have to come
# back off or they draw a second box around it.
#
# ---------------------------------------------------------------------------------------------
# Do not write `inset: auto` in this block, however much it reads better than four lines.
#
# Imba treats `inset` as a declaration of intent to position something, and rewrites a
# `position` already in the same rule to `absolute` — `@important` does not save it either:
#
#     position: fixed        ->  position: absolute
#     inset: auto                top/right/bottom/left: auto
#
# `absolute` puts the popup in *document* coordinates while `placePopover` measures the anchor
# in *viewport* coordinates, so the two agree only while the page is scrolled to the very top.
# Scroll down and every popover in the library opens exactly scrollY pixels away from its
# trigger — off the top of the screen on a long page, which is what this looked like in use.
# The four longhands below compile to the same CSS and leave `position` alone.
#
# `test/popover-css.test.ts` compiles this file and fails if `position` is not `fixed`.
# ---------------------------------------------------------------------------------------------
global css .spectrum-Popup
	position: fixed
	top: auto
	right: auto
	bottom: auto
	left: auto
	# the browser's own popover centres itself with `margin: auto`, which fights being placed
	margin: 0

global css .spectrum-Popup--bare
	padding: 0
	border: 0
	background: none
	overflow: visible
	color: inherit

# ---------------------------------------------------------------------------------------------
# Coming and going, the way Spectrum does it.
#
# Spectrum fades a popover in and slides it a little away from the control it belongs to, over
# `--spectrum-animation-duration-100`, and lets an app retune either through the `--mod-` hooks
# it reads first. Those are the hooks used here, with Spectrum's own names and its own fallback
# chain, so setting `--mod-overlay-animation-duration` on a page reaches every overlay in the
# library at once — exactly as it would reach a Spectrum popover.
#
# Spectrum drives this from an `.is-open` class, and so does this: the browser's own popover
# state cannot, because `:popover-open` flips at the same moment `display` does, and there is
# no previous value for the browser to animate from. (`@starting-style` is the modern answer and
# Imba cannot write it — it emits `@starting-style .sel {…}` instead of wrapping the rule, so
# the block is dropped.) `openPopover` shows the popup, reads its layout to settle the closed
# state, then adds the class; `closePopover` takes it off and waits out the duration it finds in
# the computed style before hiding, so the popup animates away too rather than blinking out.
#
# The slide runs *away from* the trigger, so the popup appears to come out of it: a popup below
# starts a little high, one that flipped above starts a little low. `placePopover` writes which
# it is to `data-side`, and only the custom property changes with it — `translate` itself is
# declared once, so the open rule never has to out-specify a direction.
#
# A keyframe animation would be the shorter way to write the entry, and that is what three
# components had: `.spectrum-X-popup@popover-open { animation: … }`. None of them ever ran. Imba
# compiles `@popover-open` to a *class* selector, `.\@popover-open` — not the pseudo-class —
# and nothing ever carries a class by that name. See COMPONENT_NOTES.md.
# ---------------------------------------------------------------------------------------------
global css .spectrum-Popup
	--spectrum-popover-slide: calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance, var(--spectrum-spacing-100, 8px))) * -1)
	opacity: 0
	translate: 0 var(--mod-popover-slide, var(--spectrum-popover-slide))
	transition-property: opacity, translate
	transition-duration: var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 130ms))
	transition-timing-function: ease-out

# flipped above its trigger: it comes up out of it rather than down into it
global css .spectrum-Popup[data-side='top']
	--spectrum-popover-slide: var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance, var(--spectrum-spacing-100, 8px)))

# Hanging off the side of its anchor rather than below it: the slide is sideways too, out of the
# anchor's left or right edge. `placePopover` writes `start` or `end` for those, which are the
# page's own edges — in a right-to-left page `end` is the left-hand side — so the sign follows
# the writing direction rather than the word.
global css .spectrum-Popup[data-side='end']
	--spectrum-popover-slide: calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance, var(--spectrum-spacing-100, 8px))) * -1)
	translate: var(--mod-popover-slide, var(--spectrum-popover-slide)) 0

global css .spectrum-Popup[data-side='start']
	--spectrum-popover-slide: var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance, var(--spectrum-spacing-100, 8px)))
	translate: var(--mod-popover-slide, var(--spectrum-popover-slide)) 0

global css .spectrum-Popup[data-side='end']@dir(rtl), [dir="rtl"] .spectrum-Popup[data-side='end']
	--spectrum-popover-slide: var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance, var(--spectrum-spacing-100, 8px)))

global css .spectrum-Popup[data-side='start']@dir(rtl), [dir="rtl"] .spectrum-Popup[data-side='start']
	--spectrum-popover-slide: calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance, var(--spectrum-spacing-100, 8px))) * -1)

# Being placed is not a move to animate. The popup is placed between being shown and being
# opened, and placing it can flip `data-side` — which changes how far the closed state is
# translated. With transitions live that flip is itself a 130ms journey from one closed
# position to the other, and the open class then interrupts it part-way, so a calendar that
# flipped above its field still slid in from above. `openPopover` holds this class across the
# placement so the closed state simply *is*, wherever it ends up.
global css .spectrum-Popup.is-placing
	transition-property: none

global css .spectrum-Popup.is-open
	opacity: 1
	translate: 0 0

# Someone who has asked for less motion still gets the popup, with no travel and a duration
# short enough that `closePopover` hides it on the next frame rather than waiting.
global css @media(prefers-reduced-motion: reduce)
	.spectrum-Popup
		--spectrum-popover-slide: 0px
		transition-duration: 1ms

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Another component's, read through this one:
#   --mod-popover-animation-distance
#   --mod-popover-slide
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-overlay-animation-duration
