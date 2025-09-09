import { useTodoStore } from '../store/todoStore';

const TodoList = () => {
  const { todos, removeTodo, toggleTodo } = useTodoStore();

  return (
    <div className="todo-list">
      {todos.map(todo => (
        <div key={todo.id} className="todo-item">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
          />
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
          <button onClick={() => removeTodo(todo.id)} className="delete-button">
            ลบ
          </button>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
