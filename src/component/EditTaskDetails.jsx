import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { editTodo } from "../features/todo/todoSlice";

function EditTaskDetails() {
  const task = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();
  const [startDate, setStartDate] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  const taskData = task.find((t) => t.id === id);

  const { register, handleSubmit, reset, setValue } = useForm();

  useEffect(() => {
    if (taskData) {
      reset({
        taskName: taskData.task,
        priority: taskData.priority,
        desc: taskData.desc,
      });

      if (taskData.deadline) {
        setStartDate(new Date(taskData.deadline));
      }
    }
  }, [taskData, reset]);


  const goBack = () => {
    navigate(-1);
  };

  const onSubmit = (data) => {
    const updatedTask = {
      id: taskData.id, // **IMPORTANT**
      task: data.taskName,
      priority: data.priority,
      deadline: startDate ? startDate.toISOString() : null,
      desc: data.desc,
      isDone: taskData.isDone, // pehle jo tha wahi rahe
    };

    dispatch(editTodo(updatedTask));

    navigate(-1);
  };

  return (
    <div className="p-5 bg-white/80 max-w-2xl m-auto rounded-2xl backdrop-blur-lg shadow-2xl">
      <h1 className="text-4xl text-center">Edit The Task</h1>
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
            className="p-2 w-full border rounded bg-red-200"
            required
          />
        </div>

        {/* Priority + Deadline */}
        <div className="flex flex-col md:flex-row gap-4">

          <div className="w-full md:w-1/2">
            <label className="block mb-1 font-medium">Priority:</label>
            <select
              {...register("priority")}
              className="p-2 w-full border rounded bg-red-200"
              required
            >
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div className="w-full md:w-1/2">
            <label className="block mb-1 font-medium">Deadline:</label>
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              dateFormat="yyyy-MM-dd"
              minDate={new Date()}
              className="p-2 w-full border rounded bg-red-200"
              placeholderText="Select Date"
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 font-medium">Description:</label>
          <textarea
            {...register("desc")}
            rows={3}
            className="p-2 w-full border rounded bg-red-200"
            placeholder="Enter description"
          />
        </div>

        <div className="flex">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none shadow hover:bg-indigo-600 hover:shadow-xl rounded mx-3"
          >
            Update Task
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
  );
}

export default EditTaskDetails;
// D:\Web_Dev\React\projectBeg\ToDoApp\src\component\EditTaskDetails.jsx