import { useQuery } from '../hooks.js'
import api from '../api.js'
import useStore from '../store.js'
import ListContent from '../components/ListContent.jsx'
import Performer from './Performer.jsx'

const FavouritePerformers = () => {
  const favouritePerformerIds = useStore(state => state.favouritePerformerIds)
  const { result } = useQuery({ queryFn: api.favouritePerformers, deps: [favouritePerformerIds] })

  const performerList = (result || []).map(p => ({
    id: p.id,
    title: p.name,
    description: p.roles.join(', '),
  }))

  return <ListContent list={performerList} renderContent={({ id }) => <Performer id={id} />} />
}

export default FavouritePerformers
