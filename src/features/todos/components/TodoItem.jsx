import { useToggleTodoMutation, useDeleteTodoMutation } from '../hooks/useTodosQueries.js'

export default function TodoItem({ todo, style }) {
  const { mutate: toggleTodo } = useToggleTodoMutation()
  const { mutate: deleteTodo } = useDeleteTodoMutation()

  function handleToggle() {
    toggleTodo({ id: todo.id, isCompleted: !todo.is_completed })
  }

  function handleDelete() {
    deleteTodo(todo.id)
  }

  return (
    <li
      className={`todo-item${todo.is_completed ? ' completed' : ''}`}
      style={style}
    >
      <label className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.is_completed}
          onChange={handleToggle}
        />
        <span className="checkmark" />
      </label>
      <span className={`todo-title${todo.is_completed ? ' done' : ''}`}>
        {todo.title}
      </span>
      <button
        className="todo-delete"
        onClick={handleDelete}
        aria-label={`Delete ${todo.title}`}
        title="Delete"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M2 4h10M5 4V2.5a.5.5 0 01.5-.5h3a.5.5 0 01.5.5V4M3 4v7.5a.5.5 0 00.5.5h7a.5.5 0 00.5-.5V4" />
          <path d="M5.5 6.5v4M8.5 6.5v4" />
        </svg>
      </button>
    </li>
  )
}
