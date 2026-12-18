import { useState } from 'react'
import { useActions, useQuery } from '../hooks'
import api from '../api'
import { useNavigate } from 'react-router-dom'

const Browse = () => {
  const [currentId, setCurrentId] = useState(0)
  const handleTabClick = id => {
    setCurrentId(id)
  }
  const { data: instruments } = useQuery({
    queryKey: ['roles'],
    queryFn: api.instruments,
    initialData: [],
    enabled: currentId === 3,
  })

  const { navigateTo } = useActions()
  const navigate = useNavigate()
  return (
    <div>
      <div>
        <span onClick={() => handleTabClick(0)}>Catalog</span>
        <span onClick={() => handleTabClick(1)}>Playlists</span>
        <span onClick={() => handleTabClick(2)}>Performers</span>
        <span onClick={() => handleTabClick(3)}>
          Instruments
        </span>
      </div>

      {currentId === 0 && (
        <div>
          <div onClick={() => navigate('/browse/composers')}>
            Composers
          </div>
          <div>Periods</div>
          <div>Genres</div>
        </div>
      )}

      {currentId === 1 && (
        <div>
          <div>Composers Essentials</div>
          <div>Artists Essentials</div>
          <div>Periods & Genres</div>
          <div>Music by Mood</div>
          <div>Explore the Instruments</div>
        </div>
      )}

      {currentId === 2 && (
        <div>
          <div>Conductors</div>
          <div>Orchestras</div>
          <div>Soloists</div>
          <div>Ensembles</div>
          <div>Choirs</div>
        </div>
      )}

      {currentId === 3 && (
        <div>
          {instruments.map(r => (
            <div>{r}</div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Browse
