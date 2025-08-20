import React, { useEffect } from 'react'
type Todo = {
  id: string
  title: string
  description?: string | null
  is_completed?: boolean | null
  completed?: boolean
  created_at?: string
  updated_at?: string
}

function formatDateNice(iso?: string) {
  if (!iso) return ''
  try {
    const date = new Date(iso)
    const diff = Date.now() - date.getTime()
    const sec = Math.floor(diff / 1000)
    if (sec < 60) return `${sec}s ago`
    const min = Math.floor(sec / 60)
    if (min < 60) return `${min}m ago`
    const hour = Math.floor(min / 60)
    if (hour < 24) return `${hour}h ago`
    const day = Math.floor(hour / 24)
    if (day < 7) return `${day}d ago`
    return date.toLocaleString()
  } catch {
    return ''
  }
}
import { Card, CardHeader, CardAction } from '../ui/card'
import useTodoStore from '../../stores/useTodoStore'
import { Link } from 'react-router'
import Icon from '../ui/Icon'
import ConfirmModal from '../ui/ConfirmModal'
import { toast } from 'sonner'

type Props = Readonly<{
  items?: Todo[]
  onOpenDetail?: (todo: Todo) => void
}>

export function TodoList({ items, onOpenDetail }: Props) {
  const { todos, fetchTodos, loading, removeTodo, updateTodo } = useTodoStore()

  useEffect(() => {
    if (!todos || todos.length === 0) {
      fetchTodos()
    }
  }, [fetchTodos, todos])

  if (loading) return <div>Loading...</div>

  const list = items ?? todos

  return (
    <div className="space-y-3">
      {list.map((t: Todo) => (
        <Card key={t.id}>
          <CardHeader>
            <div className="w-full flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={Boolean(t.completed)}
                  onChange={async (e) => {
                    try {
                      await updateTodo(String(t.id), { completed: e.target.checked })
                      toast.success('Status updated')
                    } catch (err) {
                        let msg: string
                      if (err instanceof Error) {
                        msg = err.message
                      } else if (typeof err === 'string') {
                        msg = err
                      } else {
                        try {
                          msg = JSON.stringify(err)
                        } catch {
                          msg = String(err)
                        }
                      }
                      toast.error(msg)
                    }
                  }}
                  className="h-4 w-4"
                />
                <div>
                  <div className="font-medium">
                    <Link to={`/todos/${t.id}`} className={t.completed ? 'line-through text-slate-400' : ''}>{t.title}</Link>
                  </div>
                  {t.description ? (
                    <div className="text-sm text-slate-500 mt-1">{t.description}</div>
                  ) : null}
                  <div className="text-xs text-slate-400 mt-1">{t.created_at ? formatDateNice(t.created_at) : ''}</div>
                </div>
              </div>

              <CardAction>
                <div className="relative">
                  <ActionsDropdown onDetail={() => onOpenDetail?.(t)} onDelete={async () => {
                    await removeTodo(String(t.id))
                    toast.success('Todo deleted')
                  }} />
                </div>
              </CardAction>
            </div>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}

export default TodoList
function ActionsDropdown({ onDetail, onDelete }: Readonly<{ onDetail?: () => void; onDelete?: () => void }>) {
  const [open, setOpen] = React.useState(false)
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const ref = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    function handleDocClick(e: MouseEvent | TouchEvent) {
      if (!ref.current) return
      const target = e.target as Node
      if (open && !ref.current.contains(target)) {
        setOpen(false)
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        setConfirmOpen(false)
      }
    }
    document.addEventListener('mousedown', handleDocClick)
    document.addEventListener('touchstart', handleDocClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleDocClick)
      document.removeEventListener('touchstart', handleDocClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative inline-block text-left">
      <button onClick={() => setOpen((v) => !v)} className="inline-flex items-center gap-2 bg-sky-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-sky-700">
        <Icon name="Settings" className="h-4 w-4" />
        <span className="text-sm font-medium">Actions</span>
        <Icon name="ChevronDown" className="h-3 w-3" />
      </button>

      {open ? (
        <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-md z-10">
          <button onClick={() => { setOpen(false); onDetail?.(); }} className="w-full text-left px-4 py-2 hover:bg-slate-100 focus:bg-slate-100 focus:outline-none cursor-pointer transition-colors duration-150 flex items-center gap-2">
            <Icon name="Eye" className="h-4 w-4" />
            <span className="text-sm">Detail</span>
          </button>
          <button onClick={() => { setOpen(false); setConfirmOpen(true); }} className="w-full text-left px-4 py-2 hover:bg-red-50 focus:bg-red-50 focus:outline-none cursor-pointer transition-colors duration-150 flex items-center gap-2 text-red-600">
            <Icon name="Trash2" className="h-4 w-4" />
            <span className="text-sm">Delete</span>
          </button>
        </div>
      ) : null}

      <ConfirmModal
        open={confirmOpen}
        title="Delete todo"
        message="Are you sure you want to delete this todo? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        confirmClassName="bg-red-600 text-white"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={async () => { await Promise.resolve(onDelete?.()); setConfirmOpen(false); setOpen(false); }}
      />
    </div>
  )
}
