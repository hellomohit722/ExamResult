import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import LoginPage from './component/Login/LoginPage';
import ResultsPage from './component/ResultPage/ResultsPage';

const router = createBrowserRouter([
  {
    path:"/login",
    element : <LoginPage/>
  },
  {
    path:"/result",
    element:<ResultsPage/>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
