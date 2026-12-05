import { useQuery } from '../hooks.js'
import api from '../api.js'
import useStore from '../store.js'
import ListContent from '../components/ListContent.jsx'
import Album from './Album.jsx'

const LibraryAlbums = () => {
  const libraryAlbumIds = useStore(state => state.libraryAlbumIds)
  const { result } = useQuery({ queryFn: api.libraryAlbums, deps: [libraryAlbumIds] })

  const albumList = (result || []).map(a => ({
    id: a.id,
    title: a.title,
    description: a.performers.map(p => p.name).join(', '),
  }))

  return <ListContent list={albumList} renderContent={({ id }) => <Album id={id} />} />
}

export default LibraryAlbums
