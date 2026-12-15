const VerticalList = ({ list, activeId, onItemClick }) => {
  return (
    <div className="bg-white divide-y">
      {list.map(({ id, title, subTitle, description }) => (
        <div key={id} onClick={() => onItemClick({ id })}>
          {subTitle && (
            <div className="truncate">{subTitle}</div>
          )}
          {title && (
            <div className="truncate font-semibold">{title}</div>
          )}
          {description && (
            <div className="truncate">{description}</div>
          )}
        </div>
      ))}
    </div>
  )
}

export default VerticalList
