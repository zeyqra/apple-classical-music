import { useQuery } from '../hooks.js'
import api from '../api.js'
import useStore from '../store.js'
import ListContent from '../components/ListContent.jsx'
import Work from './Work.jsx'

const FavouriteWorks = () => {
  const favouriteWorkIds = useStore(state => state.favouriteWorkIds)
  const { result } = useQuery({ queryFn: api.favouriteWorks, deps: [favouriteWorkIds] })

  const workList = (result || []).map(a => ({
    id: a.id,
    subTitle: a.composer_name,
    title: a.title,
  }))

  return <ListContent list={workList} renderContent={({ id }) => <Work id={id} />} />
}

export default FavouriteWorks
