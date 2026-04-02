import { FC, useState } from 'react'
import { Session } from '../types'

interface SessionListProps {
  sessions: Session[]
  loading: boolean
  onUpdate: (id: number, updates: Partial<Session>) => Promise<Session>
  onDelete: (id: number) => Promise<void>
}

const SessionList: FC<SessionListProps> = ({
  sessions,
  loading,
  onUpdate,
  onDelete
}) => {
  const [confirmingId, setConfirmingId] = useState<number | null>(null)

  const handleUpdate = (id: number, newStatus: Session['status']) => {
    onUpdate(id, { status: newStatus }).catch(console.error)
  }

  const handleDelete = (id: number) => {
    if (confirmingId === id) {
      onDelete(id).catch(console.error)
      setConfirmingId(null)
    } else {
      setConfirmingId(id)
    }
  }

  if (loading) return <p>Carregando sessoes...</p>

  return (
    <div className="session-list">
      <h2>Suas Sessoes de Estudo</h2>
      {sessions.length === 0 ? (
        <p>Nenhuma sessao. Adicione uma!</p>
      ) : (
        <ul>
          {sessions.map(session => (
            <li key={session.id} className={`session ${session.status}`}>
              <strong>{session.title}</strong>
              <br />
              Status: <span className={`status-badge ${session.status}`}>{session.status}</span>
              <br />
              Tempo: {session.timeSpent}/{session.timePlanned} min
              <br />
              Dificuldade: {session.difficulty}/10
              <br />
              Criado: {new Date(session.createdAt).toLocaleDateString('pt-BR')}
              <div className="session-actions">
                {session.status === 'pendente' && (
                  <>
                    <button onClick={() => handleUpdate(session.id, 'concluída')} className="btn-primary" aria-label={`Concluir sessao ${session.title}`}>Concluir</button>
                    <button onClick={() => handleUpdate(session.id, 'adiada')} className="btn-warning" aria-label={`Adiar sessao ${session.title}`}>Adiar</button>
                  </>
                )}
                <button
                  onClick={() => handleDelete(session.id)}
                  className="btn-danger"
                  aria-label={`Excluir sessao ${session.title}`}
                  onBlur={() => setConfirmingId(null)}
                >
                  {confirmingId === session.id ? 'Confirmar?' : 'Excluir'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SessionList
