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

  const { tracks = [], title = '', user_id } = data || {}
  const { setQueuePlay } = usePlayer()
  const { isFavourite } = useStatus({
    id,
    type: 'playlist',
  })
  const { favourite, unfavourite } = useActions()
  // store
  const userId = 1
  const isCreatedByUser = userId === user_id

  const handlePlayClick = ({ index }) => {
    setQueuePlay({ queue: tracks, index })
  }

  return (
    <div>
      {/* 专辑信息 */}
      <div className="flex">
        <div>
          <div>{title}</div>
          <button onClick={() => handlePlayClick({ index: 0 })}>
            ▶{' '}
          </button>
          {!isFavourite({ id, type: 'playlist' }) && (
            <button
              onClick={() =>
                favourite({ id, type: 'playlist' })
              }>
              Favourite
            </button>
          )}
          {!!isFavourite({ id, type: 'playlist' }) && (
            <button
              onClick={() =>
                unfavourite({ id, type: 'playlist' })
              }>
              Unfavourite
            </button>
          )}
          <Menu
            actions={[
              ...(isCreatedByUser
                ? ['EDIT_PLAYLIST', 'DELETE_PLAYLIST']
                : []),
              'ADD_TO_PLAYLIST',
              'TOGGLE_FAVOURITE',
            ]}
            target={{ ...data, type: 'playlist' }}
          />
        </div>
      </div>
      {/* 专辑曲目 */}
      <TracksGrouped
        tracks={tracks.map(t => ({ ...t, playlist_id: id }))}
        hasRemoveTrackFromPlaylist={isCreatedByUser}
      />
    </div>
  )
}

export default Playlist
