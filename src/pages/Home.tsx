import { FC } from 'react'
import SessionForm from '../components/SessionForm'
import SessionList from '../components/SessionList'
import { useSessions } from '../hooks/useSessions'

const Home: FC = () => {
  const { sessions, loading, error, create, update, remove } = useSessions()

  return (
    <div className="home">
      {error && <div className="error">{error}</div>}
      <SessionForm onCreate={create} />
      <SessionList
        sessions={sessions}
        loading={loading}
        onUpdate={update}
        onDelete={remove}
      />
    </div>
  )
}

export default Home
