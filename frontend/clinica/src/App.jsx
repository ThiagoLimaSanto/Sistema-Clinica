import { Outlet } from "react-router-dom"
import { UserProvider } from './context/UserContext'
import './App.css'
import Message from "./components/layouts/message/Message"


function App() {
  return (
    <UserProvider>
      <Message />
      <Outlet />
    </UserProvider>
  )
}

export default App
