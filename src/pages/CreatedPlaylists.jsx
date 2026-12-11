import api from '../api.js'
import ListContent from '../components/ListContent.jsx'
import { useQuery } from '../hooks.js'
import Playlist from './Playlist.jsx'

const CreatedPlaylists = () => {
  const { data: createdPlaylists } = useQuery({
    queryKey: ['createdPlaylists'],
    queryFn: api.createdPlaylists,
  })

  const playlistList = (createdPlaylists || []).map(a => ({
    id: a.id,
    title: a.title,
  }))

  return (
    <ListContent
      list={playlistList}
      renderContent={({ id }) => <Playlist id={id} />}
    />
  )
}

export default CreatedPlaylists
