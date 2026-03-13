import { useState, useEffect } from 'react';
import AddTodoForm from './components/AddTodoForm';
import TodoFilters from './components/TodoFilters';
import TodoItem from './components/TodoItem';

function App() {

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('all');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed:false
    };

    setTodos([...todos,newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
        ? {...todo,completed:!todo.completed}
        : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(
      todos.filter(todo => todo.id !== id)
    );
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const filteredTodos = todos.filter(todo => {
    if(filter === 'active') return !todo.completed;
    if(filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div style={{
      maxWidth:'600px',
      margin:'0 auto',
      padding:'20px',
      backgroundColor: darkMode ? '#222' : '#ffffff',
      color: darkMode ? '#ffffff' : '#000000',
      minHeight:'100vh',
      transition:'0.3s'
  }}>

      <h1 style={{ color: darkMode ? "#ffffff" : "#000000" }}>
        Менеджер задач
      </h1>
      
      <button
        onClick={toggleTheme}
        style={{
          marginBottom:'20px',
          padding:'8px 12px',
          cursor:'pointer'
        }}
      >
        Сменить тему
      </button>

      <AddTodoForm onAdd={addTodo}/>

      <TodoFilters
        filter={filter}
        onFilterChange={setFilter}
        activeCount={activeCount}
      />

      <ul style={{listStyle:'none',padding:0}}>

        {filteredTodos.map(todo => (

          <TodoItem
            key={todo.id}
            task={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            darkMode={darkMode}
          />

        ))}
      </ul>

    </div>
  );
}

export default App;