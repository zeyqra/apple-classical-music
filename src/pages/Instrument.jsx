import { useParams } from 'react-router-dom'
import { useActions, useQuery } from '../hooks'
import api from '../api'
import PlaylistList from '../components/PlaylistList'
import ArtistList from '../components/ArtistList'
import WorkList from '../components/WorkList'
import AlbumList from '../components/AlbumList'

const Instrument = () => {
  const { role } = useParams()
  const { data } = useQuery({
    queryKey: [role],
    queryFn: () => api.instrument({ role }),
  })
  const {
    works = [],
    playlists = [],
    albums = [],
    performers = [],
  } = data || {}
  const { fetchTracksPlay, navigateTo } = useActions()

  return (
    <div>
      {/* 主要信息 */}
      <div className="flex">
        <div className="text-lg font-semibold">{role}</div>
      </div>

      {/* 推荐专辑 */}
      {/* <div className="font-semibold">Recommend Album:</div>
      <div>
        <span
          onClick={() =>
            navigateTo({
              type: 'album',
              id: recommend_album.id,
            })
          }>
          {recommend_album.title}
        </span>
        <button
          onClick={() =>
            fetchTracksPlay({
              type: 'album',
              id: recommend_album.id,
            })
          }>
          {' '}
          ▶
        </button>
      </div> */}

      {/* 歌单 */}
      <div className="font-semibold">Playlists:</div>
      <PlaylistList list={playlists} />

      {/* 演奏者 */}
      <div className="font-semibold">Popular Performers:</div>
      <ArtistList
        list={performers.map(p => ({ ...p, type: 'performer' }))}
      />

      {/* 专辑 */}
      <div className="font-semibold">Albums:</div>
      <AlbumList list={albums} />

      {/* 作品 */}
      <div className="font-semibold">Popular Works:</div>
      <WorkList list={works} />
    </div>
  )
}

export default Instrument
