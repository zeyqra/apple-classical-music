import { useSearchParams } from 'react-router-dom'
import CardList from '../components/CardList'
import { useQuery } from '../hooks'
import api from '../api'

const Search = () => {
  const [searhParams] = useSearchParams()
  const query = searhParams.get('query')
  console.log('console: q', query)
  // const { data: searchResult } = useQuery({
  //   queryFn: api.search,
  //   queryKey: ['search', query],
  // })

  const recentlySearches =
    JSON.parse(
      localStorage.getItem(`recentlySearched_userId_${1}`)
    ) || []
  return (
    <div>
      <div>Recently Searched</div>
      <CardList
        list={recentlySearches}
        onItemClick={({ id }) => {}}
      />
    </div>
  )
}

export default Search
