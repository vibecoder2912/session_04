// src/components/TodoList.tsx
import type { Todo } from "../types";
import { TodoItem } from "./TodoItem";

type TodoListProps = {
    todos: Todo[];
    editingId: number | null;
    draftText: string;
    onDraftChange: (value: string) => void;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onStartEdit: (todo: Todo) => void;
    onSaveEdit: () => void;
    onCancelEdit: () => void;
    emptyMessage: string;
};

export function TodoList({
    todos,
    editingId,
    draftText,
    onDraftChange,
    onToggle,
    onDelete,
    onStartEdit,
    onSaveEdit,
    onCancelEdit,
    emptyMessage
}: TodoListProps) {
    if (todos.length === 0) {
        return <li className="empty-state">{emptyMessage}</li>;
    }

    return (
        <ul className="todo-list" aria-label="Todo items">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    isEditing={editingId === todo.id}
                    draftText={draftText}
                    onDraftChange={onDraftChange}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onStartEdit={onStartEdit}
                    onSaveEdit={onSaveEdit}
                    onCancelEdit={onCancelEdit}
                />
            ))}
        </ul>
    );
}