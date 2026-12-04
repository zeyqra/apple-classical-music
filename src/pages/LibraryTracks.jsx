import { useQuery } from '../hooks.js'
import api from '../api.js'
import TracksGrouped from '../components/TracksGrouped.jsx'
import useStore from '../store.js'
import { useEffect } from 'react'

const LibraryTracks = () => {
  const { result, refetch } = useQuery({ queryFn: api.libraryTracks })
  const tracks = result || []
  const libraryTrackIds = useStore(state => state.libraryTrackIds)

  useEffect(() => {
    refetch()
  }, [libraryTrackIds])

  return <TracksGrouped tracks={tracks} />
}

export default LibraryTracks
