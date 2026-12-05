import { useActions } from '../hooks'

const Artist = ({ list }) => {
  const { handleNavigateTo } = useActions()

  return (
    <div>
      {list.map(({ id, name, roles }) => (
        <div
          key={id + ' ' + roles?.join(',')}
          onClick={() =>
            handleNavigateTo({
              type: roles?.includes('Composer') || !roles ? 'composer' : 'performer',
              id: id,
            })
          }>
          <span>
            {name} {roles ? `[${roles.join(', ')}]` : null}
          </span>
        </div>
      ))}
    </div>
  )
}

export default Artist
