import { useQuery } from '../hooks.js'
import api from '../api.js'
import ListContent from '../components/ListContent.jsx'
import Performer from './Performer.jsx'

const FavouritePerformers = () => {
  const { data } = useQuery({
    queryKey: ['favouritePerformers'],
    queryFn: api.favouritePerformers,
  })

  const performerList = (data || []).map(p => ({
    id: p.id,
    title: p.name,
    description: p.roles.join(', '),
  }))

  return (
    <ListContent
      list={performerList}
      renderContent={({ id }) => <Performer id={id} />}
    />
  )
}

export default FavouritePerformers
