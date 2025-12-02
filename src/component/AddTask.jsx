import React, { useContext, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

function AddTask() {
  // const [task, setTask] = useState("");
  const [startDate, setStartDate] = useState(null);
  const dispatch = useDispatch();
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  const onSubmit = (data) => {
    let newTask = {
      task: data.taskName,
      priority: data.priority,
      deadline: startDate
        ? `${startDate.getFullYear()}-${(
          startDate.getMonth() + 1).toString().padStart(2, "0")}-${startDate.getDate().toString().padStart(2, "0")}`
        : null,
      desc: data.desc,
      isDone: false,
    };
    console.log(newTask);

    dispatch(addTodo(newTask));

    setStartDate(null);
    reset();
  };

  return (
    // <div className="box-border h-screen p-3 w-full bg-gradient-to-r from-indigo-200 via-purple-300 to-pink-300">
    <div className="p-5 bg-white/80 max-w-2xl m-auto rounded-2xl backdrop-blur-lg shadow-2xl">
      <h1 className="text-4xl text-center">Add New Task</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        {/* Task Name */}
        <div>
          <label htmlFor="task" className="block mb-1 font-medium">
            Task:
          </label>
          <input
            id="task"
            type="text"
            {...register("taskName")}
            placeholder="Enter task name"
            className="p-2 w-full border rounded"
            required
          />
        </div>

        {/* Priority + Deadline */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Priority Select */}
          <div className="w-full md:w-1/2">
            <label htmlFor="priority" className="block mb-1 font-medium">
              Priority:
            </label>
            <select
              id="priority"
              {...register("priority")}
              className="p-2 w-full border rounded"
              required
            >
              <option defaultValue="" disabled selected hidden>
                Select
              </option>
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          {/* Deadline Picker */}
          <div className="w-full md:w-1/2">
            <label className="block mb-1 font-medium">Deadline:</label>
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              dateFormat="yyyy-MM-dd"
              className="p-2 w-full border rounded"
              placeholderText="Select date"
              minDate={new Date()}
              required
            />
          </div>
        </div>

        {/* Optional: Description */}
        <div>
          <label htmlFor="description" className="block mb-1 font-medium">
            Description:
          </label>
          <textarea
            id="description"
            {...register("desc")}
            placeholder="Enter task description"
            rows={3}
            className="p-2 w-full border rounded"
          />
        </div>

        {/* Submit Button */}
        <div className="flex">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none shadow hover:bg-indigo-600 hover:shadow-xl rounded mx-3"
          >
            Add Task
          </button>

          <button
            type="button"
            onClick={goBack}
            className="w-full inline-flex items-center justify-center text-white bg-red-500 border-0 py-2 px-6 focus:outline-none shadow hover:bg-red-700 hover:shadow-xl rounded mx-3"
          >
            Back
          </button>
        </div>

      </form>

    </div>
    // </div>
  );
}

export default AddTask;
// D:\Web_Dev\React\projectBeg\ToDoApp\src\component\AddTask.jsx