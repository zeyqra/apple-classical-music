import useStore from '../store.js'
import ProgressBar from './ProgressBar'
import VolBar from './VolBar'
import { usePlayer } from '../PlayerContext.jsx'
import Controller from './Controller'
import Dialog from './Dialog.jsx'
import { useState } from 'react'
import api from '../api.js'
import { useQuery } from '../hooks.js'
import { queryClient } from '../QueryClient.js'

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

  return (
    <div className="flex justify-between border-b border-zinc-500">
      {/* 按钮 */}
      <Controller {...controller} />

      {/* 音乐封面、标题、进度条等 */}
      <div className="flex w-[40%]">
        {/* 封面 */}
        {/* <div className="relative w-10 h-10" onClick={handleCoverClick}>
          <Cover track={track} />
        </div> */}

        <div className={`flex-1 flex flex-col text-xs`}>
          {track ? (
            <>
              {/* 音乐标题、艺术家、收藏按钮等 */}
              <div className="relative flex flex-col items-center whitespace-nowrap text-ellipsis">
                <div>
                  {track.work_title} - {track.title}
                </div>
                {/* <div>
                  {Object.entries(track.performers)
                    .filter(([_, pfs]) => pfs.length >= 1)
                    .map(([role, pfs]) => pfs.map(pf => pf.name).join(' / '))
                    .join(' / ')}
                </div> */}
              </div>

              {/* 进度条 */}
              <ProgressBar {...progress} />
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              APPLE MUSIC CLASSICAL
            </div>
          )}
        </div>
      </div>

      {/* volume control */}
      <VolBar {...volumn} />

      {/* lyric queue*/}
      <button onClick={handleInfoClick}>INFO</button>
      <button onClick={handleQueueClick}>QEN</button>
      {/* login userInfo */}
      {!me && (
        <button onClick={() => setIsLoginOpen(true)}>
          Login
        </button>
      )}
      {!!me && (
        <div>
          <span>{me.name}</span>
          <button onClick={handleLogoutClick}>Logout</button>
        </div>
      )}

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
