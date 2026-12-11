import { useParams } from 'react-router-dom'
import api from '../api.js'
import { useActions, useQuery, useStatus } from '../hooks.js'
import AlbumList from '../components/AlbumList.jsx'
import PlaylistList from '../components/PlaylistList.jsx'
import ArtistList from '../components/ArtistList.jsx'

const Performer = ({ id: activeId }) => {
  const id = Number(useParams().id) || activeId
  const { data } = useQuery({
    queryKey: ['performer', id],
    queryFn: () => api.performer({ id }),
  })

  const {
    name,
    roles = [],
    playlists = [],
    albums = [],
    relatives = [],
    cooperators = [],
  } = data || {}
  const { isFavourite } = useStatus()
  const { favourite, unfavourite } = useActions()

  return (
    <div>
      {/* 主要信息 */}
      <div className="flex">
        <div className="text-lg font-semibold">
          {name} [{roles.join(', ')}]
        </div>
        <div>
          {!isFavourite({ type: 'performer', id }) && (
            <button
              onClick={() =>
                favourite({ type: 'performer', id })
              }>
              Favourite
            </button>
          )}
          {!!isFavourite({ type: 'performer', id }) && (
            <button
              onClick={() =>
                unfavourite({ type: 'performer', id })
              }>
              Unfavourite
            </button>
          )}
        </div>
      </div>

      {/* 歌单 */}
      <div className="font-semibold">Playlists:</div>
      <PlaylistList list={playlists} />

      {/* 专辑 */}
      <div className="font-semibold">Albums:</div>
      <AlbumList list={albums} />

      {/* 演奏者 */}
      <div className="font-semibold">Relative Performers:</div>
      <ArtistList list={relatives} />

      {/* 演奏者 */}
      <div className="font-semibold">Cooperate Performers:</div>
      <ArtistList list={cooperators} />
    </div>
  )
}

export default Performer
