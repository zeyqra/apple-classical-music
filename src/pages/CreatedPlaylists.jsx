import useStore from '../store.js'
import ListContent from '../components/ListContent.jsx'
import Playlist from './Playlist.jsx'

const CreatedPlaylists = () => {
  const createdPlaylists = useStore(state => state.createdPlaylists)

  const playlistList = (createdPlaylists || []).map(a => ({
    id: a.id,
    title: a.title,
  }))

  return <ListContent list={playlistList} renderContent={({ id }) => <Playlist id={id} />} />
}

export default CreatedPlaylists
