import { supabase } from '../../../lib/supabase'
import { Database } from '../../../types/database.types'

type Task = Database['public']['Tables']['tasks']['Row']
type TaskInsert = Database['public']['Tables']['tasks']['Insert']
type TaskUpdate = Database['public']['Tables']['tasks']['Update']

export async function getTasks() {
  const { data, error } = await (supabase as any)
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export async function createTask(task: TaskInsert) {
  const { data, error } = await (supabase as any)
    .from('tasks')
    .insert(task as any)
    .select()
    .single()
  
  if (error) throw error
  return data
}

export async function updateTask(id: string, updates: TaskUpdate) {
  const { data, error } = await (supabase as any)
    .from('tasks')
    .update(updates as any)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data
}

export async function deleteTask(id: string) {
  const { error } = await (supabase as any)
    .from('tasks')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}
