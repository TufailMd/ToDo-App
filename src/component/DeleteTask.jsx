import React from "react";
import { IoMdDoneAll } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import { FaFlag } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { editTodo, removeTodo } from "../features/todo/todoSlice";

function DeleteTask() {
  const tasks = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleDone = (id) => {
    const updated = tasks.find((t) => t.id === id);
    dispatch(
      editTodo({
        ...updated,
        isDone: !updated.isDone,
      })
    );
  };

  const handleDelete = (id) => {
    dispatch(removeTodo({ id }));
  };

  const priorityColor = (p) =>
  ({
    low: "bg-green-100 text-green-700 border-green-300",
    normal: "bg-blue-100 text-blue-700 border-blue-300",
    high: "bg-orange-100 text-orange-700 border-orange-300",
    urgent: "bg-red-100 text-red-700 border-red-300",
  }[p] || "bg-gray-100 text-gray-600 border-gray-300");

  return (
    // <div className="min-h-screen px-6 py-8 bg-gradient-to-br from-red-200 via-orange-200 to-yellow-200">
    <div className="max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10 drop-shadow-sm">
        Select Task to Delete
      </h1>

      {/* Cards Container */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tasks.length === 0 && (
          <h2 className="text-center text-xl font-semibold text-gray-700 col-span-full">
            No Tasks Found! 😕
          </h2>
        )}

        {tasks.map((task) => (
          <div
            key={task.id}
            className={`p-6 rounded-2xl shadow-lg bg-white border border-red-200 transition-all hover:shadow-2xl hover:-translate-y-1 ${task.isDone ? "opacity-60" : ""
              }`}
          >
            {/* Title */}
            <h2 className="text-2xl font-semibold text-gray-800 mb-1">
              {task.task}
            </h2>

            {/* Deadline */}
            <p className="text-sm text-gray-500 font-medium mb-3">
              {task.deadline
                ? new Date(task.deadline).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
                : "No deadline"}
            </p>

            {/* Priority Badge */}
            <span
              className={`inline-flex items-center gap-2 px-3 py-1 border text-sm font-medium rounded-full mb-3 ${priorityColor(
                task.priority
              )}`}
            >
              {task.priority.toUpperCase()}
              <FaFlag />
            </span>

            {/* Description */}
            {task.desc && (
              <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                {task.desc}
              </p>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              {/* Done Button */}
              <button
                onClick={() => handleDone(task.id)}
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl font-medium text-white transition ${task.isDone
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-indigo-500 hover:bg-indigo-600"
                  }`}
              >
                {task.isDone ? "Finished" : "Finish"}
                {task.isDone && <IoMdDoneAll />}
              </button>

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(task.id)}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl font-medium text-white bg-red-500 hover:bg-red-600 transition"
              >
                Delete
                <MdDelete className="text-xl" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mt-10 w-full py-3 font-semibold text-lg rounded-xl bg-red-600 text-white hover:bg-red-700 transition"
      >
        Back
      </button>
    </div>
    // </div>
  );
}

export default DeleteTask;
// D:\Web_Dev\React\projectBeg\ToDoApp\src\component\DeleteTask.jsx