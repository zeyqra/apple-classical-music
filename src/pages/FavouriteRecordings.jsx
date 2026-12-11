import { useQuery } from '../hooks.js'
import api from '../api.js'
import ListContent from '../components/ListContent.jsx'
import Recording from './Recording.jsx'

const FavouriteRecordings = () => {
  const { data } = useQuery({
    queryKey: ['favouriteRecordings'],
    queryFn: api.favouriteRecordings,
  })

  const recordingList = (data || []).map(a => ({
    id: a.id,
    title: a.composer_name + ': ' + a.work_title,
    description: a.performers.map(p => p.name).join(', '),
  }))

  return (
    <ListContent
      list={recordingList}
      renderContent={({ id }) => <Recording id={id} />}
    />
  )
}

export default FavouriteRecordings
