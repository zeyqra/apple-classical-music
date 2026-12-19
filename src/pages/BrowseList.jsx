import { useLocation, useNavigate } from 'react-router-dom'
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

  const navigate = useNavigate()
  const handleCardItemClick = item => {
    navigate(`/${type()}/${item.id}`)
  }

  const type = () => {
    if (path === 'composers') return 'composer'
    if (path === 'conductors') return 'performer'
    if (path === 'orchestras') return 'performer'
    if (path === 'soloists') return 'performer'
    if (path === 'ensembles') return 'performer'
    if (path === 'choirs') return 'performer'
  }

  const cardlist = () =>
    list.map(t => {
      if (type() === 'composer') {
        return {
          id: t.id,
          title: t.name,
          description: t.type,
          type: t.type,
        }
      }
      if (type() === 'performer') {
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
      <CardList
        list={cardlist()}
        onItemClick={item => handleCardItemClick(item)}
      />
    </div>
  )
}

export default BrowseList
