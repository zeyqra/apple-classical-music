import { NavLink } from 'react-router-dom'
import SearchInput from './SearchInput'
import { useQuery } from '../hooks'
import api from '../api'
import {
  AppleLogoIcon,
  BookOpenTextIcon,
  CheckerboardIcon,
  DiscIcon,
  FilmReelIcon,
  HouseIcon,
  MicrophoneStageIcon,
  MusicNoteIcon,
  PencilSimpleLineIcon,
  PlaylistIcon,
} from '@phosphor-icons/react'

const Menubar = () => {
  const { data: me } = useQuery({
    queryKey: ['me'],
    queryFn: api.me,
  })

  const navLinkClassName = isActive =>
    `px-1.5 py-1.5 rounded-md flex items-center gap-2 ${isActive ? 'bg-zinc-200' : ''}`

  return (
    <div className="flex flex-col h-full bg-zinc-50 border-r border-zinc-300">
      {/* logo、搜索 */}
      <div className="sticky top-0 p-6 pb-0">
        <h1 className="text-2xl font-bold mb-6 flex items-center">
          <AppleLogoIcon weight="fill" size={20} />
          Music Classical
        </h1>
        <SearchInput />
      </div>
      {/* 首页、浏览、 */}
      <div className="overflow-y-auto p-6">
        <div className="flex flex-col mb-6">
          <NavLink
            className={({ isActive }) =>
              navLinkClassName(isActive)
            }
            to="/">
            <HouseIcon size={20} color="#007aff" />
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              navLinkClassName(isActive)
            }
            to="/browse">
            <CheckerboardIcon size={20} color="#007aff" />
            Browse
          </NavLink>
        </div>
        {!!me && (
          <>
            {/* 资料库 */}
            <div className="mb-6">
              <div className="text-zinc-500 text-sm font-semibold">
                Library
              </div>
              <div className="flex flex-col">
                <NavLink
                  className={({ isActive }) =>
                    navLinkClassName(isActive)
                  }
                  to="library/albums">
                  <DiscIcon size={20} color="#007aff" />
                  Albums
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    navLinkClassName(isActive)
                  }
                  to="library/tracks">
                  <MusicNoteIcon size={20} color="#007aff" />
                  Tracks
                </NavLink>
              </div>
            </div>
            {/* 收藏 */}
            <div className="mb-6">
              <div className="text-zinc-500 text-sm font-semibold">
                Favourite
              </div>
              <div className="flex flex-col">
                <NavLink
                  className={({ isActive }) =>
                    navLinkClassName(isActive)
                  }
                  to="favourite/albums">
                  <DiscIcon size={20} color="#007aff" />
                  Albums
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    navLinkClassName(isActive)
                  }
                  to="favourite/playlists">
                  <PlaylistIcon size={20} color="#007aff" />
                  Playlists
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    navLinkClassName(isActive)
                  }
                  to="favourite/tracks">
                  <MusicNoteIcon size={20} color="#007aff" />
                  Tracks
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    navLinkClassName(isActive)
                  }
                  to="favourite/performers">
                  <MicrophoneStageIcon
                    size={20}
                    color="#007aff"
                  />
                  Performers
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    navLinkClassName(isActive)
                  }
                  to="favourite/recordings">
                  <FilmReelIcon size={20} color="#007aff" />
                  Recordings
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    navLinkClassName(isActive)
                  }
                  to="favourite/works">
                  <BookOpenTextIcon size={20} color="#007aff" />
                  Works
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    navLinkClassName(isActive)
                  }
                  to="favourite/composers">
                  <PencilSimpleLineIcon
                    size={20}
                    color="#007aff"
                  />
                  Composers
                </NavLink>
              </div>
            </div>
            {/* 创建的播放列表 */}
            <div>
              <NavLink
                className={({ isActive }) =>
                  navLinkClassName(isActive)
                }
                to="/create/playlists">
                <PlaylistIcon size={20} color="#007aff" />
                Created Playlists
              </NavLink>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Menubar
