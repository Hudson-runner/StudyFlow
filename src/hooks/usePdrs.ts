import { useState, useEffect } from 'react'
import { PdrItem } from '../types'
import { fetchPdrs, createPdr, updatePdr, deletePdr } from '../services/api'

export function usePdrs() {
  const [pdrs, setPdrs] = useState<PdrItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = async () => {
    try {
      setLoading(true)
      const data = await fetchPdrs()
      setPdrs(data)
      setError(null)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido'
      setError(message)
      console.error('Erro fetching PDRs:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  const create = async (pdrData: Omit<PdrItem, 'id' | 'createdAt'>) => {
    try {
      const created = await createPdr({
        ...pdrData,
        createdAt: new Date().toISOString(),
      })
      setPdrs(prev => [...prev, created])
      return created
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido'
      setError(message)
      throw err
    }
  }

  const update = async (id: number, updates: Partial<PdrItem>) => {
    try {
      const updated = await updatePdr(id, updates)
      setPdrs(prev => prev.map(p => p.id === id ? updated : p))
      return updated
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido'
      setError(message)
      throw err
    }
  }

  const remove = async (id: number) => {
    try {
      await deletePdr(id)
      setPdrs(prev => prev.filter(p => p.id !== id))
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido'
      setError(message)
      throw err
    }
  }

  return { pdrs, loading, error, refresh, create, update, remove }
}
