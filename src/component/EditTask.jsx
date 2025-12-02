import { FaFlag } from "react-icons/fa6";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function EditTask() {
  // const { task, setTask } = useContext(UserContext);
  const task = useSelector(state => state.todo.todos);

  const navigate = useNavigate();
  const handleTaskEdit = (id) => {

    // const seletedTask = task[eleIdx];
    navigate(`/EditTask/${id}`);
  };

  const goBack = () => {
    navigate(-1);
  };



  const priorityColor = (p) => {
    return {
      low: "bg-green-100 text-green-700 border-green-300",
      normal: "bg-blue-100 text-blue-700 border-blue-300",
      high: "bg-orange-100 text-orange-700 border-orange-300",
      urgent: "bg-red-100 text-red-700 border-red-300",
    }[p] || "bg-gray-100 text-gray-600 border-gray-300";
  };

  return (
    // <div className="p-5 bg-white/80 max-w-4xl m-auto rounded-2xl backdrop-blur-lg shadow-2xl">
    <div className="max-w-5xl mx-auto px-5">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10 drop-shadow-sm">
        Select Task to Edit
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {task.length === 0 && (
          <h2 className="text-center text-xl font-semibold text-gray-700 col-span-full">
            No Tasks Available! 😕
          </h2>
        )}

        {task.map((task) => (
          <div
            key={task.id}
            className={`p-6 rounded-2xl shadow-lg bg-white border border-gray-200 transition-all hover:shadow-2xl hover:-translate-y-1 ${task.isDone ? "opacity-60" : ""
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

            {/* Edit Button */}
            <button
              onClick={() => handleTaskEdit(task.id)}
              className="w-full py-2 font-medium rounded-xl text-white bg-indigo-500 hover:bg-indigo-600 transition"
            >
              Edit Task
            </button>
          </div>
        ))}
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mt-10 w-full py-3 font-semibold text-lg rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
      >
        Back
      </button>
    </div>
  );
}

export default EditTask;
// D:\Web_Dev\React\projectBeg\ToDoApp\src\component\EditTask.jsx