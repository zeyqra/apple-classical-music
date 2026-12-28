import { useActions, useStatus } from '../hooks'
import { usePlayer } from '../PlayerContext'
import { tracksGroupByRecording } from '../utils'
import Menu from './Menu'

const TracksGrouped = ({
  tracks: orgTracks,
  hasToAlbum = true,
  hasRemoveTrackFromPlaylist,
}) => {
  const tracksGrouped = tracksGroupByRecording(orgTracks)
  const { addToLibrary, navigateTo } = useActions()
  const { setQueuePlay } = usePlayer()
  const { isInLibrary } = useStatus()
  return (
    <div>
      {tracksGrouped.map(
        ({
          recording: {
            id,
            composer_id,
            composer_name,
            work_id,
            work_title,
            performers,
          },
          tracks,
        }) => {
          return (
            // 录音组
            <div key={tracks[0].id}>
              {/* 录音信息 */}
              <div className="flex">
                <div>
                  <div className="font-semibold">
                    <span
                      onClick={() =>
                        navigateTo({
                          type: 'composer',
                          id: composer_id,
                        })
                      }>
                      {composer_name}
                    </span>
                    :{' '}
                    <span
                      onClick={() =>
                        navigateTo({ type: 'work', id: work_id })
                      }>
                      {work_title}
                    </span>
                  </div>
                  <div className="text-zinc-600">
                    {performers.map(p => (
                      <span
                        onClick={() =>
                          navigateTo({
                            type: 'performer',
                            id: p.id,
                          })
                        }>
                        {p.name}{' '}
                      </span>
                    ))}
                  </div>
                </div>
                <Menu
                  actions={['TOGGLE_FAVOURITE']}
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
                          index: orgTracks.findIndex(
                            tk => tk.id === t.id
                          ),
                          queue: orgTracks,
                        })
                      }>
                      ▶
                    </span>
                    <span>{t.title} </span>
                    {!isInLibrary({
                      id: t.id,
                      type: 'track',
                    }) && (
                      <button
                        onClick={() =>
                          addToLibrary({
                            id: t.id,
                            type: 'track',
                          })
                        }>
                        +
                      </button>
                    )}
                    <Menu
                      actions={[
                        ...(hasRemoveTrackFromPlaylist
                          ? ['REMOVE_FROM_PLAYLIST']
                          : []),
                        'TOGGLE_LIBRARY',
                        'ADD_TO_PLAYLIST',
                        ...(hasToAlbum ? ['TO_ALBUM'] : []),
                        'TO_RECORDING',
                        'TOGGLE_FAVOURITE',
                      ]}
                      target={{ ...t, type: 'track' }}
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
