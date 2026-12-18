import { useActions } from '../hooks'

const Artist = ({ list, onItemClick }) => {
  const { navigateTo } = useActions()

  return (
    <div>
      {list.map(item => (
        <div
          key={item.type + '-' + item.id}
          onClick={() => {
            navigateTo({ type: item.type, id: item.id })
            onItemClick(item)
          }}>
          <span>
            {item.name}{' '}
            {item.roles ? `[${item.roles.join(', ')}]` : null}
          </span>
        </div>
      ))}
    </div>
  )
}

export default Artist
