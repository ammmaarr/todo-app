import { useEffect, useState } from "react";
import TodoCard from "./TodoCard";
import Navbar from "./Navbar";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      const response = await fetch(
        "https://6934bd0c4090fe3bf0209c14.mockapi.io/todos"
      );
      const data = await response.json();
      setTodos(data);
    };
    fetchTodos();
  }, []);

  const createTodo = async () => {
    const response = await fetch(
      "https://6934bd0c4090fe3bf0209c14.mockapi.io/todos",
      {
        method: "POST",
        body: JSON.stringify({
          title: newTodo,
          body: "",
          completed: false,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const data = await response.json();
    setTodos([...todos, data]);
    setNewTodo("");
  };

  const updateTodo = async (id) => {
    const response = await fetch(
      `https://6934bd0c4090fe3bf0209c14.mockapi.io/todos/${id}`,
      {
        method: "PUT",
        body: JSON.stringify({
          completed: !todos.find((todo) => todo.id === id)?.completed,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const data = await response.json();
    setTodos(todos.map((todo) => (todo.id === id ? data : todo)));
  };

  const deleteTodo = async (id) => {
    await fetch(`https://6934bd0c4090fe3bf0209c14.mockapi.io/todos/${id}`, {
      method: "DELETE",
    });
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app">
      <Navbar
        newTodo={newTodo}
        setNewTodo={setNewTodo}
        createTodo={createTodo}
      />
      <div className="todo-list">
        {todos.map((todo) => (
          <TodoCard
            key={todo.id}
            id={todo.id}
            title={todo.title}
            completed={todo?.completed}
            updateTodo={updateTodo}
            deleteTodo={deleteTodo}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
