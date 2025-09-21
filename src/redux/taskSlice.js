import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [
    {
      id: 1,
      title: "Demo Task",
      description: "This is a sample task",
      status: "todo",
      category: "Work",
      priority: "High",
      dueDate: "2025-09-25",
    },
  ],
  filter: {
    search: "",
    category: "",
    priority: "",
    dueDate: "",
  },
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },
    editTask: (state, action) => {
      const { id, updatedTask } = action.payload;
      const idx = state.tasks.findIndex((t) => t.id === id);
      if (idx !== -1) {
        state.tasks[idx] = { ...state.tasks[idx], ...updatedTask };
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    moveTask: (state, action) => {
      const { id, status } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) task.status = status;
    },
    setFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
  },
});

export const { addTask, editTask, deleteTask, moveTask, setFilter } =
  tasksSlice.actions;

export default tasksSlice.reducer;
