import Header from "./component/Header";
import Footer from "./component/Footer";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-[7.5rem] pb-10 bg-gradient-to-r from-indigo-200 via-purple-300 to-pink-300">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
// D:\Web_Dev\React\projectBeg\ToDoApp\src\App.jsx