import React from 'react';
import '../assets/css/todolist.css';
import {useState} from 'react';
import Button from './Button';

const TodoList = () => {
  const [todo, setTodo] = useState('');

  const [list, setList] = useState([
    {
      state: false,
      id: 1,
      deskripsi: 'Belajar ReactJs',
    },
  ]);
  //add
  const addTodoHandler = () => {
    const data = {
      state: false,
      id: list.length === 0 ? 1 : list.at(-1).id + 1,
      deskripsi: todo,
    };
    if (todo !== '') {
      list.push(data);
  
      setList(list);
  
      setTodo('');
    }
  };
  //remove
  const removeTodoHandler = (id) => {
    setList(prev => prev.filter(item => item.id !== id))
  }
  //toggle task selesai/belum
  const toggleHandler = (id) => {
    const updatedList = list.map((item) => item.id === id ? { ...item, state: !item.state } : item)
    setList(updatedList)
    const totalDone = updatedList.filter(item => item.state === true).length
    setTasksDone(totalDone)
  }

  const [tasksDone, setTasksDone] = useState(0)

  return (
    <div className="card todo-section">
      <h3>My Tasks</h3>

      <div className="input-group">
        <input
          type="text"
          placeholder="Tulis tugas baru..."
          value={todo}
          onInput={(e) => setTodo(e.target.value)}
        />
        <Button onClick={addTodoHandler}>
          Tambah
        </Button>
      </div>
        <span>Tugas selesai: {tasksDone}/{list.length}</span>
      <ul id="todo-list" className="todo-list">
        {list.map((element, index) => {
          return (
            <li key={index}>
              <span>
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={element.state}
                  onChange={() => {
                    toggleHandler(element.id)
                    console.log(list)
                  }}
                />
                <b> {element.id}</b> {element.deskripsi}
              </span>
              <Button variant='error' onClick={() => removeTodoHandler(element.id)}>Hapus</Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TodoList;
