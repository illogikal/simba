import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'

export const TABS = ['music', 'podcasts', 'live']
export const DISCOVER = ['listenNow', 'browse', 'radio']
export const LIBRARY = ['playlists', 'songs', 'madeForYou', 'artists', 'albums']
export const PLAYLISTS = ['recentlyAdded', 'recentlyPlayed', 'topSongs', 'topAlbums', 'topArtists', 'discography', 'bedtime', 'happy']

# The albums: the picture is numbered like its file (/images/showcase/album-<n>.jpg), the
# title and artist are the page's words under showcase.music.albums.<id>.
export const ALBUMS = ['moonlit', 'echoes', 'neon', 'rhythms', 'whispers', 'timeless']
export const MADE_FOR_YOU = ['thinking', 'focus', 'reading', 'travel', 'sleep', 'workout']

# The music app: the open tab and sidebar row, and what is playing.
export const MusicStore = types.model('MusicStore', {
	tab: types.optional(types.string, 'music')
	page: types.optional(types.string, 'listenNow')
	nowPlaying: types.optional(types.string, 'moonlit')
	liked: types.array(types.string)
}).views(do(store)
	{
		isLiked: do(id)
			store.liked.includes(id)
	}
).actions(do(store)
	{
		...storeActions(store)

		play: do(id)
			store.nowPlaying = id

		toggleLike: do(id)
			if store.liked.includes(id)
				store.liked.remove(id)
			else
				store.liked.push(id)
	}
)
