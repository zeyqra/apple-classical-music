import { useQuery } from '../hooks.js'
import api from '../api.js'
import useStore from '../store.js'
import ListContent from '../components/ListContent.jsx'
import Album from './Album.jsx'

const FavouriteAlbums = () => {
  const favouriteAlbumIds = useStore(state => state.favouriteAlbumIds)
  const { data } = useQuery({ queryFn: api.favouriteAlbums, deps: [favouriteAlbumIds] })

  const albumList = (data || []).map(a => ({
    id: a.id,
    title: a.title,
    description: a.performers.map(p => p.name).join(', '),
  }))

  return <ListContent list={albumList} renderContent={({ id }) => <Album id={id} />} />
}

export default FavouriteAlbums
