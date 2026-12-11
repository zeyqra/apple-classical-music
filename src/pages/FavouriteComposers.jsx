import { useQuery } from '../hooks.js'
import api from '../api.js'
import ListContent from '../components/ListContent.jsx'
import Composer from './Composer.jsx'

const FavouriteComposers = () => {
  const { data } = useQuery({
    queryKey: ['favouriteComposers'],
    queryFn: api.favouriteComposers,
  })

  const composerList = (data || []).map(c => ({
    id: c.id,
    title: c.name,
  }))

  return (
    <ListContent
      list={composerList}
      renderContent={({ id }) => <Composer id={id} />}
    />
  )
}

export default FavouriteComposers
