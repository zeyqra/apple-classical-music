import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useActions, useQuery, useStatus } from '../hooks'
import api from '../api'
import { DotsThreeIcon } from '@phosphor-icons/react'

const Menu = ({ actions, target }) => {
  const { data: me } = useQuery({
    queryKey: ['me'],
    queryFn: api.me,
  })

  const { id, type, album_id, recording_id, playlist_id } =
    target
  const [isOpen, setIsOpen] = useState(false)
  const [xy, setXy] = useState({ x: 0, y: 0 })
  const [newPlaylistTitle, setNewPlaylistTitle] = useState(
    'Playlist ' + new Date().getTime()
  )

  const { data: createdPlaylists } = useQuery({
    queryKey: ['createdPlaylists'],
    queryFn: api.createdPlaylists,
    initialData: [],
    enabled: !!me,
  })

  const handleTriggerClick = e => {
    e.preventDefault()
    e.stopPropagation()
    setXy({ x: e.clientX, y: e.clientY })
    setIsOpen(prev => !prev)
  }

  const { isInLibrary, isFavourite } = useStatus()
  const {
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
  } = useActions()

  return (
    <div className="inline-block">
      <button onClick={handleTriggerClick}>
        <DotsThreeIcon weight="bold" color="white" />
      </button>
      {isOpen &&
        createPortal(
          <div
            className="fixed bg-white border-2"
            style={{ left: xy.x + 5, top: xy.y + 5 }}>
            {actions.map(action => {
              if (action === 'EDIT_PLAYLIST' && me)
                return (
                  <div
                    onClick={() =>
                      editPlaylist({
                        id,
                        title:
                          'Playlist ' + new Date().getTime(),
                      })
                    }>
                    Edit
                  </div>
                )
              if (action === 'DELETE_PLAYLIST' && me)
                return (
                  <div onClick={() => deletePlaylist({ id })}>
                    Delete
                  </div>
                )
              if (action === 'REMOVE_FROM_PLAYLIST' && me)
                return (
                  <div
                    onClick={() =>
                      removeTrackFromPlaylist({
                        id,
                        playlistId: playlist_id,
                      })
                    }>
                    Remove From Playlist
                  </div>
                )
              if (action === 'PLAY')
                return (
                  <div
                    onClick={() =>
                      fetchTracksPlay({ id, type })
                    }>
                    Play
                  </div>
                )
              if (
                action === 'TOGGLE_LIBRARY' &&
                !isInLibrary({ id, type }) &&
                me
              )
                return (
                  <div
                    onClick={() => addToLibrary({ id, type })}>
                    Add to Library
                  </div>
                )
              if (
                action === 'TOGGLE_LIBRARY' &&
                isInLibrary({ id, type }) &&
                me
              )
                return (
                  <div
                    onClick={() =>
                      removeFromLibrary({ id, type })
                    }>
                    Remove from Library
                  </div>
                )
              if (action === 'ADD_TO_PLAYLIST' && me)
                return (
                  <div>
                    <div>Add to Playlist:</div>
                    <div
                      onClick={() =>
                        createPlaylist({
                          newPlaylistTitle,
                        })
                      }>
                      New Playlist
                    </div>
                    {(createdPlaylists || [])
                      .filter(
                        p =>
                          !(
                            (type === 'playlist' &&
                              id === p.id) ||
                            (type === 'track' &&
                              playlist_id === p.id)
                          )
                      )
                      .map(p => (
                        <div
                          onClick={() =>
                            addToPlaylist({
                              playlistId: p.id,
                              id,
                              type,
                            })
                          }
                          key={p.id}>
                          {p.title}
                        </div>
                      ))}
                  </div>
                )
              if (action === 'NAVIAGTE_TO_ALBUM')
                return (
                  <div
                    onClick={() =>
                      navigateTo({
                        id: album_id,
                        type: 'album',
                      })
                    }>
                    To Album
                  </div>
                )
              if (action === 'NAVIAGTE_TO_RECORDING')
                return (
                  <div
                    onClick={() =>
                      navigateTo({
                        id: recording_id,
                        type: 'recording',
                      })
                    }>
                    To Recording
                  </div>
                )
              if (
                action === 'TOGGLE_FAVOURITE' &&
                !isFavourite({ id, type }) &&
                me
              )
                return (
                  <div onClick={() => favourite({ id, type })}>
                    Favourite
                  </div>
                )
              if (
                action === 'TOGGLE_FAVOURITE' &&
                isFavourite({ id, type }) &&
                me
              )
                return (
                  <div onClick={() => unfavourite({ id, type })}>
                    Unfavourite
                  </div>
                )
            })}
          </div>,
          document.body
        )}
    </div>
  )
}

export default Menu
