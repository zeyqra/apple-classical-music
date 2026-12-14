import useStore from '../store.js'
import Queue from './Queue'
import NowPlayingInfo from './NowPlayingInfo'

const SideBar = () => {
  const sbType = useStore(state => state.sbType)
  let content = null
  if (sbType === 'queue') {
    content = <Queue></Queue>
  } else if (sbType === 'info') {
    content = <NowPlayingInfo />
  }

  return (
    <div className="h-full w-full border-l border-zinc-500">
      {/* className={`${sbType === 'queue' ? 'translate-x-0' : 'translate-x-30'} transition-transform`}> */}
      <div>{content}</div>
    </div>
  )
}

export default SideBar
