import api from '../api'
import MediaList from '../components/MediaList'
import { useQuery } from '../hooks'

const Home = () => {
  const { data } = useQuery({
    queryKey: ['mixList'],
    queryFn: api.mixlist,
  })
  return (
    <div>
      <MediaList list={data || []} />
    </div>
  )
}

export default Home
