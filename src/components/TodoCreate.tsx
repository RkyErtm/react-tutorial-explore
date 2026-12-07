import { useState, type KeyboardEvent } from 'react';
import { useAppDispatch } from '../redux/hooks';
import '../css/TodoCreate.css';
import { createTodo } from '../redux/todoSlice';
import type { TodoType } from '../types/Types';

function TodoCreate() {
    const [newTodo, setNewTodo] = useState<string>('');
    const dispatch = useAppDispatch();
    const handleCreateTodo = () => {
        if (newTodo.trim().length == 0) {
            alert("todo gir");
        } else {
            const payload: TodoType = {
                id: crypto.randomUUID(),
                content: newTodo,
                done: false
            }
            dispatch(createTodo(payload));
            setNewTodo('');
        }

    }
    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleCreateTodo();
    }
    return (
        <div className="todo-create">
            <span className="todo-create-mark">+</span>
            <input
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                onKeyDown={handleKeyDown}
                type="text"
                className="todo-create-input"
                placeholder="Write a new task..."
                aria-label="New task"
            />
            <button
                onClick={handleCreateTodo}
                className="todo-create-button">Add</button>
        </div>
    )
}

export default TodoCreate
