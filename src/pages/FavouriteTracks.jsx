import { useQuery } from '../hooks.js'
import api from '../api.js'
import TracksGrouped from '../components/TracksGrouped.jsx'
import useStore from '../store.js'

const FavouriteTracks = () => {
  const favouriteTrackIds = useStore(state => state.favouriteTrackIds)
  const { result } = useQuery({ queryFn: api.favouriteTracks, deps: [favouriteTrackIds] })
  const tracks = result || []

  return <TracksGrouped tracks={tracks} />
}

export default FavouriteTracks
