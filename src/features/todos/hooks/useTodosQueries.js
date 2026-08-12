import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as todoService from '../services/todoService.js'

const TODOS_KEY = ['todos']

export function useTodosQuery() {
  return useQuery({
    queryKey: TODOS_KEY,
    queryFn: todoService.fetchTodos,
  })
}

export function useAddTodoMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: todoService.addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODOS_KEY })
    },
  })
}

export function useToggleTodoMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: todoService.toggleTodo,
    onMutate: async ({ id, isCompleted }) => {
      await queryClient.cancelQueries({ queryKey: TODOS_KEY })
      const previousTodos = queryClient.getQueryData(TODOS_KEY)

      queryClient.setQueryData(TODOS_KEY, (old) =>
        old?.map((todo) =>
          todo.id === id ? { ...todo, is_completed: isCompleted } : todo
        )
      )

      return { previousTodos }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(TODOS_KEY, context.previousTodos)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: TODOS_KEY })
    },
  })
}

export function useDeleteTodoMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: todoService.deleteTodo,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: TODOS_KEY })
      const previousTodos = queryClient.getQueryData(TODOS_KEY)

      queryClient.setQueryData(TODOS_KEY, (old) =>
        old?.filter((todo) => todo.id !== id)
      )

      return { previousTodos }
    },
    onError: (_err, _id, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(TODOS_KEY, context.previousTodos)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: TODOS_KEY })
    },
  })
}
