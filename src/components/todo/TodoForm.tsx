import React, { useState } from 'react'
import useTodoStore from '../../stores/useTodoStore'
type TodoFormProps = { initial?: { title?: string; description?: string | null }; id?: string; onClose?: () => void }
import { toast } from 'sonner'
import Icon from '../ui/Icon'
import { useNavigate } from 'react-router'

export function TodoForm({ initial, id, onClose }: Readonly<TodoFormProps>) {
  const [title, setTitle] = useState(initial?.title || '')
  const [description, setDescription] = useState(initial?.description ?? '')
  React.useEffect(() => {
    if (initial) {
      if (initial.title !== undefined) setTitle(initial.title || '')
      if (initial.description !== undefined) setDescription(initial.description ?? '')
    }
  }, [initial])
  const { addTodo, updateTodo } = useTodoStore()
  const navigate = useNavigate()

  const [saving, setSaving] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (id) {
        updateTodo(id, { title, description })
          .then(() => toast.success('Todo updated'))
          .catch(() => toast.error('Failed to update todo'))
      } else {
        addTodo({ title, description })
          .then(() => toast.success('Todo created'))
          .catch(() => toast.error('Failed to create todo'))
      }
      if (onClose) {
        onClose()
      } else {
        navigate('/todos')
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 bg-white p-6 rounded-lg shadow">
      <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-2 border rounded" placeholder="Todo title" />
  <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-2 border rounded" placeholder="Description (optional)" />
      <div className="flex gap-3">
        <button type="button" onClick={() => { if (onClose) { onClose(); } else { navigate('/todos'); } }} className="px-4 py-2 rounded-lg bg-gray-100 text-slate-700">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white inline-flex items-center gap-3 shadow-sm disabled:opacity-60">
          <span className="inline-flex items-center justify-center">
            <Icon name="Save" />
          </span>
          <span className="font-medium">{saving ? 'Saving…' : 'Save'}</span>
        </button>
      </div>
    </form>
  )
}

export default TodoForm
