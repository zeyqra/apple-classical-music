import { useParams } from 'react-router-dom'
import api from '../api.js'
import { useActions, useQuery, useStatus } from '../hooks.js'
import AlbumList from '../components/AlbumList.jsx'
import ArtistList from '../components/ArtistList.jsx'

const Work = ({ id: activeId }) => {
  const id = Number(useParams().id) || activeId
  const { data } = useQuery({
    queryKey: ['recording', id],
    queryFn: () => api.recording({ id }),
  })
  const {
    work_title = '',
    albums = [],
    composer: { id: composer_id, name: composer_name } = {},
    composer,
    performers = [],
  } = data || {}

  const { isFavourite } = useStatus()
  const { favourite, unfavourite, navigateTo } = useActions()

  const artists = [
    { ...composer, roles: ['Composer'] },
    ...performers,
  ]

  return (
    <div>
      {/* 录音信息 */}
      <div className="flex">
        <div>
          <div className="text-lg">
            <span>{composer_name}</span>:{' '}
            <span>{work_title}</span>
          </div>
          <div className="text-lg font-semibold">
            {performers.map(pfm => (
              <span key={pfm.id}>{pfm.name} </span>
            ))}
          </div>
        </div>
        {!isFavourite({ id, type: 'recording' }) && (
          <button
            onClick={() => favourite({ id, type: 'recording' })}>
            Favourite
          </button>
        )}
        {!!isFavourite({ id, type: 'recording' }) && (
          <button
            onClick={() =>
              unfavourite({ id, type: 'recording' })
            }>
            Unfavourite
          </button>
        )}
      </div>

      {/* 包含此录音的专辑 */}
      <h1 className="font-semibold">Listen In Albums:</h1>
      <AlbumList list={albums} />

      {/* Listen in this recording */}
      <h1 className="font-semibold">
        Artists In This Recording:
      </h1>
      <ArtistList list={artists} />
    </div>
  )
}

export default Work
