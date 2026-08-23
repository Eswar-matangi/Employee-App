import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './Pages/Home.jsx'
import View from './Pages/View.jsx'
import Edit from './Pages/Edit.jsx'
import ErrorPage from './Pages/ErrorPage.jsx'
import "bootstrap/dist/css/bootstrap.min.css"
import Create from './Pages/Create.jsx'
import 'bootstrap-icons/font/bootstrap-icons.css';

let router = createBrowserRouter([
  {
    path : "/",
    element : <Home/>,
    errorElement : <ErrorPage/>
  },
  {
    path : "/view/:id",
    element : <View/>
  },
  {
    path : "/edit/:id",
    element : <Edit/>
  },
  {
    path : "/create",
    element : <Create/>
  }
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
