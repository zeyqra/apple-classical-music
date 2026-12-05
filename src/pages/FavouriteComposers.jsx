import { useQuery } from '../hooks.js'
import api from '../api.js'
import useStore from '../store.js'
import ListContent from '../components/ListContent.jsx'
import Composer from './Composer.jsx'

const FavouriteComposers = () => {
  const favouriteComposerIds = useStore(state => state.favouriteComposerIds)
  const { result } = useQuery({ queryFn: api.favouriteComposers, deps: [favouriteComposerIds] })

  const composerList = (result || []).map(c => ({
    id: c.id,
    title: c.name,
  }))

  return <ListContent list={composerList} renderContent={({ id }) => <Composer id={id} />} />
}

export default FavouriteComposers
