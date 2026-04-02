import { FC, FormEvent, useState } from 'react'
import { useReviews } from '../hooks/useReviews'

const Reviews: FC = () => {
  const { reviews, sessions, loading, error, create } = useReviews()
  const [newReview, setNewReview] = useState({ sessionId: 0, notes: '' })
  const [message, setMessage] = useState('')
  const [submitLoading, setSubmitLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!newReview.sessionId || !newReview.notes.trim()) {
      setMessage('Selecione uma sessao e adicione notas')
      return
    }

    setSubmitLoading(true)
    setMessage('')

    try {
      await create(newReview)
      setMessage('Revisao salva!')
      setNewReview({ sessionId: 0, notes: '' })
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Erro ao salvar revisao'
      setMessage(errMsg)
    } finally {
      setSubmitLoading(false)
    }
  }

  if (loading) return <p>Carregando revisoes...</p>
  if (error) return <div className="error">{error}</div>

  return (
    <div className="reviews-page">
      <h2>Revisoes</h2>
      <form onSubmit={handleSubmit} className="review-form">
        {message && (
          <div className={`message ${message.startsWith('Erro') || message.startsWith('Selecione') ? 'message-error' : 'message-success'}`}>
            {message}
          </div>
        )}
        <div>
          <label htmlFor="review-session">Sessao:</label>
          <select
            id="review-session"
            value={newReview.sessionId}
            onChange={(e) => setNewReview({...newReview, sessionId: Number(e.target.value)})}
            required
          >
            <option value="">Selecione sessao</option>
            {sessions.map(s => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="review-notes">Notas:</label>
          <textarea
            id="review-notes"
            value={newReview.notes}
            onChange={(e) => setNewReview({...newReview, notes: e.target.value})}
            placeholder="Notas da revisao..."
            rows={4}
            required
          />
        </div>
        <button type="submit" disabled={submitLoading || !newReview.sessionId}>
          {submitLoading ? 'Salvando...' : 'Salvar Revisao'}
        </button>
      </form>
      <ul className="reviews-list">
        {reviews.map(review => {
          const session = sessions.find(s => s.id === review.sessionId)
          return (
            <li key={review.id}>
              <strong>Sessao:</strong> {session?.title || 'Desconhecida'}
              <br />
              Notas: {review.notes}
              <br />
              Data: {new Date(review.reviewDate).toLocaleDateString('pt-BR')}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Reviews
