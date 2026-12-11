import Menu from './Menu'
import { useActions } from '../hooks'

const PlaylistList = ({ list }) => {
  const { fetchTracksPlay, navigateTo } = useActions()

  return (
    <div>
      {list.map(({ id, title }) => (
        <div key={id}>
          <span
            onClick={() => navigateTo({ type: 'playlist', id })}>
            {title}{' '}
          </span>
          <button
            onClick={() =>
              fetchTracksPlay({ type: 'playlist', id })
            }>
            ▶{' '}
          </button>
          <Menu
            actions={[
              'PLAY',
              'ADD_TO_PLAYLIST',
              'TOGGLE_FAVOURITE',
            ]}
            target={{ id, type: 'playlist' }}
          />
        </div>
      ))}
    </div>
  )
}

export default PlaylistList
