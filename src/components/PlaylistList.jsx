import Menu from './Menu'
import { useActions } from '../hooks'

const PlaylistList = ({ list }) => {
  const { handleFetchTracksPlay, handleNavigateTo } = useActions()

  return (
    <div>
      {list.map(({ id, title }) => (
        <div key={id}>
          <span onClick={() => handleNavigateTo({ type: 'playlist', id })}>{title} </span>
          <button onClick={() => handleFetchTracksPlay({ type: 'playlist', id })}>▶ </button>
          <Menu actions={['PLAY', 'PLAYLIST', 'FAVOURITE']} target={{ id, type: 'playlist' }} />
        </div>
      ))}
    </div>
  )
}

export default PlaylistList
