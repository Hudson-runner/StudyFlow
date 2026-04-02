import { FC, useState } from 'react'
import { Session } from '../types'

interface SessionFormProps {
  onCreate: (data: Omit<Session, 'id' | 'createdAt'>) => Promise<unknown>
}

const SessionForm: FC<SessionFormProps> = ({ onCreate }) => {
  const [title, setTitle] = useState('')
  const [timePlanned, setTimePlanned] = useState(60)
  const [timeSpent, setTimeSpent] = useState(0)
  const [difficulty, setDifficulty] = useState(5)
  const [status, setStatus] = useState<Session['status']>('pendente')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      await onCreate({ title, status, timePlanned, timeSpent, difficulty })
      setMessage('Sessao adicionada!')
      setTitle('')
      setTimePlanned(60)
      setTimeSpent(0)
      setDifficulty(5)
      setStatus('pendente')
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Erro ao adicionar sessao'
      setMessage(errMsg)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value
    if (val === 'pendente' || val === 'concluída' || val === 'adiada') {
      setStatus(val)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="session-form">
      <h3>Nova Sessao de Estudo</h3>
      {message && (
        <div className={`message ${message.startsWith('Erro') ? 'message-error' : 'message-success'}`}>
          {message}
        </div>
      )}
      <div>
        <label htmlFor="session-title">Titulo:</label>
        <input
          id="session-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Ex: Hooks React"
        />
      </div>
      <div>
        <label htmlFor="session-time-planned">Tempo planejado (min):</label>
        <input
          id="session-time-planned"
          type="number"
          value={timePlanned}
          onChange={(e) => setTimePlanned(Number(e.target.value))}
          min="15"
          max="240"
        />
      </div>
      <div>
        <label htmlFor="session-time-spent">Tempo gasto inicial (min):</label>
        <input
          id="session-time-spent"
          type="number"
          value={timeSpent}
          onChange={(e) => setTimeSpent(Number(e.target.value))}
          min="0"
          max={timePlanned}
        />
      </div>
      <div>
        <label htmlFor="session-difficulty">Dificuldade (1-10):</label>
        <input
          id="session-difficulty"
          type="number"
          value={difficulty}
          onChange={(e) => setDifficulty(Number(e.target.value))}
          min="1"
          max="10"
        />
      </div>
      <div>
        <label htmlFor="session-status">Status inicial:</label>
        <select id="session-status" value={status} onChange={handleStatusChange}>
          <option value="pendente">Pendente</option>
          <option value="concluída">Concluida</option>
          <option value="adiada">Adiada</option>
        </select>
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Adicionando...' : 'Adicionar Sessao'}
      </button>
    </form>
  )
}

export default SessionForm
