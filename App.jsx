import { useState } from 'react'
import Header from './components/Header'
import LoginForm from './components/LoginForm'
import Menu from './components/Menu'
import './bootstrap.css'
import './style.css'

function App() {
  const [page, setPage] = useState("login")

  if (page === "menu") {
    return <Menu />
  }

  return (
    <>
      <Header title="Login" image="/download.jpg" />
      <LoginForm onLogin={() => setPage("menu")} />
    </>
  )
}





export default App
