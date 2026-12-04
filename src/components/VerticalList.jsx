const VerticalList = ({ list, onItemClick }) => {
  return (
    <>
      {list.map(({ id, title, subTitle, description }) => (
        <div className="flex" key={id} onClick={() => onItemClick({ id })}>
          {subTitle && <span>{subTitle}</span>}
          {title && <span>{title}</span>}
          {description && <span>{description}</span>}
        </div>
      ))}
    </>
  )
}

export default VerticalList
