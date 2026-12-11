import { useActions } from '../hooks'

const WorkList = ({ list }) => {
  const { navigateTo } = useActions()

  return (
    <div>
      {list.map(
        ({ id, title, composer_name, recording_count }) => (
          <div
            key={id}
            onClick={() => navigateTo({ type: 'work', id })}>
            <span>{composer_name}</span>: <span>{title}</span> [
            {recording_count}]
          </div>
        )
      )}
    </div>
  )
}

export default WorkList
