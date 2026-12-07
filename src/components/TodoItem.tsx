import { useAppDispatch } from '../redux/hooks';
import '../css/TodoItem.css';
import type { TodoType } from '../types/Types';
import { removeTodoById, toggleTodo, updateTodo } from '../redux/todoSlice';
import { useState } from 'react';
import { GiCheckMark } from "react-icons/gi";
import { TfiClose } from 'react-icons/tfi';

interface TodoItemProps {
    todo: TodoType;
}

function TodoItem({ todo }: TodoItemProps) {
    const { id, content, done } = todo;
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const [editedContent, setEditedContent] = useState<string>(content);
    const dispatch = useAppDispatch();

    const saveEdit = () => {
        if (editedContent.trim().length === 0) return;
        dispatch(updateTodo({ id, content: editedContent }));
        setIsEdit(false);
    }

    const cancelEdit = () => {
        setEditedContent(content);
        setIsEdit(false);
    }
    return (
        <li className={`todo-item ${done ? 'todo-item-done' : ''} ${isEdit ? 'todo-item-editing' : ''}`}>
            <button onClick={() => dispatch(toggleTodo(id))} className="todo-check" aria-label={done ? 'Mark as not done' : 'Mark as done'}>
                {done && <span className="todo-check-mark">✓</span>}
            </button>
            {isEdit ? (
                <input
                    className="todo-edit-input"
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    aria-label="Edit task"
                    autoFocus
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEdit();
                        if (e.key === 'Escape') cancelEdit();
                    }}
                />
            ) : (
                <span className="todo-text">{content}</span>
            )}

            <div className="todo-actions">
                {
                    isEdit ?
                        (<>
                            <button className="todo-icon-button todo-icon-save" onClick={() => saveEdit()} aria-label="Save">
                                <GiCheckMark />
                            </button>
                            <button className="todo-icon-button todo-icon-cancel" aria-label="Cancel"
                                onClick={() => cancelEdit()}>
                                <TfiClose />
                            </button>
                        </>) : (<button className="todo-action" onClick={() => setIsEdit(true)}>edit</button>)

                }

                <button className="todo-action todo-action-erase"
                    onClick={() => dispatch(removeTodoById(todo.id))}
                >erase</button>
            </div>
        </li>
    )
}

export default TodoItem
