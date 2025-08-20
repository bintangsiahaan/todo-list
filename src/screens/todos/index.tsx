import { useMemo, useState, useEffect } from 'react'
type Todo = { id: string; title: string; completed?: boolean; status?: 'completed'|'pending' }
import { TodoList } from '../../components/todo/TodoList'
import useTodoStore from '../../stores/useTodoStore'
import { useNavigate } from 'react-router'
import StatsCard from '../../components/todo/StatsCard'
import Icon from '../../components/ui/Icon'

export default function TodosScreen() {
  const todos = useTodoStore((s) => s.todos)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = todos.filter((t: Todo) => {
      const status = t.status ?? (t.completed ? 'completed' : 'pending');
      if (filter === 'completed' && status !== 'completed') return false;
      if (filter === 'pending' && status !== 'pending') return false;
      if (!q) return true;
      return String(t.title).toLowerCase().includes(q);
    }) as Todo[];
  return list;
  }, [todos, query, filter]);

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  useEffect(() => setPage(1), [filtered])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  const navigate = useNavigate()

  const openNew = () => {
    navigate('/todos/new')
  }

  const openDetail = (t: Todo) => {
    navigate(`/todos/${t.id}`)
  }

  return (
  <div className="w-full px-8 sm:px-20 py-8">
      <div className="mb-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          <span className="text-slate-900">Todo</span>{' '}
          <span className="text-sky-600">Manager</span>
        </h1>
        <p className="mt-3 text-slate-500">Stay organized and productive with your personal task manager</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatsCard title="Total Tasks" value={todos.length} iconName="Filter" iconBg="bg-sky-500" />
        <StatsCard title="Completion Rate" value={`${Math.round((todos.filter(t => t.completed).length / Math.max(1, todos.length)) * 100)}%`} iconName="Filter" iconBg="bg-violet-500" />
        <StatsCard title="Active Tasks" value={todos.filter(t => !t.completed).length} iconName="PlusSquare" iconBg="bg-orange-500" />
        <StatsCard title="Completed" value={todos.filter(t => t.completed).length} iconName="CheckSquare" iconBg="bg-green-500" />
      </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Your Tasks</h1>
        <button onClick={openNew} className="inline-flex items-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-lg shadow-sm hover:bg-sky-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New Task
        </button>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <div className="flex items-stretch border border-slate-200 rounded-2xl overflow-hidden">
            <input
              placeholder="Search todos ..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 border-0 px-4 py-3 text-sm placeholder:opacity-70"
            />
            <button type="button" aria-label="Search" onClick={() => { /* optional: focus or trigger search */ }} className="bg-sky-600 hover:bg-sky-700 text-white px-5 flex items-center justify-center">
              <Icon name="Search" className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-md ${filter === 'all' ? 'bg-sky-100' : 'bg-gray-100'}`}>All</button>
          <button onClick={() => setFilter('pending')} className={`px-4 py-2 rounded-md ${filter === 'pending' ? 'bg-sky-100' : 'bg-gray-100'}`}>Pending</button>
          <button onClick={() => setFilter('completed')} className={`px-4 py-2 rounded-md ${filter === 'completed' ? 'bg-sky-100' : 'bg-gray-100'}`}>Completed</button>
        </div>

        <TodoList items={paginated} onOpenDetail={openDetail} />

        {total === 0 ? (
          <div className="py-10">
            <div className="text-center text-slate-600">No Task</div>
          </div>
        ) : null}

        <div className="flex items-center justify-end gap-4 mt-4">
          <div className="flex items-center gap-2 text-sm">
            <span className="mr-2">Items per page</span>
            <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))} className="border rounded px-2 py-1">
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
            <span className="ml-4 text-slate-500">Page {page} of {totalPages}</span>
          </div>

          <div className="flex items-center gap-2">
            <button className="px-3 py-1 rounded bg-gray-100" onClick={() => setPage(1)} disabled={page === 1}>{'|<'}</button>
            <button className="px-3 py-1 rounded bg-gray-100" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>{'<'}</button>
            <button className="px-3 py-1 rounded bg-gray-100" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>{'>'}</button>
            <button className="px-3 py-1 rounded bg-gray-100" onClick={() => setPage(totalPages)} disabled={page === totalPages}>{'>|'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
