export interface Target {
  id: number
  name: string
  amount: number
  created_at: string
  updated_at: string
}

export interface LocalTransaction {
  id: number
  target_id: number
  amount: number
  observation: string | null
  created_at: string
  updated_at: string
}
