import { useQuery } from '../hooks.js'
import api from '../api.js'
import useStore from '../store.js'
import ListContent from '../components/ListContent.jsx'
import Recording from './Recording.jsx'

const FavouriteRecordings = () => {
  const favouriteRecordingIds = useStore(state => state.favouriteRecordingIds)
  const { result } = useQuery({ queryFn: api.favouriteRecordings, deps: [favouriteRecordingIds] })

  const recordingList = (result || []).map(a => ({
    id: a.id,
    title: a.composer_name + ': ' + a.work_title,
    description: a.performers.map(p => p.name).join(', '),
  }))

  return <ListContent list={recordingList} renderContent={({ id }) => <Recording id={id} />} />
}

export default FavouriteRecordings
