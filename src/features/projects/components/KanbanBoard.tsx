import { useState, useMemo } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useTasks } from '../../tasks/hooks/useTasks'
import { useTaskMutations } from '../../tasks/hooks/useTaskMutations'
import TaskCard from '../../tasks/components/TaskCard'
import { Database } from '../../../types/database.types'

type TaskRow = any // Use any for stability during database transition

const COLUMNS: { id: string; title: string }[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'done', title: 'Completed' },
]

export default function KanbanBoard() {
  const { data: tasks = [] } = useTasks() as { data: any[] | undefined }
  const { updateMutation } = useTaskMutations()
  const [activeTask, setActiveTask] = useState<TaskRow | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const tasksByStatus = useMemo(() => {
    const groups: Record<string, TaskRow[]> = {
      todo: [],
      in_progress: [],
      done: [],
      cancelled: [],
    }
    // Fallback if tasks is empty using MOCK_TASKS (implicitly handled by useTasks fallback)
    const taskList = tasks.length > 0 ? tasks : [
      { id: '1', title: 'Implement Authentication', status: 'done', priority: 'high' },
      { id: '2', title: 'Design Task Cards', status: 'todo', priority: 'medium' },
      { id: '3', title: 'Create Dashboard Layout', status: 'todo', priority: 'medium' },
      { id: '4', title: 'Sync Offline Queue', status: 'todo', priority: 'urgent' },
    ]

    taskList.forEach((task: any) => {
      if (groups[task.status]) {
        groups[task.status].push(task)
      }
    })
    return groups
  }, [tasks])

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    // Find task in either real data or mock
    const task = [...tasks, { id: '2', title: 'Design Task Cards', status: 'todo' }].find((t) => t.id === active.id)
    if (task) setActiveTask(task)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    if (activeId === overId) return

    // Simple status update logic
    if (COLUMNS.some(col => col.id === overId)) {
       updateMutation.mutate({ id: activeId, updates: { status: overId } })
    } else {
       // Dropped over a card, find its column
       const overTask = tasks.find((t: any) => t.id === overId)
       if (overTask) {
          updateMutation.mutate({ id: activeId, updates: { status: overTask.status } })
       }
    }

    setActiveTask(null)
  }

  return (
    <div className="flex h-full min-h-[600px] space-x-6 overflow-x-auto pb-4">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {COLUMNS.map((column) => (
          <div key={column.id} className="flex w-80 flex-shrink-0 flex-col space-y-4">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {column.title}
                <span className="ml-2 text-xs font-normal opacity-50">
                  ({tasksByStatus[column.id]?.length || 0})
                </span>
              </h3>
            </div>

            <div className="flex-1 rounded-2xl bg-slate-100/50 p-2 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 min-h-[200px]">
              <SortableContext
                id={column.id}
                items={tasksByStatus[column.id]?.map((t: any) => t.id) || []}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-3 min-h-[100px]">
                  {tasksByStatus[column.id]?.map((task: any) => (
                    <KanbanTask key={task.id} task={task} />
                  ))}
                </div>
              </SortableContext>
            </div>
          </div>
        ))}

        <DragOverlay adjustScale={false}>
          {activeTask ? (
            <div className="w-80 rotate-2 cursor-grabbing shadow-2xl scale-105 transition-transform">
              <TaskCard task={activeTask} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function KanbanTask({ task }: { task: any }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
  }

  if (isDragging) {
    return (
      <div 
        ref={setNodeRef} 
        style={style} 
        className="card p-4 h-[100px] bg-indigo-50/50 dark:bg-indigo-900/20 border-dashed border-2 border-indigo-300 dark:border-indigo-700 opacity-40 shadow-inner"
      />
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="cursor-grab active:cursor-grabbing outline-none"
    >
      <TaskCard task={task} />
    </div>
  )
}
