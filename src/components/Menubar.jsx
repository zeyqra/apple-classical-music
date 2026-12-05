import { NavLink } from 'react-router-dom'

const Menubar = () => {
  return (
    <div className="flex flex-col h-full">
      {/* logo + 搜索栏 */}
      <div className="sticky top-0">
        <h1>Apple Music Classical </h1>
      </div>
      <div className="overflow-y-auto">
        <div className="flex flex-col">
          <NavLink to="/">Home</NavLink>
        </div>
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
            <NavLink to="favourite/playlists">Playlists</NavLink>
            <NavLink to="favourite/tracks">Tracks</NavLink>
            <NavLink to="favourite/performers">Performers</NavLink>
            <NavLink to="favourite/recordings">Recordings</NavLink>
            <NavLink to="favourite/works">Works</NavLink>
            <NavLink to="favourite/composers">Composers</NavLink>
          </div>
        </div>
        {/* 创建的播放列表 */}
        {/* <div className="mt-4">
          <div>
            <NavLink to="/playlists">创建的播放列表</NavLink>
          </div>
        </div> */}
      </div>
    </div>
  )
}

export default Menubar
