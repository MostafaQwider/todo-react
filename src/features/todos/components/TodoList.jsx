import { useTodosQuery, useDeleteTodoMutation } from '../hooks/useTodosQueries.js'
import TodoForm from './TodoForm.jsx'
import TodoItem from './TodoItem.jsx'

export default function TodoList() {
  const { data: todos, isLoading, isError, error } = useTodosQuery()
  const { mutate: deleteTodo } = useDeleteTodoMutation()

  const total = todos?.length ?? 0
  const completed = todos?.filter((t) => t.is_completed).length ?? 0
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0

  function handleClearCompleted() {
    const completedTodos = todos.filter((t) => t.is_completed)
    completedTodos.forEach((todo) => deleteTodo(todo.id))
  }

  return (
    <div className="todo-app">
      <header className="todo-header">
        <h1>ToDo</h1>
        <p>your personal task flow</p>
        <div className="stats">
          <span>
            total <span className="num">{total}</span>
          </span>
          <span>
            done <span className="num">{completed}</span>
          </span>
          <span>
            left <span className="num">{total - completed}</span>
          </span>
        </div>
      </header>

      <div className="todo-card">
        <TodoForm />

        {total > 0 && (
          <div className="progress-bar">
            <div className="fill" style={{ width: `${progress}%` }} />
          </div>
        )}

        {isLoading && (
          <div className="loading-state">
            <div className="loading-dots">
              <div /><div /><div />
            </div>
            <p>loading your flow...</p>
          </div>
        )}

        {isError && (
          <div className="todo-error">
            {error.message || 'something broke'}
          </div>
        )}

        {!isLoading && !isError && todos && todos.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-illustration">
              <svg viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="40" r="36" stroke="rgba(108,99,255,0.2)" strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="40" cy="40" r="24" stroke="rgba(108,99,255,0.15)" strokeWidth="1.5" strokeDasharray="3 3" />
                <path d="M40 20v8m0 24v8M20 40h8m24 0h8" stroke="rgba(108,99,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="40" cy="40" r="6" fill="rgba(108,99,255,0.25)" />
              </svg>
            </div>
            <p>your mind is clear, your list is empty</p>
            <span className="hint">type something above and press add</span>
          </div>
        )}

        {!isLoading && !isError && todos && todos.length > 0 && (
          <>
            <div className="todo-list-header">
              <span className="label">tasks</span>
              <span className="count">{total}</span>
            </div>
            <ul className="todo-list">
              {todos.map((todo, index) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  style={{ animationDelay: `${index * 0.04}s` }}
                />
              ))}
            </ul>
            {completed > 0 && (
              <div className="todo-footer">
                <span>{completed} of {total} complete</span>
                <button className="clear-btn" onClick={handleClearCompleted}>
                  clear completed
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
