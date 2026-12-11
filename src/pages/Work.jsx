import { useParams } from 'react-router-dom'
import api from '../api.js'
import { useActions, useQuery, useStatus } from '../hooks.js'
import RecordingList from '../components/RecordingList.jsx'
import WorkList from '../components/WorkList.jsx'

const Work = ({ id: activeId }) => {
  const id = Number(useParams().id) || activeId
  const { data } = useQuery({
    queryKey: ['work', id],
    queryFn: () => api.work({ id }),
  })
  const {
    title = '',
    composer_id,
    composer_name = '',
    recommend_album = {},
    recordings = [],
    relatives = [],
  } = data || {}

  const { isFavourite } = useStatus()
  const { favourite, unfavourite, fetchTracksPlay, navigateTo } =
    useActions()

  return (
    <div>
      {/* 作品信息 */}
      <div className="flex">
        <div className="text-lg font-semibold">
          <span
            onClick={() =>
              navigateTo({ type: 'composer', id: composer_id })
            }>
            {composer_name}
          </span>
          : <span>{title}</span>
        </div>
        {!isFavourite({ id, type: 'work' }) && (
          <button
            onClick={() => favourite({ id, type: 'work' })}>
            Favourite
          </button>
        )}
        {!!isFavourite({ id, type: 'work' }) && (
          <button
            onClick={() => unfavourite({ id, type: 'work' })}>
            Unfavourite
          </button>
        )}
      </div>
      {/* 推荐专辑 */}
      <h1 className="font-semibold">Recommende Album:</h1>
      <div className="flex">
        <div
          onClick={() =>
            navigateTo({ type: 'album', id: recommend_album.id })
          }>
          {recommend_album.title}
        </div>
        <button
          onClick={() =>
            fetchTracksPlay({
              type: 'album',
              id: recommend_album.id,
            })
          }>
          ▶
        </button>
      </div>

      {/* 热门录音 */}
      <h1 className="font-semibold">Popular Recordings:</h1>
      <RecordingList list={recordings} />

      {/* 相关作品 */}
      <h1 className="font-semibold">Relative Wroks:</h1>
      <WorkList list={relatives} />
    </div>
  )
}

export default Work
