// src/components/TodoForm.tsx
type TodoFormProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export function TodoForm({ value, onChange, onSubmit }: TodoFormProps) {
  return (
    <form
      className="todo-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <input
        type="text"
        placeholder="What needs to be done?"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}