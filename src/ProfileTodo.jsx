import React from 'react'
import './assets/css/todolist.css'
import TodoList from './components/todoList'
import ProfileCard from './components/ProfileCard'

const ProfileTodo = () => {
  return (
    <section className="app-container">
        <ProfileCard />
        <TodoList />
    </section>    
  )
}

export default ProfileTodo
