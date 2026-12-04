import { useQuery } from '../hooks.js'
import api from '../api.js'
import useStore from '../store.js'
import { useEffect } from 'react'
import ListContent from '../components/ListContent.jsx'
import Album from './Album.jsx'

const LibraryAlbums = () => {
  const { result, refetch } = useQuery({ queryFn: api.libraryAlbums })
  const libraryAlbumIds = useStore(state => state.libraryAlbumIds)

  useEffect(() => {
    refetch()
  }, [libraryAlbumIds])

  const albumList = (result || []).map(a => ({
    id: a.id,
    title: a.title,
    description: a.performers.map(p => p.name).join(', '),
  }))

  return (
    // <div className="h-screen w-full overflow-hidden flex">
    //   {/* 列表 */}
    //   <div className="w-65">
    //     <VerticalList list={albumList} onItemClick={({ id }) => setActiveId(id)} />
    //   </div>

    //   {/* 内容 */}
    //   <div className="w-[calc(100%-16.25rem)] flex flex-col">
    //     <Album id={activeId} />
    //   </div>
    // </div>
    <ListContent list={albumList} renderContent={({ id }) => <Album id={id} />} />
  )
}

export default LibraryAlbums
