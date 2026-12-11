import { useQuery } from '../hooks.js'
import api from '../api.js'
import TracksGrouped from '../components/TracksGrouped.jsx'

const FavouriteTracks = () => {
  const { data } = useQuery({
    queryKey: ['favouriteTracks'],
    queryFn: api.favouriteTracks,
  })
  const tracks = data || []

  return <TracksGrouped tracks={tracks} />
}

export default FavouriteTracks
