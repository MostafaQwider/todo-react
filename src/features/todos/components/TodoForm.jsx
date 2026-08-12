import { useRef } from 'react'
import { useAddTodoMutation } from '../hooks/useTodosQueries.js'

export default function TodoForm() {
  const inputRef = useRef(null)
  const { mutate: addTodo, isPending, error } = useAddTodoMutation()

  function handleSubmit(event) {
    event.preventDefault()
    const title = inputRef.current.value.trim()
    if (!title) return

    addTodo(title, {
      onSettled: () => {
        inputRef.current.value = ''
        inputRef.current.focus()
      },
    })
  }

  return (
    <>
      {error && (
        <div className="todo-error">
          {error.message || 'something went wrong'}
        </div>
      )}
      <form className="todo-form" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <input
            ref={inputRef}
            type="text"
            placeholder="what needs to be done?"
            disabled={isPending}
            autoFocus
          />
        </div>
        <button type="submit" disabled={isPending}>
          <span>{isPending ? 'adding...' : 'add'}</span>
        </button>
      </form>
    </>
  )
}
