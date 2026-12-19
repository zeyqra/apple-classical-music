import { useNavigate } from 'react-router-dom'

const BrowseCatalog = () => {
  const navigate = useNavigate()
  return (
    <div>
      <div onClick={() => navigate('/browse/composers')}>
        Composers
      </div>
      <div>Periods</div>
      <div>Genres</div>
    </div>
  )
}

export default BrowseCatalog
