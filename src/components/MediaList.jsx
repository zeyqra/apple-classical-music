import Menu from './Menu'
import { useActions } from '../hooks'

const MediaList = ({ list }) => {
  const { fetchTracksPlay, navigateTo } = useActions()

  return (
    <div>
      {list.map(({ id, type, title }) => (
        <div key={id + '-' + type}>
          <span
            onClick={() => navigateTo({ type: type, id: id })}>
            {title}{' '}
          </span>
          <button onClick={() => fetchTracksPlay({ id, type })}>
            ▶{' '}
          </button>
          <Menu
            actions={[
              'PLAY',
              ...(type === 'album' ? ['TOGGLE_LIBRARY'] : []),
              'ADD_TO_PLAYLIST',
              'TOGGLE_FAVOURITE',
            ]}
            target={{ id, type }}
          />
        </div>
      ))}
    </div>
  )
}

export default MediaList
