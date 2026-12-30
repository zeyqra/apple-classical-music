// import { Music } from 'lucide-react'
import { MusicNoteSimpleIcon } from '@phosphor-icons/react'
import Image from './Image'

const Cover = ({ track }) => {
  return (
    <div
      className={`w-full h-full flex items-center justify-center ${track?.cover_url ? '' : 'bg-zinc-200'}`}>
      {track?.album_cover_url ? (
        <Image src={track.album_cover_url} />
      ) : (
        <MusicNoteSimpleIcon
          size={26}
          className="fill-zinc-300"
        />
      )}
    </div>
  )
}

export default Cover
