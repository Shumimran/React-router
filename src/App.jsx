import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from "./pages/Home"
// import Login from "./pages/Login"
// import Register from "./pages/Register"
// import Posts from "./pages/Posts"
import './App.css'

function App() {
  const my_router = createBrowserRouter([
    {
      path: "/",
      element: <Home />
    },
    // {
    //   path: "/login",
    //   element: <Login />
    // },
    // {
    //   path: "/register",
    //   element: <Register />
    // },
    // {
    //   path: "/posts",
    //   element: <Posts />
    // }
  ])

  return (
    <>
      <RouterProvider router={my_router} />
      
    </>
  )
}

export default App