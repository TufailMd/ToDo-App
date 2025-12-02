import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Home from "./component/Home.jsx";
import About from "./component/About.jsx";
import Contact from "./component/Contact.jsx";
import ViewTask from "./component/ViewTask.jsx";
import AddTask from "./component/AddTask.jsx";
import DeleteTask from "./component/DeleteTask.jsx";
import EditTask from "./component/EditTask.jsx";
import EditTaskDetails from "./component/EditTaskDetails.jsx";
import store from './app/store'
import { Provider } from "react-redux";
import Features from "./component/Features.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />} >
      <Route path="" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/features" element={<Features />} />
      <Route path="/ViewTask" element={<ViewTask />} />
      <Route path="/AddTask" element={<AddTask />} />
      <Route path="/DeleteTask" element={<DeleteTask />} />
      <Route path="/EditTask" element={<EditTask />} />
      <Route path="/EditTask/:id" element={<EditTaskDetails />} />
    </Route>
  )
)
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
// D:\Web_Dev\React\projectBeg\ToDoApp\src\main.jsx