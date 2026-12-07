import { useActions, useStatus } from '../hooks'
import { usePlayer } from '../PlayerContext'
import { tracksGroupByRecording } from '../utils'
import Menu from './Menu'

const TracksGrouped = ({
  tracks: orgTracks,
  hasToAlbum = true,
  hasRemoveTrackFromPlaylist,
  onRemoveTrackFromPlaylist,
}) => {
  const tracksGrouped = tracksGroupByRecording(orgTracks)
  const { handleAddToLibrary, handleNavigateTo } = useActions()
  const { setQueuePlay } = usePlayer()
  const { isInLibrary } = useStatus()
  return (
    <div>
      {tracksGrouped.map(
        ({
          recording: { id, composer_id, composer_name, work_id, work_title, performers },
          tracks,
        }) => {
          return (
            // 录音组
            <div key={tracks[0].id}>
              {/* 录音信息 */}
              <div className="flex">
                <div>
                  <div className="font-semibold">
                    <span onClick={() => handleNavigateTo({ type: 'composer', id: composer_id })}>
                      {composer_name}
                    </span>
                    :{' '}
                    <span onClick={() => handleNavigateTo({ type: 'work', id: work_id })}>
                      {work_title}
                    </span>
                  </div>
                  <div className="text-zinc-600">{performers.map(p => p.name).join(' / ')}</div>
                </div>
                <Menu
                  actions={['FAVOURITE']}
                  target={{
                    id,
                    composer_id,
                    composer_name,
                    work_id,
                    work_title,
                    performers,
                    type: 'recording',
                  }}
                />
              </div>

              {/* 曲目组 */}
              <div>
                {tracks.map(t => (
                  <div key={t.id}>
                    <span
                      onClick={() =>
                        setQueuePlay({
                          index: orgTracks.findIndex(tk => tk.id === t.id),
                          queue: orgTracks,
                        })
                      }>
                      ▶
                    </span>
                    <span>{t.title} </span>
                    {!isInLibrary({ id: t.id, type: 'track' }) && (
                      <button onClick={() => handleAddToLibrary({ id: t.id, type: 'track' })}>
                        +
                      </button>
                    )}
                    <Menu
                      actions={[
                        ...(hasRemoveTrackFromPlaylist ? ['REMOVE_FROM_PLAYLIST'] : []),
                        'LIBRARY',
                        'PLAYLIST',
                        ...(hasToAlbum ? ['TO_ALBUM'] : []),
                        'TO_RECORDING',
                        'FAVOURITE',
                      ]}
                      target={{ ...t, type: 'track' }}
                      onRemoveTrackFromPlaylist={() => onRemoveTrackFromPlaylist({ id: t.id })}
                    />
                  </div>
                ))}
              </div>
            </div>
          )
        }
      )}
    </div>
  )
}

export default TracksGrouped
