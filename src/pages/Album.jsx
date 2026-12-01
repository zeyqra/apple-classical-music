import { useParams } from 'react-router-dom'
import api from '../api.js'
import Menu from '../components/Menu.jsx'
import TracksGrouped from '../components/TracksGrouped.jsx'
import { useActions, useQuery, useStatus } from '../hooks.js'
import { usePlayer } from '../PlayerContext.jsx'

const Album = () => {
  const id = Number(useParams().id)
  const { result } = useQuery({ queryFn: api.album, params: { id } })

  const { tracks = [], title = '', performers = [], composers = [] } = result || {}
  const { setQueuePlay } = usePlayer()
  const { isInLibrary } = useStatus()
  const { handleAddToLibrary, handleNavigateTo } = useActions()

  const handlePlayClick = ({ index }) => {
    setQueuePlay({ queue: tracks, index })
  }

  const artists = composers.map(c => ({ ...c, roles: ['Composer'] })).concat(performers)

  return (
    <div>
      {/* 专辑信息 */}
      <div className="flex">
        <div>
          <div>{title}</div>
          <div>{performers.map(p => p.name).join(' / ')}</div>
          <button onClick={() => handlePlayClick({ index: 0 })}>▶ </button>
          {!isInLibrary({ id, type: 'album' }) && (
            <button onClick={() => handleAddToLibrary({ id, type: 'album' })}>Add </button>
          )}
          <Menu
            actions={['LIBRARY', 'PLAYLIST', 'FAVOURITE']}
            target={{ ...result, type: 'album' }}
          />
        </div>
      </div>
      {/* 专辑曲目 */}
      <TracksGrouped tracks={tracks} hasToAlbum={false} onTrackPlay={handlePlayClick} />
      {/* Listen in this album */}
      <h1>Artists</h1>
      <div>
        {artists.slice(0, 5).map(({ id, name, roles }) => (
          <div key={id} onClick={() => handleNavigateTo({ type: 'artist', id })}>
            <span>{name}</span> <span>({roles.map(r => r).join(', ')})</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Album
