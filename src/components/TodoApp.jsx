import { useState } from 'react'

function createTodoId() {
  // numeric id, avoids array index, low collision risk
  return Date.now() + Math.floor(Math.random() * 1000)
}

export function TodoApp() {
  const [todoInput, setTodoInput] = useState('')
  const [todoList, setTodoList] = useState([])

  function handleSubmit(e) {
    e.preventDefault()

    const text = todoInput.trim()
    if (!text) return

    const newTodo = { id: createTodoId(), text }
    setTodoList((prev) => [...prev, newTodo])
    setTodoInput('')
  }

  const isAddDisabled = todoInput.trim().length === 0

  return (
    <section className="todoApp" aria-label="Todo app">
      <form className="todoForm" onSubmit={handleSubmit}>
        <label className="todoLabel" htmlFor="todoInput">
          Todo
        </label>
        <div className="todoRow">
          <input
            id="todoInput"
            className="todoInput"
            type="text"
            value={todoInput}
            onChange={(e) => setTodoInput(e.target.value)}
            placeholder="Please enter todo task"
            autoComplete="off"
          />
          <button className="todoButton" type="submit" disabled={isAddDisabled}>
            Add Todo
          </button>
        </div>
      </form>

      <div className="todoListWrap">
        <h2 className="todoHeading">Todos List</h2>

        {todoList.length === 0 ? (
          <p className="todoEmpty">No todos yet. Add one above.</p>
        ) : (
          <ul className="todoList">
            {todoList.map((todo) => (
              <li key={todo.id} className="todoItem">
                {todo.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}


