import { useParams } from 'react-router-dom'
import api from '../api.js'
import { useActions, useQuery, useStatus } from '../hooks.js'

const Performer = () => {
  const id = Number(useParams().id)
  const { result } = useQuery({ queryFn: api.performer, params: { id } })

  const {
    name,
    roles = [],
    playlists = [],
    albums = [],
    relatives = [],
    cooperators = [],
  } = result || {}
  const { isFavourite } = useStatus()
  const { handleFavourite, handleUnfavourite } = useActions()

  return (
    <div>
      {/* 主要信息 */}
      <div className="flex">
        <div>
          {name} ({roles.join(', ')})
        </div>
        <div>
          {!isFavourite({ type: 'performer', id }) && (
            <button onClick={() => handleFavourite({ type: 'performer', id })}>Favourite</button>
          )}
          {!!isFavourite({ type: 'performer', id }) && (
            <button onClick={() => handleUnfavourite({ type: 'performer', id })}>
              Unfavourite
            </button>
          )}
        </div>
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

      {/* 演奏者 */}
      <div>Relative Performers:</div>
      <div>
        {relatives.map(r => (
          <div key={r.id}>
            {r.name} ({r.roles?.join(', ')})
          </div>
        ))}
      </div>

      {/* 演奏者 */}
      <div>Cooperate Performers:</div>
      <div>
        {cooperators.map(c => (
          <div key={c.id}>
            {c.name} ({c.roles?.join(', ')})
          </div>
        ))}
      </div>
    </div>
  )
}

export default Performer
