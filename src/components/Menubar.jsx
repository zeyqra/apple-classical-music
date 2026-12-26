import { NavLink } from 'react-router-dom'
import SearchInput from './SearchInput'
import { useQuery } from '../hooks'
import api from '../api'

const Menubar = () => {
  const { data: me } = useQuery({
    queryKey: ['me'],
    queryFn: api.me,
  })

  return (
    <div className="flex flex-col h-full">
      {/* logo、搜索 */}
      <div className="sticky top-0">
        <h1>Apple Music Classical </h1>
        <SearchInput />
      </div>
      {/* 首页、浏览、 */}
      <div className="overflow-y-auto">
        <div className="flex flex-col">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/browse">Browse</NavLink>
        </div>
        {!!me && (
          <>
            {/* 资料库 */}
            <div>
              <div className="text-zinc-400">Library</div>
              <div className="flex flex-col">
                <NavLink to="library/albums">Album</NavLink>
                <NavLink to="library/tracks">Tracks</NavLink>
              </div>
            </div>
            {/* 收藏 */}
            <div>
              <div className="text-zinc-400">Favourite</div>
              <div className="flex flex-col">
                <NavLink to="favourite/albums">Album</NavLink>
                <NavLink to="favourite/playlists">
                  Playlists
                </NavLink>
                <NavLink to="favourite/tracks">Tracks</NavLink>
                <NavLink to="favourite/performers">
                  Performers
                </NavLink>
                <NavLink to="favourite/recordings">
                  Recordings
                </NavLink>
                <NavLink to="favourite/works">Works</NavLink>
                <NavLink to="favourite/composers">
                  Composers
                </NavLink>
              </div>
            </div>
            {/* 创建的播放列表 */}
            <div className="mt-4">
              <NavLink to="/create/playlists">
                Playlists Created
              </NavLink>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Menubar
