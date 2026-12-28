# All of the Avatar's styles: Spectrum's avatar CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './avatar.styles'
import { AvatarStore } from './avatar.store'
import { connectStore } from '../../lib/store-tag'
import { internalPath } from '../../lib/links'

export * from './avatar.store'

# What the avatar shows: the picture, or the person's initials when there is none.
tag AvatarFace
	prop store

	<self.spectrum-Avatar-face>
		if store.hasImage
			<img.spectrum-Avatar-image src=store.src alt=''>
		else
			# Two levels, because no single one is readable in both schemes: white on the 900
			# shade is 4.8:1 at worst in the light theme but only 3.5:1 in the dark one, where
			# the same colors are brighter. avatar.styles.imba picks between them, and an e2e
			# test checks every color in both schemes.
			# hidden from readers: the initials are a drawing of the name, which the avatar
			# already carries as its accessible name. Left visible to them, a link reads as
			# "AL" against a name of "Ada Lovelace", which axe reports as a mismatch.
			<span.spectrum-Avatar-image.spectrum-Avatar-initials
				style="--spectrum-avatar-initials-background-color-light: var(--spectrum-{store.initialsColor}-900); --spectrum-avatar-initials-background-color-dark: var(--spectrum-{store.initialsColor}-800)"
			> store.initials

# Spectrum Avatar: a person, as a picture or as their initials. All of its data lives in an
# AvatarStore (avatar.store.imba).
#
#   <Avatar src='/ada.jpg' name='Ada Lovelace'>
#   <Avatar name='Ada Lovelace'>                    # no picture: her initials, in her own color
#   <Avatar name='Ada Lovelace' status='online'>    # a presence dot, named in the label too
#   <Avatar src='/ada.jpg' href='/people/ada' size='L'>
#
# The picture is decorative: the name is the accessible name of the whole avatar, so a reader
# hears the person once, not twice. A status is spoken as well as shown, because a colored
# dot on its own says nothing to someone who can't see it.
export tag Avatar
	# The name goes on whichever element is the thing: the link when it is a link, otherwise
	# the avatar itself as an image. aria-label on a plain element with no role is ignored,
	# which left the link with no name at all.
	<self.spectrum-Avatar.{store.sizeClass}.{store.statusClass}
		.is-disabled=store.disabled
		role=(store.accessibleLabel and not store.isLink ? 'img' : null)
		ariaLabel=(store.isLink ? null : (store.accessibleLabel or null))
	>
		if store.isLink
			# The name is a child, not an aria-label: with a label, a reader sees "AL" and
			# hears "Ada Lovelace", which is the label/content mismatch axe reports (and a
			# real problem for anyone using voice control, who says what they can see).
			# into this app: the router (route-to), as Link does; anywhere else: a plain anchor the
			# browser follows, `.external` keeping the router off it
			if internalPath(store.href)
				<a.spectrum-Avatar-link href=store.href route-to=internalPath(store.href)>
					<AvatarFace store=store>
					if store.accessibleLabel
						<span.spectrum-Avatar-name> store.accessibleLabel
			else
				<a.spectrum-Avatar-link.external href=store.href>
					<AvatarFace store=store>
					if store.accessibleLabel
						<span.spectrum-Avatar-name> store.accessibleLabel
		else
			<AvatarFace store=store>
		if store.showStatus
			<span.spectrum-Avatar-status aria-hidden='true'>

connectStore(Avatar, AvatarStore)
