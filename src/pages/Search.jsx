import { useSearchParams } from 'react-router-dom'
import CardList from '../components/CardList'
import { useQuery } from '../hooks'
import api from '../api'

const Search = () => {
  const [searhParams] = useSearchParams()
  const query = searhParams.get('query')
  const { data: searchResult } =
    useQuery({
      queryFn: () => api.search({ query }),
      queryKey: ['search', query],
      enabled: !!query,
    }) || {}
  console.log('console: query', query)
  console.log('console: searchResult', searchResult)

  const recentlySearches =
    JSON.parse(
      localStorage.getItem(`recentlySearched_userId_${1}`)
    ) || []
  return (
    <div>
      {query ? (
        JSON.stringify(searchResult)
      ) : (
        <>
          <div>Recently Searched</div>
          <CardList
            list={recentlySearches}
            onItemClick={({ id }) => {}}
          />
        </>
      )}
    </div>
  )
}

export default Search
