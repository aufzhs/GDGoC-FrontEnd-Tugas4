import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TodoList from './ProfileTodo.jsx'
import ProfileTodo from './ProfileTodo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProfileTodo />
  </StrictMode>,
)
