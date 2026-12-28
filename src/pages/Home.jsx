import api from '../api'
import MediaList from '../components/MediaList'
import AlbumList from '../components/AlbumList'
import { useQuery } from '../hooks'

const Home = () => {
  // const { data } = useQuery({
  //   queryKey: ['mixList'],
  //   queryFn: api.mixlist,
  // })
  const { data: albums } = useQuery({
    queryKey: ['albums'],
    queryFn: api.albums,
    initialData: [],
  })
  return (
    // <div>
    //   <MediaList list={data || []} />
    <AlbumList title="最新发行" list={albums || []} />
    // </div>
  )
}

export default Home
