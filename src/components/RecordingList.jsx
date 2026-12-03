import { useActions } from '../hooks'

const RecordingList = ({ list }) => {
  const { handleNavigateTo } = useActions()

  return (
    <div>
      {list.map(({ id, performers }) => (
        <div key={id} onClick={() => handleNavigateTo({ type: 'recording', id: id })}>
          <span>{performers.map(p => p.name).join(', ')}</span>
        </div>
      ))}
    </div>
  )
}

export default RecordingList
