import {
  CaretLeftIcon,
  CaretRightIcon,
} from '@phosphor-icons/react'
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const HorizenList = ({ title, titlePath, list, renderItem }) => {
  const itemsContainer = useRef()
  const itemMinWidth = 180
  const gap = 8

  const handleArrowClick = direction => {
    itemsContainer.current.scrollBy({
      left: itemsContainer.current.offsetWidth * direction,
      behavior: 'smooth',
    })
  }

  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)
  useEffect(() => {
    const container = itemsContainer.current
    if (!container) return

    const handleScroll = () => {
      setCanLeft(container.scrollLeft > 0)
      setCanRight(
        container.scrollLeft + container.clientWidth <
          container.scrollWidth - 1
      )
    }
    container.addEventListener('scroll', handleScroll)
    return () =>
      container.removeEventListener('scroll', handleScroll)
  }, [])

  const [itemWidth, setItemWidth] = useState(itemMinWidth)
  useLayoutEffect(() => {
    const container = itemsContainer.current
    if (!container) return

    const updateWidth = () => {
      const count = Math.max(
        1,
        Math.floor(container.offsetWidth / itemMinWidth)
      )
      setItemWidth(`calc(${100 / count}% - ${gap}px)`)
    }

    const observer = new ResizeObserver(updateWidth)
    observer.observe(container)

    return () => observer.disconnect()
  }, [])

  const [itemWidthRect, setItemWidthRect] = useState(itemWidth)
  useLayoutEffect(() => {
    const item = itemsContainer.current.firstElementChild
    if (!item) return

    setItemWidthRect(item.getBoundingClientRect().width)
  }, [itemWidth])

  return (
    <div className="HorizenList">
      {/* 标题 */}
      {!!title && (
        <div>
          {titlePath ? (
            <NavLink
              to={titlePath}
              className="flex items-center">
              {title} <CaretRightIcon />
            </NavLink>
          ) : (
            <span>{title}</span>
          )}
        </div>
      )}
      {/* 列表 */}
      <div className="relative">
        {/* 左右按钮 */}
        {canLeft && (
          <button
            style={{ top: itemWidthRect / 2 }}
            className={`absolute -translate-y-1/2 -left-6`}
            onClick={() => handleArrowClick(-1)}>
            <CaretLeftIcon size={32} />
          </button>
        )}
        {canRight && (
          <button
            style={{ top: itemWidthRect / 2 }}
            className={`absolute -translate-y-1/2 -right-6`}
            onClick={() => handleArrowClick(1)}>
            <CaretRightIcon size={32} />
          </button>
        )}
        <div
          ref={itemsContainer}
          style={{ width: 'calc(100%)' }}
          className="flex overflow-hidden">
          {list.map(item => (
            <div
              className="shrink-0 mx-1"
              style={{
                width: itemWidth,
                minWidth: 180,
              }}>
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HorizenList
