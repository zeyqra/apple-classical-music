import { useQuery } from '../hooks.js'
import api from '../api.js'
import useStore from '../store.js'
import ListContent from '../components/ListContent.jsx'
import Playlist from './Playlist.jsx'

const FavouritePlaylists = () => {
  const favouritePlaylistIds = useStore(state => state.favouritePlaylistIds)
  const { result } = useQuery({ queryFn: api.favouritePlaylists, deps: [favouritePlaylistIds] })

  const playlistList = (result || []).map(a => ({
    id: a.id,
    title: a.title,
    description: a.user_name,
  }))

  return <ListContent list={playlistList} renderContent={({ id }) => <Playlist id={id} />} />
}

export default FavouritePlaylists
