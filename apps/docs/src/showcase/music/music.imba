import { connectStore } from 'simba/store-tag'
import { ActionButton } from 'simba/action-button'
import { AudioPlayer } from 'simba/audio-player'
import { Button } from 'simba/button'
import { Divider } from 'simba/divider'
import { GalleryCard } from 'simba/gallery-card'
import { Heading } from 'simba/heading'
import { SideNav, SideNavItem } from 'simba/side-nav'
import { Tab, Tabs } from 'simba/tabs'
import { Thumbnail } from 'simba/thumbnail'
import { Flex } from 'simba/flex'
import { t } from '../../i18n/index'
import { lookup } from '../pretend'
import { MusicStore, TABS, DISCOVER, LIBRARY, PLAYLISTS, ALBUMS, MADE_FOR_YOU } from './music.store'

const DISCOVER_ICONS = lookup('listenNow=Play, browse=ViewGrid, radio=VolumeTwo')
const LIBRARY_ICONS = lookup('playlists=ListBulleted, songs=MusicNote, madeForYou=User, artists=Microphone, albums=Collection')

def say key, options = {}
	t("showcase.music.{key}", options)

def cover id
	const n = ALBUMS.indexOf(id)
	n >= 0 ? "/images/showcase/album-{n + 1}.jpg" : "/images/showcase/album-{(MADE_FOR_YOU.indexOf(id) + 3) % 6 + 1}.jpg"

# One album or playlist: its cover, and the title and artist under it. Pressing it plays it.
tag MusicItem
	prop id = ''
	prop group = 'albums'
	prop playing = no
	prop ratio = '1 / 1'

	<self.showcase-MusicItem>
		<div @click=emit('play', id)>
			<GalleryCard coverPhoto=cover(id) ratio=ratio title=say("{group}.{id}.title") subtitle=say("{group}.{id}.artist")
				selection='highlight' selected=playing>

# A music app: the library down the side, albums and playlists in the middle, and the player
# along the bottom, which plays whatever was picked last.
export tag MusicTemplate
	<self.showcase-Window.showcase-Music>
		<nav.showcase-Panel.showcase-Music-side>
			<SideNav hasIcon=yes multiLevel=yes label=say('library') value=store.page @select=(store.set('page', $1.detail.value))>
				<SideNavItem heading=say('discover')>
					for id in DISCOVER
						<SideNavItem value=id icon=DISCOVER_ICONS[id] label=say("pages.{id}")>
				<SideNavItem heading=say('library')>
					for id in LIBRARY
						<SideNavItem value=id icon=LIBRARY_ICONS[id] label=say("pages.{id}")>
				<SideNavItem heading=say('playlists')>
					for id in PLAYLISTS
						<SideNavItem value=id icon='MusicNote' label=say("lists.{id}")>
		<Flex.showcase-Music-main direction='column' padding='300'>
			<Flex align='center'>
				<Tabs.showcase-Grow quiet=yes label=say('tabsLabel') selected=store.tab @change.self=(store.set('tab', $1.detail.key))>
					for tab in TABS
						<Tab value=tab panel="music-{tab}"> say("tabs.{tab}")
				<Button variant='secondary' icon='Add'> say('add')
			<Flex direction='column' id="music-{store.tab}" role='tabpanel' aria-label=say("tabs.{store.tab}")>
				<div>
					<Heading level=2 size='M' noMargin=yes> say('listenNow')
					<p.showcase-Muted> say('topPicks')
				<Divider size='S'>
				<div.showcase-Music-shelf.showcase-Music-shelf--big tabIndex=0 aria-label=say('listenNow')>
					for id in ALBUMS
						<MusicItem id=id playing=(store.nowPlaying == id) ratio='3 / 4' @play=store.play(id)>
				<div>
					<Heading level=2 size='M' noMargin=yes> say('madeForYou')
					<p.showcase-Muted> say('personal')
				<Divider size='S'>
				<div.showcase-Music-shelf tabIndex=0 aria-label=say('madeForYou')>
					for id in MADE_FOR_YOU
						<MusicItem id=id group='mixes' playing=(store.nowPlaying == id) @play=store.play(id)>
		<Flex.showcase-Music-player align='center'>
			<Thumbnail src=cover(store.nowPlaying) size=800 cover=yes alt=''>
			<div.showcase-Music-track>
				<strong> say("{ALBUMS.includes(store.nowPlaying) ? 'albums' : 'mixes'}.{store.nowPlaying}.title")
				<div.showcase-Muted> say("{ALBUMS.includes(store.nowPlaying) ? 'albums' : 'mixes'}.{store.nowPlaying}.artist")
			<ActionButton quiet=yes icon=['Heart', 'HeartFilled'][+store.isLiked(store.nowPlaying)] hideLabel=yes
				label=say('like') selected=store.isLiked(store.nowPlaying) @click=store.toggleLike(store.nowPlaying)>
			<AudioPlayer.showcase-Grow src='/sounds/tone.wav' label=say('player')>

connectStore(MusicTemplate, MusicStore)

global css .showcase-Music
	grid-template-columns: 15rem minmax(0, 1fr)
	grid-template-rows: minmax(0, 1fr) auto
	block-size: 46rem

global css .showcase-Music-side
	grid-row: 1
	overflow-y: auto
	border-inline-end: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)

global css .showcase-Music-main
	overflow-y: auto

global css .showcase-Music-shelf
	display: grid
	grid-auto-flow: column
	grid-auto-columns: 9.5rem
	gap: var(--spectrum-spacing-300)
	overflow-x: auto
	padding-block-end: var(--spectrum-spacing-200)

global css .showcase-Music-shelf--big
	grid-auto-columns: 13rem

global css .showcase-MusicItem
	min-inline-size: 0
	cursor: pointer

global css .showcase-MusicItem .spectrum-GalleryCard-host, .showcase-MusicItem .spectrum-Card
	inline-size: 100%

global css .showcase-Music-player
	grid-column: 1 / -1
	gap: var(--spectrum-spacing-300)
	padding: var(--spectrum-spacing-200) var(--spectrum-spacing-300)
	border-block-start: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
	background-color: var(--spectrum-background-layer-1-color)

global css .showcase-Music-track
	inline-size: 12rem
	min-inline-size: 0

global css @media(max-width: 900px)
	.showcase-Music
		grid-template-columns: minmax(0, 1fr)
	.showcase-Music-side
		display: none
