import { useQuery } from '../hooks.js'
import api from '../api.js'
import ListContent from '../components/ListContent.jsx'
import Album from './Album.jsx'

const LibraryAlbums = () => {
  const { data } = useQuery({
    queryKey: ['libraryAlbums'],
    queryFn: api.libraryAlbums,
  })

  const albumList = (data || []).map(a => ({
    id: a.id,
    title: a.title,
    description: a.performers.map(p => p.name).join(', '),
  }))

  return (
    <ListContent
      list={albumList}
      renderContent={({ id }) => <Album id={id} />}
    />
  )
}

export default LibraryAlbums
