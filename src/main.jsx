import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from './components/Home.jsx';
import Error from './components/Error.jsx';
import Blog from './components/Blog.jsx';

const route = createBrowserRouter([
  {
    path:'/',
    element: <App/>,
    errorElement:<Error/>,
    children : 
      [
        {
          index:true,
          element:<Home/>,
          
        },
        {
          path:'/blogs/:id',
          element:<Blog/>
        }
      ]
  }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={route}>
    </RouterProvider>
  </StrictMode>,
)
