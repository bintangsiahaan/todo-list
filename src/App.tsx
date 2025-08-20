import "./index.css";
import { Route, Routes, useNavigate } from "react-router"
import Icon from './components/ui/Icon'
import TodosScreen from "./screens/todos"
import TodoDetail from "./screens/todos/detail"
import TodoCreate from "./screens/todos/create"

function App() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
  <header className="fixed top-0 left-0 right-0 z-40 transition-colors duration-200 bg-slate-100/60 backdrop-blur-sm border-b border-slate-400/30">
        <div className="max-w-screen-xl w-full mx-auto px-8 sm:px-16 py-4 flex justify-start">
          <button aria-label="Home" onClick={() => navigate('/todos')} className="p-2 rounded-md hover:bg-slate-100/70 transition">
            <Icon name="Home" className="h-6 w-6 text-slate-900" />
          </button>
        </div>
      </header>

  <div className="h-16" />

  <main className="max-w-screen-xl w-full mx-auto px-8 sm:px-20 py-8">
        <Routes>
          <Route path="/" element={<TodosScreen />} />
          <Route path="/todos" element={<TodosScreen />} />
          <Route path="/todos/new" element={<TodoCreate />} />
          <Route path="/todos/:id" element={<TodoDetail />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
