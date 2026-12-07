import { useAppSelector } from '../redux/hooks';
import '../css/TodoList.css';
import TodoItem from './TodoItem';
import type { TodoType } from '../types/Types';

function TodoList() {
    const { todos } = useAppSelector((state) => state.todo)
    const sortedTodoItems = [...todos].sort((a, b) => Number(a.done) - Number(b.done));
    if (todos.length === 0) {
        return <p className="todo-list-empty">Nothing to do yet. Write your first task above.</p>;
    }

    return (
        <ul className="todo-list">
            {sortedTodoItems.map((todo: TodoType) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </ul>
    )
}

export default TodoList
