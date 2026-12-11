import { useParams } from 'react-router-dom'
import api from '../api.js'
import Menu from '../components/Menu.jsx'
import TracksGrouped from '../components/TracksGrouped.jsx'
import ArtistList from '../components/ArtistList.jsx'
import { useActions, useQuery, useStatus } from '../hooks.js'
import { usePlayer } from '../PlayerContext.jsx'

const Album = ({ id: activeId }) => {
  const id = Number(useParams().id) || activeId
  const { data: album } = useQuery({
    queryFn: () => api.album({ id }),
    queryKey: ['album', id],
  })

  const {
    tracks = [],
    title = '',
    performers = [],
    composers = [],
  } = album || {}
  const { setQueuePlay } = usePlayer()
  const { isInLibrary } = useStatus()
  const { addToLibrary, navigateTo } = useActions()

  const handlePlayClick = ({ index }) => {
    setQueuePlay({ queue: tracks, index })
  }

  const artists = composers
    .map(c => ({ ...c, roles: ['Composer'] }))
    .concat(performers)

  return (
    <div>
      {/* 专辑信息 */}
      <div className="flex">
        <div>
          <div className="text-lg font-semibold">{title}</div>
          <div className="text-lg">
            {performers.map(p => p.name).join(' / ')}
          </div>
          <button onClick={() => handlePlayClick({ index: 0 })}>
            ▶{' '}
          </button>
          {!isInLibrary({ id, type: 'album' }) && (
            <button
              onClick={() =>
                addToLibrary({ id, type: 'album' })
              }>
              +{' '}
            </button>
          )}
          <Menu
            actions={[
              'TOGGLE_LIBRARY',
              'ADD_TO_PLAYLIST',
              'TOGGLE_FAVOURITE',
            ]}
            target={{ ...album, type: 'album' }}
          />
        </div>
      </div>
      {/* 专辑曲目 */}
      <TracksGrouped tracks={tracks} hasToAlbum={false} />
      {/* Listen in this album */}
      <h1 className="font-semibold">Artists In Album:</h1>
      <div>
        <ArtistList list={artists.slice(0, 5)} />
      </div>
    </div>
  )
}

export default Album
