import { useState } from 'react'
import VerticalList from './VerticalList'

const ListContent = ({ list, renderContent }) => {
  const [activeId, setActiveId] = useState(null)

  const currentId = list.some(l => l.id === activeId) ? activeId : list[0]?.id
  return (
    <div className="h-screen w-full overflow-hidden flex">
      {/* 列表 */}
      <div className="w-65">
        <VerticalList list={list} activeId={currentId} onItemClick={({ id }) => setActiveId(id)} />
      </div>

      {/* 内容 */}
      <div className="w-[calc(100%-16.25rem)] flex flex-col">
        {currentId && renderContent({ id: currentId })}
      </div>
    </div>
  )
}

export default ListContent
