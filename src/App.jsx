import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import {useState} from 'react'
import Navbar from './components/Navbar';
import Home  from './components/Home';
import Signup from './components/Signup';
import Login from './components/Login';
import About from './components/About';
import loginContext from "./context/context";
// import './App.css'

function App() {
  const [logininfo, setlogininfo] = useState({name: "", islog: false})

  const router = createBrowserRouter([
    {
      path: "/",
      element: <><Navbar /><Home /></>
    },
    {
      path: "/login",
      element: <><Navbar /><Login /></>
    },
    {
      path: "/about",
      element: <><Navbar /><About /></>
    },
    {
      path: "/signup",
      element: <><Navbar /><Signup /></>
    },
  ])
  return (
    <>
    <loginContext.Provider value={{logininfo, setlogininfo}}>
    <RouterProvider router={router} />
    </loginContext.Provider>
    </>
  )
}

export default App
