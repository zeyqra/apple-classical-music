import { useEffect, useRef, useState } from 'react'
import api from '../api'
import { useActions, useDebounce } from '../hooks'
import VerticalList from './VerticalList'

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

  const tipsConverted = tips.map(t => {
    if (t.type === 'composer') {
      return {
        id: `${t.type}-${t.id}`,
        title: t.name,
        description: t.type,
      }
    }
    if (t.type === 'performer') {
      return {
        id: `${t.type}-${t.id}`,
        title: t.name,
        description: t.roles.join(', '),
      }
    }
    if (t.type === 'work') {
      return {
        id: `${t.type}-${t.id}`,
        title: t.title,
        subTitle: t.composer_name,
      }
    }
    if (t.type === 'recording') {
      return {
        id: `${t.type}-${t.id}`,
        title: t.work_title,
        subTitle: t.composer_name,
        description:
          t.type +
          ' · ' +
          t.performers.map(p => p.name).join(', '),
      }
    }
    if (t.type === 'album') {
      return {
        id: `${t.type}-${t.id}`,
        title: t.title,
        description:
          t.type +
          ' · ' +
          t.performers.map(p => p.name).join(', '),
      }
    }
    if (t.type === 'playlist') {
      return {
        id: `${t.type}-${t.id}`,
        title: t.title,
        description: t.type + ' · ' + t.user_name,
      }
    }
    if (t.type === 'track') {
      return {
        id: `${t.type}-${t.id}`,
        title: t.title,
        description:
          t.type +
          ' · ' +
          t.performers.map(p => p.name).join(', '),
      }
    }
  })
  return (
    // <div className="relative" ref={searchRef}>
    <div>
      <input
        ref={inputRef}
        className=""
        onFocus={() => setTipsVisible(true)}
        // onKeyDown={handleKeydown}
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
              onItemClick={({ id: _id }) => {
                let type = _id.split('-')[0]
                let id = _id.split('-')[1]
                if (type === 'track') {
                  id = tips.find(
                    t => `${t.type}-${t.id}` === _id
                  ).album_id
                  type = 'album'
                }
                navigateTo({ type, id })
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchInput
