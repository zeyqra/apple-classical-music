import { useParams } from 'react-router-dom'
import api from '../api.js'
import { useActions, useQuery, useStatus } from '../hooks.js'

const Composer = () => {
  const id = Number(useParams().id)
  const { result } = useQuery({ queryFn: api.composer, params: { id } })

  const {
    name,
    recommend_album = {},
    works = [],
    playlists = [],
    albums = [],
    relatives = [],
  } = result || {}
  const { isFavourite } = useStatus()
  const { handleFavourite, handleUnfavourite, handleFetchTracksPlay, handleNavigateTo } =
    useActions()

  return (
    <div>
      {/* 主要信息 */}
      <div className="flex">
        <div>{name}</div>
        <div>
          {!isFavourite({ type: 'composer', id }) && (
            <button onClick={() => handleFavourite({ type: 'Composer', id })}>Favourite</button>
          )}
          {!!isFavourite({ type: 'composer', id }) && (
            <button onClick={() => handleUnfavourite({ type: 'Composer', id })}>Unfavourite</button>
          )}
        </div>
      </div>

      {/* 推荐专辑 */}
      <div>Recommend Album:</div>
      <div>
        <span onClick={() => handleNavigateTo({ type: 'album', id: recommend_album.id })}>
          {recommend_album.title}
        </span>
        <button onClick={() => handleFetchTracksPlay({ type: 'album', id: recommend_album.id })}>
          {' '}
          ▶
        </button>
      </div>

      {/* 作品 */}
      <div>Works:</div>
      <div>
        {works.map(w => (
          <div key={w.id} onClick={() => handleNavigateTo({ type: 'work', id: w.id })}>
            {w.title} ({w.reocrding_count})
          </div>
        ))}
      </div>

      {/* 歌单 */}
      <div>Playlists:</div>
      <div>
        {playlists.map(p => (
          <div key={p.id}>{p.title}</div>
        ))}
      </div>

      {/* 专辑 */}
      <div>Albums:</div>
      <div>
        {albums.map(a => (
          <div key={a.id}>{a.title}</div>
        ))}
      </div>

      {/* 作曲家 */}
      <div>Composers:</div>
      <div>
        {relatives.map(r => (
          <div key={r.id}>{r.name}</div>
        ))}
      </div>
    </div>
  )
}

export default Composer
