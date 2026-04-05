import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createTask, updateTask, deleteTask } from '../api'
import { toast } from 'react-hot-toast'

export function useTaskMutations() {
  const queryClient = useQueryClient()

  const createMutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      toast.success('Task created successfully')
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`)
    }
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: any }) => updateTask(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      toast.success('Task updated')
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`)
    }
  })

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      toast.success('Task deleted')
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`)
    }
  })

  return {
    createMutation,
    updateMutation,
    deleteMutation
  }
}
