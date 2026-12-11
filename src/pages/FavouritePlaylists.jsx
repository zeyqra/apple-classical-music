import { useQuery } from '../hooks.js'
import api from '../api.js'
import ListContent from '../components/ListContent.jsx'
import Playlist from './Playlist.jsx'

const FavouritePlaylists = () => {
  const { data } = useQuery({
    queryKey: ['favouritePlaylists'],
    queryFn: api.favouritePlaylists,
  })

  const playlistList = (data || []).map(a => ({
    id: a.id,
    title: a.title,
    description: a.user_name,
  }))

  return (
    <ListContent
      list={playlistList}
      renderContent={({ id }) => <Playlist id={id} />}
    />
  )
}

export default FavouritePlaylists
