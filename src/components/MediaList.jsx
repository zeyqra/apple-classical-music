import Menu from './Menu'
import { useActions } from '../hooks'

const MediaList = ({ list }) => {
  const { handleFetchTracksPlay, handleNavigateTo } = useActions()

  return (
    <div>
      {list.map(({ id, type, title }) => (
        <div key={id + '-' + type}>
          <span onClick={() => handleNavigateTo({ type: type, id: id })}>{title} </span>
          <button onClick={() => handleFetchTracksPlay({ id, type })}>▶ </button>
          <Menu
            actions={['PLAY', ...(type === 'album' ? ['LIBRARY'] : []), 'PLAYLIST', 'FAVOURITE']}
            target={{ id, type }}
          />
        </div>
      ))}
    </div>
  )
}

export default MediaList
