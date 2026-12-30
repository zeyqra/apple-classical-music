import useStore from '../store.js'
import ProgressBar from './ProgressBar'
import VolBar from './VolBar'
import { usePlayer } from '../PlayerContext.jsx'
import Controller from './Controller'
import Dialog from './Dialog.jsx'
import { useState } from 'react'
import api from '../api.js'
import { useActions, useQuery, useStatus } from '../hooks.js'
import { queryClient } from '../QueryClient.js'
import Cover from './Cover.jsx'
import Menu from './Menu.jsx'
import {
  AppleLogoIcon,
  ArrowsOutSimpleIcon,
  InfoIcon,
  ListBulletsIcon,
  StarIcon,
  UserCircleIcon,
} from '@phosphor-icons/react'
import { Link } from 'react-router-dom'

const Header = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  const { data: me } = useQuery({
    queryKey: ['me'],
    queryFn: api.me,
  })

  const { controller, track, progress, volumn } = usePlayer()

  const setIsSbOpen = useStore(state => state.setIsSbOpen)
  const sbType = useStore(state => state.sbType)
  const setSbType = useStore(state => state.setSbType)
  const isSbOpen = useStore(state => state.isSbOpen)
  const handleQueueClick = () => {
    if (!isSbOpen) setIsSbOpen(true)
    if (isSbOpen && sbType === 'queue') setIsSbOpen(false)
    setSbType('queue')
  }
  const handleInfoClick = () => {
    if (!isSbOpen) setIsSbOpen(true)
    if (isSbOpen && sbType === 'info') setIsSbOpen(false)
    setSbType('info')
  }

  const handleLoginSubmit = async () => {
    if (!loginEmail.trim() || !loginPassword.trim()) return
    const me = await api.login({
      email: loginEmail,
      password: loginPassword,
    })
    queryClient.setQueryData({ queryKey: ['me'], updater: me })
  }

  const handleLogoutClick = async () => {
    await api.logout()
    queryClient.setQueryData({ queryKey: ['me'], updater: null })
    queryClient.resetQuery(['relations'])
    queryClient.resetQuery(['CreatedPlaylists'])
    queryClient.resetQuery(['favouriteAlbums'])
    queryClient.resetQuery(['favouriteComposers'])
    queryClient.resetQuery(['favouritePerformers'])
    queryClient.resetQuery(['favouritePlaylists'])
    queryClient.resetQuery(['favouriteRecordings'])
    queryClient.resetQuery(['favouriteTracks'])
    queryClient.resetQuery(['favouriteWorks'])
    queryClient.resetQuery(['libraryAlbums'])
    queryClient.resetQuery(['libraryTracks'])
  }

  const handleCoverClick = () => {}

  const { isFavourite } = useStatus()
  const { favourite, unfavourite } = useActions()

  return (
    <div className="flex justify-between items-center border-b border-zinc-300 h-full">
      <div className="w-[30%] flex justify-center">
        {/* 按钮 */}
        <Controller {...controller} />
      </div>

      {/* 播放器信息容器 */}
      <div className="relative flex w-[40%] h-11 border border-zinc-300 overflow-hidden">
        {/* 封面 */}
        <div className="relative w-11 h-11 outline outline-zinc-300 group shrink-0">
          <Cover track={track} />
          <div
            className="absolute inset-0 group-hover:opacity-100 opacity-0 bg-black/30 flex items-center justify-center cursor-pointer"
            onClick={handleCoverClick}>
            <ArrowsOutSimpleIcon color="white" size={26} />
          </div>
        </div>

        {/* 音乐标题、艺术家、进度条等 */}
        <div className={`flex-1 flex flex-col text-xs group`}>
          {track ? (
            <div>
              {/* 收藏及菜单 */}
              <div className="absolute top-0.5 right-0.5 gap-1 flex items-center z-10">
                {isFavourite({
                  type: 'track',
                  id: track.id,
                }) ? (
                  <button
                    onClick={() =>
                      unfavourite({
                        type: 'track',
                        id: track.id,
                      })
                    }>
                    <StarIcon weight="fill" size={12} />
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      favourite({
                        type: 'track',
                        id: track.id,
                      })
                    }>
                    <StarIcon size={12} />
                  </button>
                )}
                <Menu
                  actions={[
                    'TOGGLE_LIBRARY',
                    'ADD_TO_PLAYLIST',
                    'TO_ALBUM',
                    'TO_RECORDING',
                    'TOGGLE_FAVOURITE',
                  ]}
                  target={{ ...track, type: 'track' }}
                />
              </div>

              {/* 音乐标题、艺术家 */}
              <div className="relative flex flex-col items-center  mask-[linear-gradient(to_right,transparent,black_22%,black_78%,transparent)]">
                <div className="font-semibold line-clamp-1">
                  <Link>{track.composer_name}</Link>:{' '}
                  <Link>{track.work_title}</Link>
                </div>
                <div className="line-clamp-1">
                  {track.title} -{' '}
                  {track.performers.map((pfm, idx) => (
                    <>
                      {!!idx && '、'}
                      <Link>{pfm.name}</Link>
                    </>
                  ))}
                </div>
              </div>

              {/* 进度条 */}
              <ProgressBar {...progress} />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <AppleLogoIcon weight="fill" size={22} />
            </div>
          )}
        </div>
      </div>

      <div className="w-[30%] flex items-center">
        {/* volume control */}
        <div className="flex-1 items-center flex justify-center">
          <VolBar {...volumn} />
        </div>

        <div className="flex items-center gap-4 mr-16">
          {/* lyric queue*/}
          <button onClick={handleInfoClick}>
            <InfoIcon size={20} />
          </button>
          <button onClick={handleQueueClick}>
            <ListBulletsIcon size={20} />
          </button>
          {/* login userInfo */}
          {!me && (
            <button onClick={() => setIsLoginOpen(true)}>
              Login
            </button>
          )}
          {/* <button onClick={handleLogoutClick}>Logout</button> */}
          {!!me && (
            <button>
              <UserCircleIcon weight="fill" size={28} />
            </button>
          )}
        </div>
      </div>

      {/* 登录弹窗 */}
      <Dialog isOpen={isLoginOpen}>
        <div className="flex flex-col">
          <button onClick={() => setIsLoginOpen(false)}>
            ❎
          </button>
          <input
            type="email"
            placeholder="email"
            value={loginEmail}
            onChange={e => setLoginEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="password"
            value={loginPassword}
            onChange={e => setLoginPassword(e.target.value)}
          />
          <button onClick={handleLoginSubmit}>Continue</button>
        </div>
      </Dialog>
    </div>
  )
}

export default Header
