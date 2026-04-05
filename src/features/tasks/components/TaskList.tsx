import { useState } from 'react'
import { Plus, Search, Filter, Loader2 } from 'lucide-react'
import { toast } from 'react-hot-toast'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import Modal from '../../../components/ui/Modal'
import TaskCard from './TaskCard'
import TaskForm from './TaskForm'
import { useTasks } from '../hooks/useTasks'
import { useTaskMutations } from '../hooks/useTaskMutations'
import { Database } from '../../../types/database.types'

type TaskRow = Database['public']['Tables']['tasks']['Row']

// Mock Data for fallback
const MOCK_TASKS = [
  { id: '1', title: 'Implement Authentication', description: 'Setup Supabase auth flow with magic links', status: 'done', priority: 'high', due_date: '2025-04-10' },
  { id: '2', title: 'Design Task Cards', description: 'Create premium task card UI with animations', status: 'todo', priority: 'medium', due_date: '2025-04-05' },
  { id: '3', title: 'Create Dashboard Layout', description: 'Mobile responsive shell for the application', status: 'todo', priority: 'medium', due_date: '2025-04-05' },
  { id: '4', title: 'Sync Offline Queue', description: 'Handle background syncing with service workers', status: 'todo', priority: 'urgent', due_date: '2025-05-12' },
]

export default function TaskList() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<TaskRow | null>(null)
  
  const { data: tasks = [], isLoading } = useTasks()
  const { createMutation, updateMutation } = useTaskMutations()

  // Use real data if available, otherwise mock
  const displayTasks = (tasks.length > 0 ? tasks : MOCK_TASKS) as any[]

  const filteredTasks = displayTasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleTaskSubmit = async (data: any) => {
    try {
      if (editingTask) {
        await updateMutation.mutateAsync({ id: editingTask.id, updates: data })
      } else {
        await createMutation.mutateAsync(data)
      }
      handleCloseModal()
    } catch (err) {
      console.error('Failed to submit task:', err)
    }
  }

  const handleEditTask = (task: TaskRow) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTask(null)
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-4">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        <p className="text-slate-500 font-medium">Fetching your tasks...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
           <Input 
             placeholder="Search tasks..." 
             leftIcon={<Search className="h-4 w-4" />}
             value={searchQuery}
             onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
           />
        </div>
        <div className="flex items-center space-x-2">
           <Button variant="outline" size="sm" leftIcon={<Filter className="h-4 w-4" />}>
             Filter
           </Button>
           <Button 
             size="sm" 
             leftIcon={<Plus className="h-4 w-4" />}
             onClick={() => setIsModalOpen(true)}
           >
              Add Task
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} onEdit={handleEditTask} />
          ))
        ) : (
          <div className="col-span-full card p-10 flex flex-col items-center justify-center text-slate-400 border-dashed">
             <Search className="h-10 w-10 mb-4 opacity-20" />
             <p className="text-sm font-medium">No tasks found matching your search.</p>
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTask ? "Edit Task" : "Create New Task"}
      >
        <TaskForm 
          initialData={(editingTask as any) || undefined}
          onSubmit={handleTaskSubmit}
          onCancel={handleCloseModal}
          isLoading={createMutation.isPending || updateMutation.isPending}
        />
      </Modal>
    </div>
  )
}
