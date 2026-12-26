import { Navigate } from 'react-router-dom'
import api from '../api'
import { useQuery } from '../hooks'

const RequireAuth = ({ children }) => {
  const { data: me, status } = useQuery({
    queryKey: ['me'],
    queryFn: api.me,
  })

  if (status === 'pending' || status === 'idle')
    return 'Loading...'
  if (!me) return <Navigate to="/" replace></Navigate>

  return children
}

export default RequireAuth
