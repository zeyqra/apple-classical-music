import { useParams } from 'react-router-dom'
import api from '../api.js'
import Menu from '../components/Menu.jsx'
import TracksGrouped from '../components/TracksGrouped.jsx'
import { useActions, useQuery, useStatus } from '../hooks.js'
import { usePlayer } from '../PlayerContext.jsx'

const Playlist = ({ id: activeId }) => {
  const id = Number(useParams().id || activeId)
  const { data } = useQuery({
    queryFn: () => api.playlist({ id }),
    queryKey: ['playlist', id],
  })
  console.log('console: data', data)
  const playlist = data || []
  const { setQueuePlay } = usePlayer()
  const { tracks = [], title = '', user_id } = playlist
  const { isFavourite } = useStatus({ id, type: 'playlist' })
  const { handleFavourite, handleUnfavourite } = useActions({ ...playlist, type: 'playlist' })
  // store
  const userId = 1
  const isCreatedByUser = userId === user_id

  const handlePlayClick = ({ index }) => {
    setQueuePlay({ queue: playlist.tracks, index })
  }

  const handleRemoveTrackFromPlaylist = async ({ id: trackId }) => {
    await api.removeTrackFromPlaylist({ id: trackId, playlistId: id })
    refetch()
  }

  return (
    <div>
      {/* 专辑信息 */}
      <div className="flex">
        <div>
          <div>{title}</div>
          <button onClick={() => handlePlayClick({ index: 0 })}>▶ </button>
          {!isFavourite({ id, type: 'playlist' }) && (
            <button onClick={() => handleFavourite({ id, type: 'playlist' })}>Favourite</button>
          )}
          {!!isFavourite({ id, type: 'playlist' }) && (
            <button onClick={() => handleUnfavourite({ id, type: 'playlist' })}>Unfavourite</button>
          )}
          <Menu
            actions={[...(isCreatedByUser ? ['EDIT', 'DELETE'] : []), 'PLAYLIST', 'FAVOURITE']}
            target={{ ...playlist, type: 'playlist' }}
          />
        </div>
      </div>
      {/* 专辑曲目 */}
      <TracksGrouped
        tracks={tracks}
        hasRemoveTrackFromPlaylist={isCreatedByUser}
        onRemoveTrackFromPlaylist={handleRemoveTrackFromPlaylist}
      />
    </div>
  )
}

export default Playlist
