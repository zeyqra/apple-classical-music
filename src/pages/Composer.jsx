import { useParams } from 'react-router-dom'
import api from '../api.js'
import { useActions, useQuery, useStatus } from '../hooks.js'
import WorkList from '../components/WorkList.jsx'
import AlbumList from '../components/AlbumList.jsx'
import PlaylistList from '../components/PlaylistList.jsx'
import ArtistList from '../components/ArtistList.jsx'

const Composer = ({ id: activeId }) => {
  const id = Number(useParams().id) || activeId
  const { result } = useQuery({
    queryFn: () => api.composer({ id }),
    queryKey: ['composer', id],
  })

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
        <div className="text-lg font-semibold">{name}</div>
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
      <div className="font-semibold">Recommend Album:</div>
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
      <div className="font-semibold">Popular Works:</div>
      <WorkList list={works} />

      {/* 歌单 */}
      <div className="font-semibold">Playlists:</div>
      <PlaylistList list={playlists} />

      {/* 专辑 */}
      <div className="font-semibold">Albums:</div>
      <AlbumList list={albums} />

      {/* 作曲家 */}
      <div className="font-semibold">Relative Composers:</div>
      <ArtistList list={relatives} />
    </div>
  )
}

export default Composer
