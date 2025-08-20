import { create } from 'zustand'
import todoApiDefault from '../services/resources/todo-api'
type TodoApiType = typeof todoApiDefault
const todoApi: TodoApiType = todoApiDefault


type Todo = {
  id: string
  title: string
  description?: string | null
  is_completed?: boolean | null
  completed?: boolean
  created_at?: string
  updated_at?: string
}

type RawTodo = {
  id?: number | string
  _id?: string
  title?: string
  name?: string
  description?: string | null
  is_completed?: boolean | null
  created_at?: string
  updated_at?: string
}

type State = {
  todos: Todo[]
  loading: boolean
  fetchTodos: () => Promise<void>
  addTodo: (payload: Partial<Todo>) => Promise<void>
  updateTodo: (id: string, payload: Partial<Todo>) => Promise<void>
  removeTodo: (id: string) => Promise<void>
}

export const useTodoStore = create<State>((set, get) => ({
  todos: [],
  loading: false,
  fetchTodos: async () => {
    set({ loading: true })
    try {
  const { DEFAULT_FETCH_LIMIT } = await import('@/lib/contants')
  const res = await todoApi.get({ limit: DEFAULT_FETCH_LIMIT, offset: 0 })
      let data: unknown = []
      if (Array.isArray(res)) {
        data = res
      } else if (typeof res === 'object' && res !== null) {
        const obj = res as Record<string, unknown>
        data = obj.Data ?? obj.data ?? obj.items ?? []
      }
      const todos = (Array.isArray(data) ? data : [])
        .map((t: RawTodo) => {
          const isCompleted = t.is_completed === true
          return {
            id: String(t.id ?? t._id ?? ''),
            title: String(t.title || t.name || ''),
            description: t.description ?? null,
            is_completed: t.is_completed ?? null,
            completed: Boolean(isCompleted),
            created_at: t.created_at,
            updated_at: t.updated_at,
          } as Todo
        })
      set({ todos })
    } catch (e) {
      console.error(e)
    } finally {
      set({ loading: false })
    }
  },
  addTodo: async (payload) => {
    const tempId = `tmp-${Date.now()}`
    const tempItem: Todo = {
      id: tempId,
      title: String(payload.title ?? ''),
      description: payload.description ?? null,
      is_completed: payload.completed ?? null,
      completed: Boolean(payload.completed ?? false),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    set((state: State) => ({ todos: [tempItem, ...state.todos] }))
    try {
      const body = {
        title: payload.title,
        description: payload.description || '',
        is_completed: Boolean(payload.completed === true),
      }
      const created = await todoApi.store(body)
      const item: Todo = {
        id: String(created.id ?? created._id ?? ''),
        title: created.title || payload.title || '',
        description: created.description ?? (payload.description ?? null),
        is_completed: created.is_completed ?? null,
        completed: Boolean(created.is_completed ?? false),
        created_at: created.created_at,
        updated_at: created.updated_at,
      }
      set((state: State) => ({ todos: state.todos.map((t) => (t.id === tempId ? item : t)) }))
    } catch (e) {
      console.error('addTodo failed', e)
      set((state: State) => ({ todos: state.todos.filter((t) => t.id !== tempId) }))
      await get().fetchTodos()
    }
  },
  updateTodo: async (id, payload) => {
    set((state: State) => ({
      todos: state.todos.map((t: Todo) => (t.id === id ? { ...t, ...payload } : t)),
    }))
    try {
      const current = get().todos.find((t) => t.id === id)
      const body: Record<string, unknown> = {}

      body.title = payload.title ?? current?.title ?? ''
      body.description = payload.description ?? current?.description ?? ''

      if (payload.completed !== undefined) {
        body.is_completed = Boolean(payload.completed)
      } else if (current) {
        body.is_completed = current.is_completed ?? null
      }

      const updated = await todoApi.update(id, body)
      const u = (updated ?? {}) as Partial<RawTodo>
      set((state: State) => ({
        todos: state.todos.map((t: Todo) => {
          if (t.id !== id) return t
          const newTitle = u.title ?? u.name ?? (typeof body.title === 'string' ? body.title : t.title)
          const newDescription = u.description ?? (typeof body.description === 'string' ? body.description : t.description)
          const newIsCompleted = u.is_completed ?? (typeof body.is_completed === 'boolean' ? body.is_completed : t.is_completed)
          return {
            ...t,
            title: String(newTitle ?? t.title),
            description: newDescription ?? t.description,
            is_completed: newIsCompleted ?? t.is_completed,
            completed: Boolean(newIsCompleted ?? t.completed),
            updated_at: u.updated_at ?? t.updated_at,
          }
        }),
      }))
    } catch (e) {
      console.error('updateTodo failed, refreshing list', e)
      await get().fetchTodos()
    }
  },
  removeTodo: async (id) => {
  set((state: State) => ({ todos: state.todos.filter((t: Todo) => t.id !== id) }))
    try {
      await todoApi.delete(id)
    } catch (e) {
      console.error('removeTodo failed', e)
    } finally {
      await get().fetchTodos()
    }
  },
}))

export default useTodoStore
