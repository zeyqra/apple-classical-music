import { useState } from 'react'
import VerticalList from './VerticalList'

const ListContent = ({ list, renderContent }) => {
  const [activeId, setActiveId] = useState(list[0]?.id || null)

  return (
    <div className="h-screen w-full overflow-hidden flex">
      {/* 列表 */}
      <div className="w-65">
        <VerticalList list={list} onItemClick={({ id }) => setActiveId(id)} />
      </div>

      {/* 内容 */}
      <div className="w-[calc(100%-16.25rem)] flex flex-col">{renderContent({ id: activeId })}</div>
    </div>
  )
}

export default ListContent
