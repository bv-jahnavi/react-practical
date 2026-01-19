import './App.css'
import { ProductList } from './components/ProductList.jsx'
import { TodoApp } from './components/TodoApp.jsx'

function App() {
  return (
    <div className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">Products</h1>
      </header>
      <ProductList />
      <br /><br /><br />
      <header className="pageHeader">
        <h2 className="pageTitle">Todo App (Add Only)</h2>
        <p className="pageSubtitle">
          Add todos using the form below. Empty or whitespace-only todos are not
          allowed.
        </p>
      </header>
      <TodoApp />
    </div>
  )
}

export default App
