import Menu from './Menu'
import { useActions } from '../hooks'

const AlbumList = ({ list }) => {
  const { fetchTracksPlay, navigateTo } = useActions()

  return (
    <div>
      {list.map(({ id, title, performers, track_count }) => (
        <div key={id}>
          <span
            onClick={() => navigateTo({ type: 'album', id })}>
            {title}{' '}
            {performers?.length
              ? `[${performers.map(p => p.name).join(', ')}]`
              : null}
            {track_count ? `[${track_count}]` : null}
          </span>
          <button
            onClick={() =>
              fetchTracksPlay({ type: 'album', id })
            }>
            ▶{' '}
          </button>
          <Menu
            actions={[
              'PLAY',
              'TOGGLE_LIBRARY',
              'ADD_TO_PLAYLIST',
              'TOGGLE_FAVOURITE',
            ]}
            target={{ id, type: 'album' }}
          />
        </div>
      ))}
    </div>
  )
}

export default AlbumList
