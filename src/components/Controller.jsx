import {
  FastForwardIcon,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  RepeatOnceIcon,
  RewindIcon,
} from '@phosphor-icons/react'

const Controller = ({
  track,
  handlePrevNextClick,
  handlePlayPauseClick,
  handleModeClick,
  isPlay,
  mode,
  className,
}) => {
  const getModeIcon = () => {
    if (mode === 'listLoop')
      return (
        <RepeatIcon size={16} color="#007aff" weight="bold" />
      )
    if (mode === 'list')
      return <RepeatIcon size={16} weight="bold" />
    if (mode === 'singleLoop')
      return (
        <RepeatOnceIcon
          color="#007aff"
          size={16}
          weight="bold"
        />
      )
  }
  return (
    <div className={`flex gap-3 ${className}`}>
      <button onClick={() => handlePrevNextClick(-1)}>
        <RewindIcon size={22} weight="fill" />
      </button>
      <button onClick={handlePlayPauseClick}>
        {isPlay ? (
          <PauseIcon size={22} weight="fill" />
        ) : (
          <PlayIcon size={22} weight="fill" />
        )}
      </button>
      <button onClick={() => handlePrevNextClick(1)}>
        <FastForwardIcon size={22} weight="fill" />
      </button>
      <button onClick={handleModeClick}>{getModeIcon()}</button>
    </div>
  )
}

export default Controller
