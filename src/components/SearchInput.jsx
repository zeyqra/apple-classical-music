import { useEffect, useRef, useState } from 'react'
import api from '../api'
import { useActions, useDebounce } from '../hooks'
import VerticalList from './VerticalList'
import { useLocation, useNavigate } from 'react-router-dom'

const SearchInput = () => {
  const [text, setText] = useState('')
  const [tips, setTips] = useState([])
  const [tipsVisible, setTipsVisible] = useState(false)
  const debouncedText = useDebounce(text, 500)
  const { navigateTo } = useActions()

  const fetchTips = async () => {
    const result = (await api.searchTips({ query: text })) || []
    setTips(result)
  }

  useEffect(() => {
    if (debouncedText.trim() === '') return setTips([])
    fetchTips()
  }, [debouncedText])

  // 点击外部，关闭菜单
  const tipsRef = useRef(null)
  const inputRef = useRef(null)
  useEffect(() => {
    if (!tipsVisible) return

    const handleClickOutside = e => {
      if (inputRef.current.contains(e.target)) {
        console.log('console: input')
        return
      }
      if (!tipsRef.current.contains(e.target)) {
        // 点击提示列表外部
        setTipsVisible(false)
      }

      // 点击提示列表
      if (e.target.closest('.tipsRef')) {
        setTimeout(() => {
          setTipsVisible(false)
        }, 100)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [tipsVisible])

  const navigate = useNavigate()
  const location = useLocation()
  const handleInputFocus = () => {
    setTipsVisible(true)
    if (location.pathname !== '/search') navigate('/search')
  }

  const handleKeydown = e => {
    if (e.key !== 'Enter' || text.trim() === '') return

    setTipsVisible(false)
    navigate(`/search?query=${text.trim()}`)
  }

  const tipsConverted = tips.map(t => {
    if (t.type === 'composer') {
      return {
        id: t.id,
        title: t.name,
        description: t.type,
        type: t.type,
      }
    }
    if (t.type === 'performer') {
      return {
        id: t.id,
        title: t.name,
        description: t.roles.join(', '),
        type: t.type,
      }
    }
    if (t.type === 'work') {
      return {
        id: t.id,
        title: t.title,
        subTitle: t.composer_name,
        type: t.type,
      }
    }
    if (t.type === 'recording') {
      return {
        id: t.id,
        title: t.work_title,
        subTitle: t.composer_name,
        description:
          t.type +
          ' · ' +
          t.performers.map(p => p.name).join(', '),
        type: t.type,
      }
    }
    if (t.type === 'album') {
      return {
        id: t.id,
        title: t.title,
        description:
          t.type +
          ' · ' +
          t.performers.map(p => p.name).join(', '),
        type: t.type,
      }
    }
    if (t.type === 'playlist') {
      return {
        id: t.id,
        title: t.title,
        description: t.type + ' · ' + t.user_name,
        type: t.type,
      }
    }
    if (t.type === 'track') {
      return {
        id: t.id,
        title: t.title,
        description:
          t.type +
          ' · ' +
          t.performers.map(p => p.name).join(', '),
        type: t.type,
      }
    }
  })
  return (
    // <div className="relative" ref={searchRef}>
    <div>
      <input
        ref={inputRef}
        className=""
        onFocus={handleInputFocus}
        onKeyDown={handleKeydown}
        placeholder="Search"
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      {tipsVisible && !!tips.length && (
        <div className="relative">
          <div
            ref={tipsRef}
            className="absolute left-0 top-0 w-65 overflow-hidden tipsRef border-2">
            <VerticalList
              list={tipsConverted}
              onItemClick={item => {
                let type = item.type
                let id = item.id
                if (type === 'track') {
                  type = 'album'
                  id = tips.find(
                    t => t.type === item.type && t.id === item.id
                  ).album_id
                }
                navigateTo({ type, id })

                const searches =
                  JSON.parse(
                    localStorage.getItem(
                      `recentlySearched_userId_${1}`
                    )
                  ) || []

                localStorage.setItem(
                  `recentlySearched_userId_${1}`,
                  JSON.stringify([
                    item,
                    ...searches.filter(
                      s =>
                        !(
                          s.type === item.type &&
                          s.id === item.id
                        )
                    ),
                  ])
                )
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchInput
