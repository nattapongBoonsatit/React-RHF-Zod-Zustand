import './App.css'
import CounterDec from './component/CounterDec'
import CounterInc from './component/CounterInc'
import CounterScore from './component/CounterScore'
import TodoForm from './component/TodoForm'
import TodoList from './component/TodoList'
import CourseForm from './component/CourseForm'
import CourseList from './component/CourseList'
import CourseDrop from './component/CourseDrop'

function App() {
  return (
    <>
      <div>
        <h1>Counter App</h1>
        <div className="counter-container">
          <CounterScore />
          <div className="counter-controls">
            <CounterInc />
            <CounterDec />
          </div>
        </div>
      </div>
      <div className="app-container">
        <section className="todo-section">
          <h1>Todo List</h1>
          <TodoForm />
          <TodoList />
        </section>

        <section className="course-section">
          <h1>ระบบลงทะเบียนและถอนรายวิชา</h1>
          <CourseForm />
          <CourseList />
          <CourseDrop />
        </section>
      </div>
    </>
  )
}

export default App;


