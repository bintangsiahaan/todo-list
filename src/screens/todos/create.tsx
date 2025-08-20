import TodoForm from '../../components/todo/TodoForm'

export default function TodoCreate() {
  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-xl font-semibold mb-4">Create Todo</h1>
      <TodoForm />
    </div>
  )
}
