const Navbar = ({ newTodo, setNewTodo, createTodo }) => {
  return (
    <div className="header">
      <h1>Todooooossss</h1>
      <div className="add-new">
        <input
          className="todo-input"
          placeholder="What do you wanna do?"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button className="add-btn" onClick={createTodo}>
          Add
        </button>
      </div>
    </div>
  );
};

export default Navbar;
