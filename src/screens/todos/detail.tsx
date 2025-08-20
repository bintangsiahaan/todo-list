import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import todoApi from '../../services/resources/todo-api'
import TodoForm from '../../components/todo/TodoForm'
import Icon from '../../components/ui/Icon'
import ConfirmModal from '../../components/ui/ConfirmModal'
import { toast } from 'sonner'

export default function TodoDetail() {
  const { id } = useParams()
  type Todo = { id: string; title: string; completed?: boolean }
  const [data, setData] = useState<Todo | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (!id) return
  todoApi.find(id).then((res) => {
    const r = res as unknown;
    let payload: unknown = r;
    if (r && typeof r === 'object') {
      const obj = r as Record<string, unknown>;
      if ('data' in obj && obj['data'] !== undefined) {
        payload = obj['data'];
      } else if ('Data' in obj && obj['Data'] !== undefined) {
        const d = obj['Data'];
        payload = Array.isArray(d) ? (d as unknown[])[0] : d;
      }
    }
    setData(payload as Todo);
  }).catch(console.error)
  }, [id])

  if (!data) return <div>Loading...</div>

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Edit Todo</h2>
        <div className="text-sm text-slate-500">{data.completed ? 'Done' : 'Pending'}</div>
      </div>

      <div className="space-y-3">
        <TodoForm initial={data} id={String(id)} />
        <div>
          <button onClick={() => setShowConfirm(true)} className="px-3 py-1 rounded-md bg-red-600 text-white inline-flex items-center gap-2">
            <Icon name="Trash2" className="h-4 w-4" />
            Delete
          </button>
        </div>
      </div>
      <ConfirmModal
        open={showConfirm}
        title="Delete todo"
        message="Are you sure you want to delete this todo? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        confirmClassName="bg-red-600 text-white"
        onConfirm={async () => {
          await todoApi.delete(String(id))
          toast.success('Todo deleted')
          setShowConfirm(false)
          navigate('/todos')
        }}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  )
}
