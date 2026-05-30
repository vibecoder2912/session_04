// src/app.tsx
import { useEffect, useMemo, useState } from "react";
import type { Filter, Todo } from "./types";
import { TodoForm } from "./components/TodoForm";
import { TodoFilters } from "./components/TodoFilters";
import { TodoList } from "./components/TodoList";

const STORAGE_KEY = "todo-app-v1";

function loadTodos(): Todo[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    try {
        const data = JSON.parse(raw);
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

export default function App() {
    const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
    const [newTodoText, setNewTodoText] = useState("");
    const [currentFilter, setCurrentFilter] = useState<Filter>("all");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [draftText, setDraftText] = useState("");

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }, [todos]);

    const visibleTodos = useMemo(() => {
        if (currentFilter === "active") return todos.filter(todo => !todo.completed);
        if (currentFilter === "completed") return todos.filter(todo => todo.completed);
        return todos;
    }, [todos, currentFilter]);

    const activeCount = todos.filter(todo => !todo.completed).length;
    const hasCompleted = todos.some(todo => todo.completed);

    function addTodo() {
        const text = newTodoText.trim();
        if (!text) return;

        setTodos(prev => [
            ...prev,
            { id: Date.now(), text, completed: false }
        ]);
        setNewTodoText("");
    }

    function toggleTodo(id: number) {
        setTodos(prev =>
            prev.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    }

    function deleteTodo(id: number) {
        setTodos(prev => prev.filter(todo => todo.id !== id));
        if (editingId === id) {
            setEditingId(null);
            setDraftText("");
        }
    }

    function startEditing(todo: Todo) {
        setEditingId(todo.id);
        setDraftText(todo.text);
    }

    function saveEditing() {
        if (editingId === null) return;

        const text = draftText.trim();
        if (!text) {
            deleteTodo(editingId);
            return;
        }

        setTodos(prev =>
            prev.map(todo =>
                todo.id === editingId ? { ...todo, text } : todo
            )
        );

        setEditingId(null);
        setDraftText("");
    }

    function cancelEditing() {
        setEditingId(null);
        setDraftText("");
    }

    function clearCompleted() {
        setTodos(prev => prev.filter(todo => !todo.completed));
        if (editingId !== null && todos.every(todo => todo.id !== editingId)) {
            cancelEditing();
        }
    }

    return (
        <main className="app">
            <section className="card">
                <header className="header">
                    <h1>Todo App</h1>
                    <p className="subtitle">Add, edit, filter, and persist with localStorage</p>
                </header>

                <TodoForm
                    value={newTodoText}
                    onChange={setNewTodoText}
                    onSubmit={addTodo}
                />

                <TodoFilters
                    currentFilter={currentFilter}
                    onChangeFilter={setCurrentFilter}
                    onClearCompleted={clearCompleted}
                    canClearCompleted={hasCompleted}
                />

                <div className="summary">
                    <span>{activeCount} items left</span>
                </div>

                <TodoList
                    todos={visibleTodos}
                    editingId={editingId}
                    draftText={draftText}
                    onDraftChange={setDraftText}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onStartEdit={startEditing}
                    onSaveEdit={saveEditing}
                    onCancelEdit={cancelEditing}
                    emptyMessage={
                        currentFilter === "all"
                            ? "No todos yet. Add one above."
                            : "No todos match this filter."
                    }
                />
            </section>
        </main>
    );
}