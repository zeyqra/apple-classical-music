import { useActions } from '../hooks'

const RecordingList = ({ list }) => {
  const { navigateTo } = useActions()

  return (
    <div>
      {list.map(
        ({ id, composer_name, work_title, performers }) => (
          <div
            key={id}
            onClick={() =>
              navigateTo({ type: 'recording', id: id })
            }>
            <div>
              {composer_name}: {work_title}
            </div>
            <div>{performers.map(p => p.name).join(', ')}</div>
          </div>
        )
      )}
    </div>
  )
}

export default RecordingList
