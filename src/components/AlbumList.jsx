import Menu from './Menu'
import { useActions } from '../hooks'

const AlbumList = ({ list }) => {
  const { handleFetchTracksPlay, handleNavigateTo } = useActions()

  return (
    <div>
      {list.map(({ id, title, performers = [] }) => (
        <div key={id}>
          <span onClick={() => handleNavigateTo({ type: 'album', id })}>
            {title} ({performers.map(p => p.name).join(', ')})
          </span>
          <button onClick={() => handleFetchTracksPlay({ type: 'album', id })}>▶ </button>
          <Menu
            actions={['PLAY', 'LIBRARY', 'PLAYLIST', 'FAVOURITE']}
            target={{ id, type: 'album' }}
          />
        </div>
      ))}
    </div>
  )
}

export default AlbumList
