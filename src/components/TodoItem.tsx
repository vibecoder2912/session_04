// src/components/TodoItem.tsx
import type { Todo } from "../types";

type TodoItemProps = {
  todo: Todo;
  isEditing: boolean;
  draftText: string;
  onDraftChange: (value: string) => void;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onStartEdit: (todo: Todo) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
};

export function TodoItem({
  todo,
  isEditing,
  draftText,
  onDraftChange,
  onToggle,
  onDelete,
  onStartEdit,
  onSaveEdit,
  onCancelEdit
}: TodoItemProps) {
  return (
    <li className={`todo-item${todo.completed ? " completed " : ""}`}>
      {isEditing ? (
        <input
          className="edit-input"
          type="text"
          value={draftText}
          autoFocus
          onChange={(event) => onDraftChange(event.target.value)}
          onBlur={onSaveEdit}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              onSaveEdit();
            }
            if (event.key === "Escape") {
              onCancelEdit();
            }
          }}
        />
      ) : (
        <>
          <span
            className="todo-text"
            onClick={() => onToggle(todo.id)}
            onDoubleClick={() => onStartEdit(todo)}
          >
            {todo.text}
          </span>

          <div className="todo-actions">
            <button
              type="button"
              className="delete-btn"
              aria-label={`Delete ${todo.text}`}
              onClick={() => onDelete(todo.id)}
            >
              ✕
            </button>
          </div>
        </>
      )}
    </li>
  );
}