import { FC, useState } from 'react'
import { PdrItem } from '../types'

interface PdrListProps {
  pdrs: PdrItem[]
  loading: boolean
  onUpdate: (id: number, updates: Partial<PdrItem>) => Promise<PdrItem>
  onDelete: (id: number) => Promise<void>
}

function isOverdue(dueDate: string, status: string): boolean {
  return status !== 'concluída' && new Date(dueDate) < new Date()
}

const PdrList: FC<PdrListProps> = ({
  pdrs,
  loading,
  onUpdate,
  onDelete
}) => {
  const [confirmingId, setConfirmingId] = useState<number | null>(null)

  const handleUpdate = (id: number, newStatus: PdrItem['status']) => {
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

  if (loading) return <p>Carregando PDRs...</p>

  return (
    <div className="pdr-list">
      <h2>Seu Roadmap PDR</h2>
      {pdrs.length === 0 ? (
        <p>Nenhum PDR. Adicione um!</p>
      ) : (
        <ul>
          {pdrs.map(pdr => (
            <li key={pdr.id} className={`pdr ${pdr.status} ${pdr.priority} ${isOverdue(pdr.dueDate, pdr.status) ? 'overdue' : ''}`}>
              <strong>{pdr.title}</strong>
              {isOverdue(pdr.dueDate, pdr.status) && (
                <span className="overdue-badge">Atrasado</span>
              )}
              <br />
              Prioridade: <span className={`priority-badge ${pdr.priority}`}>{pdr.priority.toUpperCase()}</span>
              Status: <span className={`status-badge ${pdr.status}`}>{pdr.status}</span>
              <br />
              Prazo: {new Date(pdr.dueDate).toLocaleDateString('pt-BR')}
              <br />
              Criado: {new Date(pdr.createdAt).toLocaleDateString('pt-BR')}
              {pdr.notes && (
                <>
                  <br />
                  Notas: {pdr.notes}
                </>
              )}
              <div className="pdr-actions">
                {pdr.status === 'pendente' && (
                  <button
                    onClick={() => handleUpdate(pdr.id, 'em-progresso')}
                    className="btn-progress"
                    aria-label={`Iniciar tarefa ${pdr.title}`}
                  >
                    Iniciar
                  </button>
                )}
                {pdr.status === 'em-progresso' && (
                  <button
                    onClick={() => handleUpdate(pdr.id, 'concluída')}
                    className="btn-primary"
                    aria-label={`Concluir tarefa ${pdr.title}`}
                  >
                    Concluir
                  </button>
                )}
                <button
                  onClick={() => handleDelete(pdr.id)}
                  className="btn-danger"
                  aria-label={`Excluir tarefa ${pdr.title}`}
                  onBlur={() => setConfirmingId(null)}
                >
                  {confirmingId === pdr.id ? 'Confirmar?' : 'Excluir'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default PdrList
