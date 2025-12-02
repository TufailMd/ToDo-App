import React from "react";
import { createSlice, nanoid } from "@reduxjs/toolkit";

const saveTodos = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const loadTodos = () => {
  try {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch (error) {
    return [];
  }
};
const initialState = {
  todos: loadTodos(),
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        task: action.payload.task,
        priority: action.payload.priority,
        deadline: action.payload.deadline,
        desc: action.payload.desc,
        isDone: action.payload.isDone,
      };
      state.todos.push(todo);

      saveTodos(state.todos);
    },

    editTodo: (state, action) => {
      state.todos = state.todos.map((todo) =>
        todo.id !== action.payload.id ? todo : { ...action.payload }
      );
      saveTodos(state.todos);
    },

    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload.id);
      saveTodos(state.todos);
    },
  },
});

export const { addTodo, editTodo, removeTodo } = todoSlice.actions;

export default todoSlice.reducer;
// D:\Web_Dev\React\projectBeg\ToDoApp\src\features\todo\todoSlice.js
