import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Usuario from './pages/Usuario.js'


function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="nav">
          <Link to="/">Usuários</Link>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Usuario />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
