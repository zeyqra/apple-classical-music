import Menu from './Menu'
import { useActions } from '../hooks'
import HorizenList from './HorizenList'
import Image from './Image'
import { PlayIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'

const AlbumList = ({ title, hasMore, list }) => {
  const { fetchTracksPlay } = useActions()

  return (
    <div className="px-4">
      <HorizenList
        title={title}
        hasMore={hasMore}
        list={list}
        renderItem={({
          id,
          cover_url,
          title,
          performers = [],
        }) => (
          <div key={id} className="group">
            {/* 封面 */}
            <Link to={`/album/${id}`} className="relative block">
              <Image
                className="w-full aspect-square object-cover"
                src={cover_url}
                alt={title}
              />
              {/* 蒙版 */}
              <div className="absolute inset-0 group-hover:opacity-100 opacity-0 bg-black/50 flex justify-between items-end">
                <button
                  onClick={e => {
                    e.preventDefault()
                    e.stopPropagation()
                    fetchTracksPlay({ type: 'album', id })
                  }}>
                  <PlayIcon color="white" weight="fill" />
                </button>
                <Menu
                  actions={[
                    'PLAY',
                    'TOGGLE_LIBRARY',
                    'ADD_TO_PLAYLIST',
                    'TOGGLE_FAVOURITE',
                  ]}
                  target={{ id, type: 'album' }}
                />
              </div>
            </Link>
            {/* 信息 */}
            <div className="text-sm">
              <div className="line-clamp-2">
                <Link to={`/album/${id}`}>{title}</Link>
              </div>
              <div className="line-clamp-2">
                {performers.map((pfm, idx) => (
                  <>
                    {!!idx && '、'}
                    <Link to={`/performer/${pfm.id}`}>
                      {pfm.name}
                    </Link>
                  </>
                ))}
              </div>
            </div>
          </div>
        )}
      />
    </div>
  )

  // return (
  //   <div>
  //     {list.map(({ id, title, performers, track_count }) => (
  //       <div key={id}>
  //         <span
  //           onClick={() => navigateTo({ type: 'album', id })}>
  //           {title}{' '}
  //           {performers?.length
  //             ? `[${performers.map(p => p.name).join(', ')}]`
  //             : null}
  //           {track_count ? `[${track_count}]` : null}
  //         </span>
  //         <button
  //           onClick={() =>
  //             fetchTracksPlay({ type: 'album', id })
  //           }>
  //           ▶{' '}
  //         </button>
  //         <Menu
  //           actions={[
  //             'PLAY',
  //             'TOGGLE_LIBRARY',
  //             'ADD_TO_PLAYLIST',
  //             'TOGGLE_FAVOURITE',
  //           ]}
  //           target={{ id, type: 'album' }}
  //         />
  //       </div>
  //     ))}
  //   </div>
  // )
}

export default AlbumList
