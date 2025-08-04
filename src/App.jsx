import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Posts from "./pages/Posts"
import './App.css'
import Layout from './Components/Layout'

function App() {
  const my_router = createBrowserRouter([
    {
      path: "/",
      element: <Home />
    },
    {
      path: "/login",
      element: <Layout><Login /></Layout>
    },
    {
      path: "/register",
      element: <Layout><Register /></Layout>
    },
    {
      path: "/posts",
      element: <Layout><Posts /></Layout>
    }
  ])

  return (
    <>
      <RouterProvider router={my_router} />
      
    </>
  )
}

export default App