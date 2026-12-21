import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# T-shirt names, as the rest of simba uses, over Spectrum's numbered sizes.
export const AVATAR_SIZES = ['XXXS', 'XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL']

const SPECTRUM_SIZE = {
	XXXS: '50'
	XXS: '75'
	XS: '100'
	S: '200'
	M: '300'
	L: '400'
	XL: '500'
	XXL: '600'
	XXXL: '700'
}

# A person's presence. 'none' is an avatar with no dot at all.
export const AVATAR_STATUSES = ['none', 'online', 'idle', 'busy', 'offline']

# The colours initials fall back to, in theme tokens so a theme can restyle them.
const INITIAL_COLORS = ['red', 'orange', 'yellow', 'green', 'seafoam', 'cyan', 'blue', 'indigo', 'purple', 'magenta']

# Everything an Avatar shows: a picture if there is one, the person's initials if there isn't.
export const AvatarStore = types.model('AvatarStore', {
	size: types.optional(types.enumeration('AvatarSize', AVATAR_SIZES), 'M')
	# the picture; with none, the initials of `name` are drawn instead
	src: types.optional(types.string, '')
	# the person, used for the initials and for the accessible name
	name: types.optional(types.string, '')
	# makes the avatar a link
	href: types.optional(types.string, '')
	disabled: types.optional(types.boolean, no)
	status: types.optional(types.enumeration('AvatarStatus', AVATAR_STATUSES), 'none')
}).views(do(store)
	{
		get sizeClass
			"spectrum-Avatar--size{SPECTRUM_SIZE[store.size]}"

		get hasImage
			store.src.length > 0

		# One letter from the first word and one from the last: "Ada Lovelace" → "AL",
		# "Prince" → "P". (The old component joined them with a dot, which read as an
		# abbreviation rather than initials.)
		get initials
			const words = store.name.trim!.split(/\s+/).filter(do $1.length > 0)
			return '' unless words.length
			const first = words[0][0]
			const last = words.length > 1 ? words[words.length - 1][0] : ''
			"{first}{last}".toUpperCase!

		# A colour picked from the name, so one person keeps the same one everywhere.
		get initialsColor
			return INITIAL_COLORS[0] unless store.name.length
			let sum = 0
			for index in [0 ... store.name.length]
				sum += store.name.charCodeAt(index)
			INITIAL_COLORS[sum % INITIAL_COLORS.length]

		get statusClass
			store.status == 'none' ? '' : "spectrum-Avatar--{store.status}"

		get showStatus
			store.status != 'none'

		# What a screen reader hears. The status is in the text because a coloured dot on
		# its own says nothing to anyone who can't see it.
		get accessibleLabel
			const who = store.name or ''
			return who unless store.showStatus
			who ? "{who} ({store.status})" : store.status

		get isLink
			store.href.length > 0 and not store.disabled
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# An AvatarStore from loose values (invalid ones are dropped instead of throwing).
export const createAvatarStore = storeFactory(AvatarStore)
