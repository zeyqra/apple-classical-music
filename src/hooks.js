import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import api from './api'
import { useNavigate } from 'react-router-dom'
import { usePlayer } from './PlayerContext'
import { queryClient } from './QueryClient'

export const useQuery = ({
  queryKey,
  queryFn,
  initialData,
  mapper,
  enabled = true,
}) => {
  const initialQuery = useMemo(
    () => ({
      data: initialData || null,
      error: null,
      status: 'idle',
      invalidated: true,
      requestId: 0,
      fetchInvalid: false,
    }),
    [JSON.stringify(queryKey), initialData]
  )

  const query = useSyncExternalStore(
    listener =>
      enabled
        ? queryClient.subscribe(queryKey, listener, initialData)
        : () => {},
    () => queryClient.getSnapshot(queryKey) ?? initialQuery
  )

  useEffect(() => {
    if (!enabled) return
    queryClient.fetchQuery({
      queryKey,
      queryFn,
      initialData,
      mapper,
    })
  }, [
    JSON.stringify(queryKey),
    queryFn,
    query?.invalidated,
    query?.fetchInvalid,
    enabled,
  ])

  return query
}

export const useStatus = () => {
  const { data: me } = useQuery({
    queryKey: ['me'],
    queryFn: api.me,
  })

  const { data } = useQuery({
    queryKey: ['relations'],
    queryFn: api.relations,
    initialData: {
      libraryTrackIds: new Set(),
      libraryAlbumIds: new Set(),
      favouriteTrackIds: new Set(),
      favouriteAlbumIds: new Set(),
      favouritePlaylistIds: new Set(),
      favouriteRecordingIds: new Set(),
      favouriteWorkIds: new Set(),
      favouriteComposerIds: new Set(),
      favouritePerformerIds: new Set(),
    },
    mapper: result => {
      const {
        libraryTrackIds,
        favouriteTrackIds,
        favouriteAlbumIds,
        favouritePlaylistIds,
        favouriteRecordingIds,
        favouriteWorkIds,
        favouriteComposerIds,
        favouritePerformerIds,
      } = result
      return {
        libraryTrackIds: new Set(
          libraryTrackIds.map(lti => lti.id)
        ),
        libraryAlbumIds: new Set(
          libraryTrackIds.map(lti => lti.album_id)
        ),
        favouriteTrackIds: new Set(favouriteTrackIds),
        favouriteAlbumIds: new Set(favouriteAlbumIds),
        favouritePlaylistIds: new Set(favouritePlaylistIds),
        favouriteRecordingIds: new Set(favouriteRecordingIds),
        favouriteWorkIds: new Set(favouriteWorkIds),
        favouriteComposerIds: new Set(favouriteComposerIds),
        favouritePerformerIds: new Set(favouritePerformerIds),
      }
    },
    enabled: !!me,
  })

  const relations = data
  const libraryTrackIds = relations.libraryTrackIds
  const libraryAlbumIds = relations.libraryAlbumIds
  const favouriteTrackIds = relations.favouriteTrackIds
  const favouriteAlbumIds = relations.favouriteAlbumIds
  const favouritePlaylistIds = relations.favouritePlaylistIds
  const favouriteRecordingIds = relations.favouriteRecordingIds
  const favouriteWorkIds = relations.favouriteWorkIds
  const favouriteComposerIds = relations.favouriteComposerIds
  const favouritePerformerIds = relations.favouritePerformerIds

  const isInLibrary = ({ id, type }) => {
    if (type === 'album') return libraryAlbumIds.has(id)
    if (type === 'track') return libraryTrackIds.has(id)
  }

  const isFavourite = ({ id, type }) => {
    if (type === 'album') return favouriteAlbumIds.has(id)
    if (type === 'playlist') return favouritePlaylistIds.has(id)
    if (type === 'track') return favouriteTrackIds.has(id)
    if (type === 'recording')
      return favouriteRecordingIds.has(id)
    if (type === 'work') return favouriteWorkIds.has(id)
    if (type === 'composer') return favouriteComposerIds.has(id)
    if (type === 'performer')
      return favouritePerformerIds.has(id)
  }

  return { isInLibrary, isFavourite }
}

export const useActions = () => {
  const navigate = useNavigate()
  const { setQueuePlay } = usePlayer()

  const fetchTracksPlay = async ({ id, type }) => {
    let fetchPlayTracks
    if (type === 'album') fetchPlayTracks = api.album
    if (type === 'ADD_TO_PLAYLIST')
      fetchPlayTracks = api.playlist
    setQueuePlay({
      queue: (await fetchPlayTracks({ id })).tracks,
    })
  }

  const addToLibrary = async ({ id, type }) => {
    let addToLibrary
    if (type === 'album') addToLibrary = api.addAlbumToLibrary
    if (type === 'track') addToLibrary = api.addTrackToLibrary

    await addToLibrary({ id })
    queryClient.invalidateQuery(['relations'])
    queryClient.invalidateQuery(['libraryTracks'])
    queryClient.invalidateQuery(['libraryAlbums'])
  }

  const removeFromLibrary = async ({ id, type }) => {
    let removeFromLibrary
    if (type === 'album')
      removeFromLibrary = api.removeAlbumFromLibrary
    if (type === 'track')
      removeFromLibrary = api.removeTrackFromLibrary

    await removeFromLibrary({ id })
    queryClient.invalidateQuery(['relations'])
    queryClient.invalidateQuery(['libraryTracks'])
    queryClient.invalidateQuery(['libraryAlbums'])
  }

  const createPlaylist = async ({ newPlaylistTitle }) => {
    const result = await api.createPlaylist({
      title: newPlaylistTitle,
    })
    // queryClient.setQueryData({
    //   queryKey: ['createdPlaylists'],
    //   updater: old => [result, old],
    // })
    queryClient.invalidateQuery(['createdPlaylists'])
  }

  const addToPlaylist = async ({ playlistId, id, type }) => {
    let addToPlaylist
    if (type === 'album') addToPlaylist = api.addAlbumToPlaylist
    if (type === 'playlist')
      addToPlaylist = api.addPlaylistToPlaylist
    if (type === 'track') addToPlaylist = api.addTrackToPlaylist
    await addToPlaylist({ id, playlistId })
    queryClient.invalidateQuery(['playlist', playlistId])
  }

  const navigateTo = async ({ type, id }) => {
    navigate(`/${type}/${id}`)
  }

  const favourite = async ({ id, type }) => {
    if (type === 'album') {
      await api.favouriteAlbum({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouriteAlbums'])
    }
    if (type === 'playlist') {
      await api.favouritePlaylist({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouritePlaylists'])
    }
    if (type === 'track') {
      await api.favouriteTrack({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouriteTracks'])
    }
    if (type === 'recording') {
      await api.favouriteRecording({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouriteRecordings'])
    }
    if (type === 'work') {
      await api.favouriteWork({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouriteWorks'])
    }
    if (type === 'composer') {
      await api.favouriteComposer({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouriteComposers'])
    }
    if (type === 'performer') {
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouritePerformers'])
    }
  }

  const unfavourite = async ({ id, type }) => {
    if (type === 'album') {
      await api.unfavouriteAlbum({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouriteAlbums'])
    }
    if (type === 'playlist') {
      await api.unfavouritePlaylist({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouritePlaylists'])
    }
    if (type === 'track') {
      await api.unfavouriteTrack({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouriteTracks'])
    }
    if (type === 'recording') {
      await api.unfavouriteRecording({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouriteRecordings'])
    }
    if (type === 'work') {
      await api.unfavouriteWork({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouriteWorks'])
    }
    if (type === 'composer') {
      await api.unfavouriteComposer({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouriteComposers'])
    }
    if (type === 'performer') {
      await api.unfavouritePerformer({ id })
      queryClient.invalidateQuery(['relations'])
      queryClient.invalidateQuery(['favouritePerformers'])
    }
  }

  const deletePlaylist = async ({ id }) => {
    await api.deletePlaylist({ id })
    queryClient.invalidateQuery(['createdPlaylists'])
  }

  const editPlaylist = async data => {
    const result = await api.editPlaylist(data)
    queryClient.invalidateQuery(['playlist', data.id])
    queryClient.invalidateQuery(['createdPlaylists'])
  }

  const removeTrackFromPlaylist = async ({ id, playlistId }) => {
    await api.removeTrackFromPlaylist({ id, playlistId })
    queryClient.invalidateQuery(['playlist', playlistId])
  }

  return {
    fetchTracksPlay,
    addToLibrary,
    removeFromLibrary,
    addToPlaylist,
    navigateTo,
    favourite,
    unfavourite,
    createPlaylist,
    deletePlaylist,
    editPlaylist,
    removeTrackFromPlaylist,
  }
}

export const useDebounce = (target, delay) => {
  const [value, setValue] = useState(target)
  useEffect(() => {
    const timer = setTimeout(() => {
      setValue(target)
    }, delay)
    return () => clearTimeout(timer)
  }, [target, delay])

  return value
}

export const useDebounceFn = (target, delay) => {
  const timer = useRef(null)

  // 组件卸载时清理定时器
  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  return () => {
    // 每次调用防抖函数时，取消上一次定时器。
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      target()
    }, delay)
  }
}
