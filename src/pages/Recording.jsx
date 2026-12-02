import { useParams } from 'react-router-dom'
import api from '../api.js'
import { useActions, useQuery, useStatus } from '../hooks.js'

const Work = () => {
  const id = Number(useParams().id)
  const { result } = useQuery({ queryFn: api.recording, params: { id } })
  const {
    work_title = '',
    albums = [],
    composer: { id: composer_id, name: composer_name } = {},
    composer,
    performers = [],
  } = result || {}

  const { isFavourite } = useStatus()
  const { handleFavourite, handleUnfavourite, handleNavigateTo } = useActions()

  const artists = [{ ...composer, roles: ['Composer'] }, ...performers]

  return (
    <div>
      {/* 录音信息 */}
      <div className="flex">
        <div>
          <div>
            <span>{composer_name}</span>: <span>{work_title}</span>
          </div>
          <div>
            {performers.map(pfm => (
              <span key={pfm.id}>{pfm.name} </span>
            ))}
          </div>
        </div>
        {!isFavourite({ id, type: 'recording' }) && (
          <button onClick={() => handleFavourite({ id, type: 'recording' })}>Favourite</button>
        )}
        {!!isFavourite({ id, type: 'recording' }) && (
          <button onClick={() => handleUnfavourite({ id, type: 'recording' })}>Unfavourite</button>
        )}
      </div>

      {/* 热门录音 */}
      <h1>Albums</h1>
      <div>
        {albums.map(({ id, title, track_count }) => (
          <div key={id} onClick={() => handleNavigateTo({ type: 'album', id })}>
            {title} [track_count: {track_count}]
          </div>
        ))}
      </div>

      {/* Listen in this recording */}
      <h1>Artists</h1>
      <div>
        {artists.slice(0, 5).map(({ id, name, roles }) => (
          <div
            key={id}
            onClick={() =>
              handleNavigateTo({ type: roles[0] === 'Composer' ? 'composer' : 'performer', id })
            }>
            <span>{name}</span> <span>({roles.map(r => r).join(', ')})</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Work
