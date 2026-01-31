import React from 'react'
import '../assets/css/todolist.css'
import { useState } from 'react'

const TodoList = () => {
    const [todo, setTodo] = useState('') //input
    //list
    const [list, setList] = useState([
        {id: 1, tugas: 'ngoding'},
        {id: 2, tugas: 'berak'},
    ]) 
    //add
    const addTodoHandler = () => {
        const newData = {
            id: list.length + 1,
            tugas: todo
        }

        list.push(newData)
        setList(list)
        setTodo('')
    }
    //remove
    const removeTodoHandler = (id) => {
        setList(prev => prev.filter(item => item.id !== id))
    }

    const isInputEmpty = todo.length > 0 ? false : true

    return (
        <div className="card todo-section">
            <h3>My Tugas</h3>
            <div className="input-group">
            <input
                type="text"
                id="todo-input"
                placeholder="Tulis tugas baru..."
                onChange={(e) => setTodo(e.target.value)}
            />
            <button 
                id="add-btn" 
                className="btn btn-primary" 
                onClick={addTodoHandler}
                disabled={isInputEmpty}>Tambah</button>
            </div>

            <ul id="todo-list" className="todo-list">
                {list.map((element,index) => {
                    return(
                    <li key={element.id}>
                        <span><b>{index + 1}</b> {element.tugas}</span>
                        <button 
                            className='btn btn-remove'
                            onClick={() => removeTodoHandler(element.id)}>Hapus</button>
                    </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default TodoList
