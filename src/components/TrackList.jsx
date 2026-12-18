import { useActions } from '../hooks'
import { usePlayer } from '../PlayerContext'
import Menu from './Menu'

const TrackList = ({ list }) => {
  const { navigateTo } = useActions()
  const { setQueuePlay } = usePlayer()

  return (
    <div>
      {list.map(t => (
        <div key={t.id}>
          <span
            onClick={() =>
              navigateTo({ type: 'work', id: t.work_id })
            }>
            {t.composer_name}: {t.work_title}
          </span>
          <span>{t.title}</span>
          <span>
            [{t.performers.map(p => p.name).join(', ')}]
          </span>
          <Menu
            actions={[
              'TOGGLE_LIBRARY',
              'ADD_TO_PLAYLIST',
              'NAVIAGTE_TO_ALBUM',
              'NAVIAGTE_TO_RECORDING',
              'TOGGLE_FAVOURITE',
            ]}
            target={{ ...t, type: 'track' }}
          />
          <button onClick={() => setQueuePlay({ queue: [t] })}>
            ▶
          </button>
        </div>
      ))}
    </div>
  )
}

export default TrackList
