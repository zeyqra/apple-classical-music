import { Link } from 'react-router-dom'
import { usePlayer } from '../PlayerContext'

const NowPlayingInfo = () => {
  const { track } = usePlayer()

  let rolePerformerMap = new Map()
  track.performers.forEach(({ id, name, roles }) => {
    roles.forEach(r => {
      rolePerformerMap.set(r, { id, name })
    })
  })

  rolePerformerMap = [...rolePerformerMap].sort(
    ([role1], [role2]) => role1.localeCompare(role2)
  )

  return (
    <div>
      {/* composer */}
      <div>
        <div>COMPOSER:</div>
        <Link to={`/composer/${track.composer_id}`}>
          {track.composer_name} {'>'}
        </Link>
      </div>

      {/* work */}
      <div>
        <div>WORK:</div>
        <Link to={`/work/${track.work_id}`}>
          {track.work_title} {'>'}
        </Link>
      </div>

      {/* movement */}
      <div>
        <div>MOVEMENT:</div>
        <div>{track.title}</div>
      </div>

      {rolePerformerMap.map(([role, { id, name }]) => (
        <div key={id}>
          <div>{role.toUpperCase()}:</div>
          <Link to={`/performer/${id}`}>{name}</Link> {'>'}
        </div>
      ))}

      {/* album */}
      <div>
        <div>ALBUM:</div>
        <Link to={`/album/${track.album_id}`}>
          {track.album_title} {'>'}
        </Link>
      </div>
    </div>
  )
}

export default NowPlayingInfo
