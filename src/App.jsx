import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './app.css'

const LOCAL_STORAGE_KEY = 'todos'

const App = () => {
  const [task, setTask] = useState('')
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => {
    const saved = window.localStorage.getItem(LOCAL_STORAGE_KEY)
    if (saved) {
      setTodos(JSON.parse(saved))
      setLoading(false)
      return
    }

    axios.get('http://localhost:4000/todos')
      .then((response) => {
        setTodos(response.data)
      })
      .catch(() => {
        setError('Unable to load data from json-server. Make sure it is running on port 4000.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    if (!loading) {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos))
    }
  }, [todos, loading])

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedTask = task.trim()
    if (!trimmedTask) return

    setTodos([
      ...todos,
      { id: Date.now(), text: trimmedTask, completed: false }
    ])
    setTask('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const startEdit = (id, text) => {
    setEditId(id)
    setEditText(text)
  }

  const saveEdit = (id) => {
    const trimmedText = editText.trim()
    if (!trimmedText) return

    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, text: trimmedText } : todo
    ))
    setEditId(null)
    setEditText('')
  }

  const cancelEdit = () => {
    setEditId(null)
    setEditText('')
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed))
  }

  const getFilteredTodos = () => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.completed)
    } else if (filter === 'deactive') {
      return todos.filter((todo) => todo.completed)
    }
    return todos
  }

  const filteredTodos = getFilteredTodos()

  return (
    <div className="app-layout">
      <Navbar />
      <div className="app-shell">
        <div className="todo-card">
          <header className="todo-header">
            <div>
              <p className="subtitle">Styled Todo Application</p>
              <h1 className="title">My Todo List</h1>
            </div>
          </header>

          {error && <p className="error-message">{error}</p>}

          <form className="todo-form" onSubmit={handleSubmit}>
            <input
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="todo-input"
              type="text"
              placeholder="Add a new task"
              aria-label="Task description"
            />
            <button type="submit" className="add-button">
              Add
            </button>
          </form>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              className={`filter-btn ${filter === 'deactive' ? 'active' : ''}`}
              onClick={() => setFilter('deactive')}
            >
              Deactive
            </button>
          </div>

          <section className="todo-list-section">
            {loading ? (
              <p className="empty-state">Loading tasks...</p>
            ) : filteredTodos.length === 0 ? (
              <p className="empty-state">
                {filter === 'active' && 'No active tasks. Great job!'}
                {filter === 'deactive' && 'No completed tasks yet.'}
                {filter === 'all' && 'No tasks yet. Add one above.'}
              </p>
            ) : (
              <ul className="todo-list">
                {filteredTodos.map((todo) => (
                  <li key={todo.id} className={`todo-item ${todo.completed ? 'completed-item' : ''}`}>
                    <button
                      className={`checkbox ${todo.completed ? 'checked' : ''}`}
                      onClick={() => toggleTodo(todo.id)}
                      aria-label={`Mark ${todo.text} as ${todo.completed ? 'incomplete' : 'complete'}`}
                    >
                      {todo.completed ? '✓' : ''}
                    </button>
                    {editId === todo.id ? (
                      <input
                        autoFocus
                        type="text"
                        className="edit-input"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit(todo.id)
                          if (e.key === 'Escape') cancelEdit()
                        }}
                      />
                    ) : (
                      <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
                        {todo.text}
                      </span>
                    )}
                    <div className="todo-actions">
                      {editId === todo.id ? (
                        <>
                          <button className="save-button" onClick={() => saveEdit(todo.id)}>
                            Save
                          </button>
                          <button className="cancel-button" onClick={cancelEdit}>
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="update-button"
                            onClick={() => startEdit(todo.id, todo.text)}
                          >
                            Update
                          </button>
                          <button className="delete-button" onClick={() => deleteTodo(todo.id)}>
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <footer className="todo-footer">
            <p>{todos.filter((todo) => !todo.completed).length} task(s) left</p>
            <button className="clear-button" onClick={clearCompleted}>
              Clear completed
            </button>
          </footer>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default App
