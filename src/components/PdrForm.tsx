import { FC, useState } from 'react'
import { PdrItem } from '../types'

interface PdrFormProps {
  onCreate: (data: Omit<PdrItem, 'id' | 'createdAt'>) => Promise<unknown>
}

const PdrForm: FC<PdrFormProps> = ({ onCreate }) => {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<PdrItem['priority']>('média')
  const [status, setStatus] = useState<PdrItem['status']>('pendente')
  const [dueDate, setDueDate] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      await onCreate({ title, priority, status, dueDate, notes })
      setMessage('PDR adicionado!')
      setTitle('')
      setPriority('média')
      setStatus('pendente')
      setDueDate('')
      setNotes('')
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Erro ao adicionar PDR'
      setMessage(errMsg)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value
    if (val === 'baixa' || val === 'média' || val === 'alta') {
      setPriority(val)
    }
  }

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value
    if (val === 'pendente' || val === 'em-progresso' || val === 'concluída') {
      setStatus(val)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="pdr-form">
      <h3>Nova Tarefa PDR</h3>
      {message && (
        <div className={`message ${message.startsWith('Erro') ? 'message-error' : 'message-success'}`}>
          {message}
        </div>
      )}
      <div>
        <label htmlFor="pdr-title">Titulo:</label>
        <input
          id="pdr-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Ex: Implementar login"
        />
      </div>
      <div>
        <label htmlFor="pdr-priority">Prioridade:</label>
        <select id="pdr-priority" value={priority} onChange={handlePriorityChange}>
          <option value="baixa">Baixa</option>
          <option value="média">Media</option>
          <option value="alta">Alta</option>
        </select>
      </div>
      <div>
        <label htmlFor="pdr-status">Status inicial:</label>
        <select id="pdr-status" value={status} onChange={handleStatusChange}>
          <option value="pendente">Pendente</option>
          <option value="em-progresso">Em Progresso</option>
          <option value="concluída">Concluida</option>
        </select>
      </div>
      <div>
        <label htmlFor="pdr-due-date">Data limite:</label>
        <input
          id="pdr-due-date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="pdr-notes">Notas (opcional):</label>
        <textarea
          id="pdr-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Detalhes da tarefa..."
          rows={3}
        />
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Adicionando...' : 'Adicionar PDR'}
      </button>
    </form>
  )
}

export default PdrForm
