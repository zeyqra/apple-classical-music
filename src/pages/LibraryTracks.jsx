import { useQuery } from '../hooks.js'
import api from '../api.js'
import TracksGrouped from '../components/TracksGrouped.jsx'
import useStore from '../store.js'

const LibraryTracks = () => {
  const libraryTrackIds = useStore(state => state.libraryTrackIds)
  const { result } = useQuery({ queryFn: api.libraryTracks, deps: [libraryTrackIds] })
  const tracks = result || []

  return <TracksGrouped tracks={tracks} />
}

export default LibraryTracks
