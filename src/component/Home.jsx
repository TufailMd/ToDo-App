import Card from "./Card";
import { FaPlusCircle, FaEdit, FaTrash, FaEye } from "react-icons/fa";

function Home() {
  const btn = [
    {
      title: "Add Task",
      icon: <FaPlusCircle className="text-4xl text-indigo-600" />,
      path: "/AddTask"
    },
    {
      title: "View Task",
      icon: <FaEye className="text-4xl text-green-600" />,
      path: "/ViewTask"
    },
    {
      title: "Edit Task",
      icon: <FaEdit className="text-4xl text-orange-600" />,
      path: "/EditTask"

    },
    {
      title: "Delete Task",
      icon: <FaTrash className="text-4xl text-red-600" />,
      path: "/DeleteTask"
    },
  ];

  return (

    <div className="w-full max-w-3xl bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl p-10 border border-gray-200 mx-auto sm:p-10">

      <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-3">
        Welcome to <span className="text-green-700">Gud ToDo</span>
      </h1>

      <p className="text-lg text-gray-600 text-center mb-10">
        Manage your daily tasks with ease & stay productive every day.
      </p>

      <div className="m-auto w-2/3 p-3 flex flex-wrap gap-10 justify-center content-center">
        {btn.map((ele, idx) => (
          <Card key={idx} data={ele} />
        ))}
      </div>
    </div>
  );
}

export default Home;
// D:\Web_Dev\React\projectBeg\ToDoApp\src\component\Home.jsx