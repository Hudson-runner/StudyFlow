import { useState, useEffect } from 'react'
import { Review, Session } from '../types'
import { fetchReviews, fetchSessionsForReviews, createReview } from '../services/api'

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = async () => {
    try {
      setLoading(true)
      const [reviewsData, sessionsData] = await Promise.all([
        fetchReviews(),
        fetchSessionsForReviews()
      ])
      setReviews(reviewsData)
      setSessions(sessionsData)
      setError(null)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido'
      setError(message)
      console.error('Erro fetching reviews/sessions:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  const create = async (reviewData: Omit<Review, 'id' | 'reviewDate'>) => {
    try {
      const created = await createReview({
        ...reviewData,
        reviewDate: new Date().toISOString(),
      })
      setReviews(prev => [...prev, created])
      return created
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido'
      setError(message)
      throw err
    }
  }

  return { reviews, sessions, loading, error, refresh, create }
}
