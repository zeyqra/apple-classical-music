import { useEffect, useState } from 'react'
import { useActions, useQuery } from '../hooks'
import api from '../api'
import { useNavigate, useSearchParams } from 'react-router-dom'

const Browse = () => {
  const [searchParam, setSearchParam] = useSearchParams()
  const currentTab = searchParam.get('tab')
  const handleTabClick = tab => {
    setSearchParam({ tab }, { replace: true })
  }
  const { data: instruments } = useQuery({
    queryKey: ['instruments'],
    queryFn: api.instruments,
    initialData: [],
    enabled: currentTab === 'instruments',
  })

  const navigate = useNavigate()

  useEffect(() => {
    if (currentTab) return
    setSearchParam({ tab: 'catalog' }, { replace: true })
  }, [])

  return (
    <div>
      <div>
        <span onClick={() => handleTabClick('catalog')}>
          Catalog
        </span>
        <span onClick={() => handleTabClick('playlists')}>
          Playlists
        </span>
        <span onClick={() => handleTabClick('performers')}>
          Performers
        </span>
        <span onClick={() => handleTabClick('instruments')}>
          Instruments
        </span>
      </div>

      {currentTab === 'catalog' && (
        <div>
          <div onClick={() => navigate('/browse/composers')}>
            Composers
          </div>
          <div>Periods</div>
          <div>Genres</div>
        </div>
      )}

      {currentTab === 'playlist' && (
        <div>
          <div>Composers Essentials</div>
          <div>Artists Essentials</div>
          <div>Periods & Genres</div>
          <div>Music by Mood</div>
          <div>Explore the Instruments</div>
        </div>
      )}

      {currentTab === 'performers' && (
        <div>
          <div onClick={() => navigate(`/browse/conductors`)}>
            Conductors
          </div>
          <div onClick={() => navigate(`/browse/orchestras`)}>
            Orchestras
          </div>
          <div onClick={() => navigate(`/browse/soloists`)}>
            Soloists
          </div>
          <div onClick={() => navigate(`/browse/ensembles`)}>
            Ensembles
          </div>
          <div onClick={() => navigate(`/browse/choirs`)}>
            Choirs
          </div>
        </div>
      )}

      {currentTab === 'instruments' && (
        <div>
          {instruments.map(r => (
            <div
              onClick={() =>
                navigate(`/browse/instrument/${r}`)
              }>
              {r}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Browse
