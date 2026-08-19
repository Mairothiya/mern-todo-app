import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const getTodos = async () => {
      const response = await fetch("http://localhost:3001/api/get");

      const data = await response.json();
      setTodos(data.todos);
      console.log(data);
    };

    getTodos();
  }, []);

  const handleAddTodo = async () => {
    console.log(title);
    console.log(description);

    const newTodo = {
      title: title,
      description: description,
      iscompleted: false,
    };

    const response = await fetch("http://localhost:3001/api/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo),
    });

    const data = await response.json();

    console.log(data);

    setTodos([...todos, data.todo]);

    setTitle("");
    setDescription("");
  };

  const handleToggle = async (index) => {
    const todo = todos[index];

    const response = await fetch("http://localhost:3001/api/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: todo._id,
        title: todo.title,
        description: todo.description,
        iscompleted: !todo.iscompleted,
      }),
    });

    const data = await response.json();

    console.log(data);
    const updatedTodos = [...todos];
    updatedTodos[index] = data.todo;

    setTodos(updatedTodos);
  };

  const handleDelete = async (id) => {
    const response = await fetch("http://localhost:3001/api/delete", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: id }),
    });

    const data = await response.json();

    console.log(data);

    setTodos(todos.filter((todo) => todo._id !== id));
  };

  const handleEdit = (index) => {
    setEditIndex(index);

    setTitle(todos[index].title);
    setDescription(todos[index].description);
  };

  const handleUpdateTodo = async () => {
    const id = todos[editIndex]._id;

    const response = await fetch("http://localhost:3001/api/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: id,
        title: title,
        description: description,
        iscompleted: todos[editIndex].iscompleted,
      }),
    });

    const data = await response.json();

    console.log(data);

    const updatedTodos = [...todos];

    updatedTodos[editIndex] = data.todo;

    setTodos(updatedTodos);

    setTitle("");
    setDescription("");
    setEditIndex(null);
  };

  const handleSearch = async () => {
    const response = await fetch(
      `http://localhost:3001/api/get?search=${search}`,
    );

    const data = await response.json();

    setTodos(data.todos);
  };

  return (
    <div className="app">
      <h1>My Todo App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search todo by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="todo-form">
        <input
          type="text"
          placeholder="Enter todo title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Enter todo description:"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        {editIndex === null ? (
          <button onClick={handleAddTodo}>Add Todo</button>
        ) : (
          <button onClick={handleUpdateTodo}>Update Todo</button>
        )}
      </div>

      <div className="todo-list">
        {todos.map((todo, index) => (
          <div
            className={`todo-item ${todo.iscompleted ? "completed" : ""}`}
            key={todo._id}
          >
            <div className="todo-header">
              <input
                type="checkbox"
                checked={todo.iscompleted}
                onChange={() => handleToggle(index)}
              />

              <h3>{todo.title}</h3>
            </div>
            <p>{todo.description}</p>

            <div className="todo-actions">
              <button onClick={() => handleEdit(index)}>Edit</button>
              <button onClick={() => handleDelete(todo._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
