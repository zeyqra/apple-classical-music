const VerticalList = ({ list, activeId, onItemClick }) => {
  return (
    <>
      {list.map(({ id, title, subTitle, description }) => (
        <div className="" key={id} onClick={() => onItemClick({ id })}>
          {subTitle && <div className="truncate">{subTitle}</div>}
          {title && <div className="truncate font-semibold">{title}</div>}
          {description && <div className="truncate">{description}</div>}
        </div>
      ))}
    </>
  )
}

export default VerticalList
