import { useQuery } from '../hooks.js'
import api from '../api.js'
import TracksGrouped from '../components/TracksGrouped.jsx'

const LibraryTracks = () => {
  const { data } = useQuery({
    queryKey: ['libraryTracks'],
    queryFn: api.libraryTracks,
  })
  const tracks = data || []

  return <TracksGrouped tracks={tracks} />
}

export default LibraryTracks
