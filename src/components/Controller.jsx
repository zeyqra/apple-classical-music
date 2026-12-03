const Controller = ({
  track,
  handlePrevNextClick,
  handlePlayPauseClick,
  handleModeClick,
  isPlay,
  mode,
  className,
}) => {
  return (
    <div className={`flex gap-1 ${className}`}>
      <button onClick={() => handlePrevNextClick(-1)}>⏮</button>
      <button onClick={handlePlayPauseClick}>{isPlay ? '⏸' : '▶'}</button>
      <button onClick={() => handlePrevNextClick(1)}>⏭</button>
      <button onClick={handleModeClick}>{mode}</button>
    </div>
  )
}

export default Controller
