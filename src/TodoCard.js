const TodoCard = ({ title, completed, updateTodo, id, deleteTodo }) => {
  return (
    <div className="todo">
      <div className="todo-title">
        <h2>{title}</h2>
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={completed}
          onChange={() => updateTodo(id)}
        />
      </div>
      <button className="delete-btn" onClick={() => deleteTodo(id)}>
        Delete
      </button>
    </div>
  );
};

export default TodoCard;
