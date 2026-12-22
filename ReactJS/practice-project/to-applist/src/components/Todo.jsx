import React, { useState } from "react";
import { useEffect } from "react";

const Todo = () => {
  const [todo, setTodo] = useState(""); //Inputs  value
  //Initialize from LocalStorage immediately
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  }); //List of to dos

  //   //Load todos from localStorage on first render
  //   useEffect(() => {
  //     const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  //     setTodos(savedTodos);
  //     console.log(todos);
  //   }, []);
  //Save todos into localStorage whenever list changes
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  //Function to add todo
  const handleAdd = (e) => {
    e.preventDefault();
    if (todo.trim() === "") {
      alert("Todo is required");
    }
    const newTodo = { id: Date.now(), text: todo };
    //update the state
    setTodos([...todos, newTodo]);
    setTodo("");
  };
  //handle Delete
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  return (
    <div style={{ maxWidth: "400px", margin: "2rem", textAlign: "center" }}>
      <h1>To-Do List</h1>
      <form onSubmit={handleAdd}>
        <input
          style={{ padding: "8px", width: "70%" }}
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button style={{ padding: "8px 12px", marginLeft: "10px" }}>
          Add Todo
        </button>
      </form>
      <ul style={{ listStyle: "none", padding: 0, marginTop: "1.5rem" }}>
        {todos.map((todo) => {
          return (
            <li
              onClick={() => handleDelete(todo.id)}
              style={{
                background: "#f5f5f5",
                padding: "10px",
                marginBottom: "10px",
                display: "flex",
                justifyContent: "space-between",
                borderRadius: "4px",
              }}
              key={todo.id}
            >
              {todo.text}
              <button>Delete</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Todo;
