import { useLocation } from 'react-router-dom'
import CardList from '../components/CardList'
import { useQuery } from '../hooks'
import api from '../api'

const BrowseList = () => {
  const { pathname } = useLocation()
  const path = pathname.split('/').pop()
  const { data: list } = useQuery({
    queryFn: api[path],
    queryKey: [path],
    initialData: [],
  })

  const listConverted = list.map(t => {
    if (path === 'composers') {
      return {
        id: t.id,
        title: t.name,
        description: t.type,
        type: t.type,
      }
    }
    if (path === 'performer') {
      return {
        id: t.id,
        title: t.name,
        description: t.roles.join(', '),
        type: t.type,
      }
    }
    if (t.type === 'work') {
      return {
        id: t.id,
        title: t.title,
        subTitle: t.composer_name,
        type: t.type,
      }
    }
    if (t.type === 'recording') {
      return {
        id: t.id,
        title: t.work_title,
        subTitle: t.composer_name,
        description:
          t.type +
          ' · ' +
          t.performers.map(p => p.name).join(', '),
        type: t.type,
      }
    }
    if (t.type === 'album') {
      return {
        id: t.id,
        title: t.title,
        description:
          t.type +
          ' · ' +
          t.performers.map(p => p.name).join(', '),
        type: t.type,
      }
    }
    if (t.type === 'playlist') {
      return {
        id: t.id,
        title: t.title,
        description: t.type + ' · ' + t.user_name,
        type: t.type,
      }
    }
    if (t.type === 'track') {
      return {
        id: t.id,
        title: t.title,
        description:
          t.type +
          ' · ' +
          t.performers.map(p => p.name).join(', '),
        type: t.type,
      }
    }
  })
  return (
    <div>
      <CardList list={listConverted} />
    </div>
  )
}

export default BrowseList
