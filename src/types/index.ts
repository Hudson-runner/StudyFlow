export type Page = 'home' | 'reviews' | 'pdr'

export interface Session {
  id: number
  title: string
  status: 'pendente' | 'concluída' | 'adiada'
  timePlanned: number // minutos
  timeSpent: number // minutos
  difficulty: number // 1-10
  createdAt: string // ISO date
}

export interface Review {
  id: number
  sessionId: number
  notes: string
  reviewDate: string
}

export interface PdrItem {
  id: number
  title: string
  priority: 'baixa' | 'média' | 'alta'
  status: 'pendente' | 'em-progresso' | 'concluída'
  dueDate: string // ISO date
  notes?: string
  createdAt: string // ISO date
}
