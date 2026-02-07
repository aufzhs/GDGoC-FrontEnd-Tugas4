import React, { useState, useEffect, useRef } from 'react';
import './assets/css/todolist.css';
import ProfileCard from './components/ProfileCard';
import TodoList from './components/Todolist';

const ProfileTodo = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [isDarkMode])

  return (
    <section className="app-container">
      <ProfileCard isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}/>
      <TodoList />
    </section>
  );
};

export default ProfileTodo;
