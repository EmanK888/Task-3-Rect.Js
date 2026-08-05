import { useState } from "react";
// import NavBar from "./assets/NavBar";
// import Home from "./assets/Home";
// import Todo from "./assets/components/ToDoList";
import Product from "./assets/Product";
 import {Routes,BrowserRouter,Link, Route} from 'react-router-dom'

function App() {

  return (
    <>
    {/* <BrowserRouter>
    <nav className="bg-fuchsia-950 text-amber-50 mb-4">
      <Link to='/'>Home</Link>
      <Link to='/todo' className="ml-6">ToDo-List</Link>
    </nav>
    <Routes>
     <Route path="/" element={<Home/>}></Route>
     <Route path="/todo" element={<Todo/>}></Route>
    </Routes>
    </BrowserRouter>
     <Todo/> */}
     <Product/>
    </>
  );
}

export default App;