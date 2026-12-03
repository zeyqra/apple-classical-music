import api from '../api'
import MediaList from '../components/MediaList'
import { useQuery } from '../hooks'

const Home = () => {
  const { result } = useQuery({ queryFn: api.mixlist })
  return (
    <div>
      <MediaList list={result || []} />
    </div>
  )
}

export default Home
