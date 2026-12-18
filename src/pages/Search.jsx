import { useSearchParams } from 'react-router-dom'
import CardList from '../components/CardList'
import { useQuery } from '../hooks'
import api from '../api'
import ArtistList from '../components/ArtistList'
import WorkList from '../components/WorkList'
import RecordingList from '../components/RecordingList'
import AlbumList from '../components/AlbumList'
import PlaylistList from '../components/PlaylistList'
import TrackList from '../components/TrackList'
import { addToLocalStorage } from '../utils'

const Search = () => {
  const [searhParams, setSearchParams] = useSearchParams()
  const query = searhParams.get('query')
  const { data: searchResult } = useQuery({
    queryFn: () => api.search({ query }),
    queryKey: ['search', query],
    initialData: {
      composers: [],
      performers: [],
      works: [],
      recordings: [],
      albums: [],
      playlists: [],
      tracks: [],
    },
    enabled: !!query,
  })
  const { data: discovers } = useQuery({
    queryFn: api.searchDiscover,
    queryKey: ['searchDiscover'],
    initialData: [],
  })

  const handleSearchItemClick = item => {
    console.log('console: handleSearchItemClick', item)
    addToLocalStorage({
      key: `recentlySearched_userId_${1}`,
      value: item,
      maxSize: 9,
    })
  }

  const {
    composers,
    performers,
    works,
    recordings,
    albums,
    playlists,
    tracks,
  } = searchResult

  const recentlySearches =
    JSON.parse(
      localStorage.getItem(`recentlySearched_userId_${1}`)
    ) || []
  return (
    <div>
      {query ? (
        <>
          {composers.length > 0 && (
            <div>
              <h3 className="font-semibold">Composers</h3>
              <ArtistList
                list={composers}
                onItemClick={item => handleSearchItemClick(item)}
              />
            </div>
          )}
          {performers.length > 0 && (
            <div>
              <h3 className="font-semibold">Performers</h3>
              <ArtistList list={performers} />
            </div>
          )}
          {works.length > 0 && (
            <div>
              <h3 className="font-semibold">Works</h3>
              <WorkList list={works} />
            </div>
          )}
          {recordings.length > 0 && (
            <div>
              <h3 className="font-semibold">Recordings</h3>
              <RecordingList list={recordings} />
            </div>
          )}
          {albums.length > 0 && (
            <div>
              <h3 className="font-semibold">Albums</h3>
              <AlbumList list={albums} />
            </div>
          )}
          {playlists.length > 0 && (
            <div>
              <h3 className="font-semibold">Playlists</h3>
              <PlaylistList list={playlists} />
            </div>
          )}
          {tracks.length > 0 && (
            <div>
              <h3 className="font-semibold">Tracks</h3>
              <TrackList list={tracks} />
            </div>
          )}
        </>
      ) : (
        <>
          {/* 最近搜索 */}
          <div className="text-lg font-semibold">
            Recently Searched
          </div>
          <CardList
            list={recentlySearches}
            onItemClick={({ id }) => {}}
          />

          {/* 搜索推荐词 */}
          <div className="text-lg font-semibold">Discover</div>
          <div>
            {discovers.map(d => (
              <div
                onClick={() =>
                  setSearchParams({ query: d.term })
                }>
                {d.term}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Search
