import { useState } from 'react';
import { useTodoStore } from '../store/todoStore';

const TodoForm = () => {
  const [text, setText] = useState('');
  const addTodo = useTodoStore(state => state.addTodo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="เพิ่มรายการ Todo..."
        className="todo-input"
      />
      <button type="submit" className="todo-button">เพิ่ม</button>
    </form>
  );
};

export default TodoForm;
