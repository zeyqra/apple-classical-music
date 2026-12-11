import { useQuery } from '../hooks.js'
import api from '../api.js'
import ListContent from '../components/ListContent.jsx'
import Work from './Work.jsx'

const FavouriteWorks = () => {
  const { data } = useQuery({
    queryKey: ['FavouriteWorks'],
    queryFn: api.FavouriteWorks,
  })

  const workList = (data || []).map(a => ({
    id: a.id,
    subTitle: a.composer_name,
    title: a.title,
  }))

  return (
    <ListContent
      list={workList}
      renderContent={({ id }) => <Work id={id} />}
    />
  )
}

export default FavouriteWorks
