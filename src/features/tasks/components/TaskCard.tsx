import { Database } from '../../../types/database.types'
import { Calendar, CheckCircle2, Circle, MoreVertical, Pencil, Trash2 } from 'lucide-react'
import { clsx } from 'clsx'
import { useTaskMutations } from '../hooks/useTaskMutations'
import Dropdown, { DropdownItem } from '../../../components/ui/Dropdown'

type TaskRow = Database['public']['Tables']['tasks']['Row']

interface TaskCardProps {
  task: TaskRow
  onEdit?: (task: TaskRow) => void
}

export default function TaskCard({ task, onEdit }: TaskCardProps) {
  const { updateMutation, deleteMutation } = useTaskMutations()
  const isCompleted = task.status === 'done'

  const priorityColors = {
    none: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    low: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    medium: 'bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
    high: 'bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400',
    urgent: 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400',
  }

  const handleStatusToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    updateMutation.mutate({
      id: task.id,
      updates: { status: isCompleted ? 'todo' : 'done' }
    })
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteMutation.mutate(task.id)
    }
  }

  return (
    <div className="card p-4 transition-all hover:translate-y-[-2px] hover:shadow-premium-md group bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <button 
            onClick={handleStatusToggle}
            className={clsx(
              "mt-1 flex-shrink-0 transition-colors",
              isCompleted ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
            )}
          >
            {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
          </button>
          <div className="flex-1 min-w-0">
            <h4 className={clsx(
              "text-sm font-semibold truncate transition-all duration-300",
              isCompleted ? "text-slate-400 line-through" : "text-slate-800 dark:text-slate-200"
            )}>
              {task.title}
            </h4>
            {task.description && (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                {task.description}
              </p>
            )}
          </div>
        </div>
        
        <Dropdown 
          trigger={
            <button className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800">
               <MoreVertical className="h-4 w-4" />
            </button>
          }
        >
          <DropdownItem onClick={() => onEdit?.(task)} icon={<Pencil />}>Edit Task</DropdownItem>
          <DropdownItem onClick={handleDelete} variant="danger" icon={<Trash2 />}>Delete Task</DropdownItem>
        </Dropdown>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
           {task.priority !== 'none' && (
             <span className={clsx(
               "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
               priorityColors[task.priority as keyof typeof priorityColors]
             )}>
               {task.priority}
             </span>
           )}
           {task.due_date && (
             <div className="flex items-center space-x-1 text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded dark:bg-slate-800">
                <Calendar className="h-3 w-3" />
                <span>{new Date(task.due_date).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
             </div>
           )}
        </div>
      </div>
    </div>
  )
}
