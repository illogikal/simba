import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'

export const FOLDERS = ['inbox', 'drafts', 'sent', 'junk', 'trash', 'archive']
export const CATEGORIES = ['social', 'updates', 'forums', 'shopping', 'promotions']
export const TAGS = ['meeting', 'work', 'important', 'personal', 'budget']

# One message. Its words (sender, subject, body) are the page's, under showcase.mail.messages.<id>;
# the store keeps what changes: where it is filed, whether it was read, how old it is.
const Message = types.model('MailMessage', {
	id: types.identifier
	folder: types.optional(types.enumeration('MailFolder', FOLDERS), 'inbox')
	minutesAgo: types.number
	read: types.optional(types.boolean, no)
	tags: types.array(types.enumeration('MailTag', TAGS))
})

const seed = do(id, minutesAgo, read, tags)
	{ id: id, minutesAgo: minutesAgo, read: read, tags: tags }

export const MESSAGES = [
	seed('m1', 25, no, ['meeting', 'work', 'important'])
	seed('m2', 190, no, ['work', 'important'])
	seed('m3', 1500, yes, ['personal'])
	seed('m4', 2900, yes, ['work', 'budget'])
	seed('m5', 4400, no, ['meeting', 'work', 'important'])
	seed('m6', 10100, yes, ['work'])
	seed('m7', 20200, yes, ['personal'])
	seed('m8', 43300, yes, ['work'])
]

# The mail client: which folder and message are open, the list's filters, and the reply being
# written.
export const MailStore = types.model('MailStore', {
	account: types.optional(types.string, 'work')
	folder: types.optional(types.string, 'inbox')
	unreadOnly: types.optional(types.boolean, no)
	query: types.optional(types.string, '')
	openId: types.optional(types.string, 'm1')
	messages: types.optional(types.array(Message), MESSAGES)
	reply: types.optional(types.string, '')
	muted: types.optional(types.boolean, no)
}).views(do(store)
	{
		# The open folder's messages, newest first, through the filters. `textOf(message)` gives
		# the words to search, which live in the page's language rather than in the store.
		listFor: do(textOf)
			const words = store.query.trim!.toLowerCase!
			store.messages.filter(do(m)
				return no unless m.folder == store.folder
				return no if store.unreadOnly and m.read
				!words or textOf(m).toLowerCase!.includes(words)
			).sort(do(a, b) a.minutesAgo - b.minutesAgo)

		get open
			store.messages.find(do $1.id == store.openId and $1.folder == store.folder) or null

		unreadIn: do(folder)
			store.messages.filter(do $1.folder == folder and !$1.read).length
	}
).actions(do(store)
	{
		...storeActions(store)

		pick: do(id)
			store.openId = id
			store.reply = ''
			const message = store.messages.find(do $1.id == id)
			message.read = yes if message

		openFolder: do(folder)
			store.folder = folder
			store.openId = ''

		# Files the open message somewhere else and opens the next one down.
		move: do(to)
			const message = store.open
			return unless message
			message.folder = to
			store.openId = ''

		markUnread: do
			store.open.read = no if store.open
	}
)
