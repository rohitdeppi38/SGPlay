
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/home.tsx'
import Games from './pages/Games.tsx'

const router = createBrowserRouter([
  {
    path:"",element:<App/>,children:[
      {path:'/',element:<Home/>},
      {path:'/games',element:<Games/>}
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router}/>,
)