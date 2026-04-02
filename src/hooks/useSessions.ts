import { useState, useEffect } from 'react'
import { Session } from '../types'
import { fetchSessions, createSession, updateSession, deleteSession } from '../services/api'

export function useSessions() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = async () => {
    try {
      setLoading(true)
      const data = await fetchSessions()
      setSessions(data)
      setError(null)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido'
      setError(message)
      console.error('Erro fetching sessions:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  const create = async (sessionData: Omit<Session, 'id' | 'createdAt'>) => {
    try {
      const created = await createSession({
        ...sessionData,
        createdAt: new Date().toISOString(),
      })
      setSessions(prev => [...prev, created])
      return created
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido'
      setError(message)
      throw err
    }
  }

  const update = async (id: number, updates: Partial<Session>) => {
    try {
      const updated = await updateSession(id, updates)
      setSessions(prev => prev.map(s => s.id === id ? updated : s))
      return updated
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido'
      setError(message)
      throw err
    }
  }

  const remove = async (id: number) => {
    try {
      await deleteSession(id)
      setSessions(prev => prev.filter(s => s.id !== id))
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido'
      setError(message)
      throw err
    }
  }

  return { sessions, loading, error, refresh, create, update, remove }
}
