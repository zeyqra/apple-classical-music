import { RouterProvider } from 'react-router-dom'
import router from './router'
import { PlayerProvider } from './PlayerContext'
// 对于状态数据，如果采用全量返回，只改一个曲目的资料库状态，那么所有的专辑歌单缓存都要无效化
function App() {
  return (
    <div>
      <PlayerProvider>
        <RouterProvider router={router} />
      </PlayerProvider>
    </div>
  )
}

export default App
