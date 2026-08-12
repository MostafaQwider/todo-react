import { supabase } from '../../../core/supabase/client.js'
import { CURRENT_USER_ID } from '../../../core/constants/config.js'

export async function fetchTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .eq('user_id', CURRENT_USER_ID)
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data
}

export async function addTodo(title) {
  const { data, error } = await supabase
    .from('todos')
    .insert({ title, user_id: CURRENT_USER_ID })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function toggleTodo({ id, isCompleted }) {
  const { data, error } = await supabase
    .from('todos')
    .update({ is_completed: isCompleted })
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function deleteTodo(id) {
  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
}
