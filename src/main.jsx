import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './component/Root/Root.jsx'
import Home from './component/Home/Home.jsx'
import Nav from './component/Nav/Nav.jsx'
import HeroSection from './component/HeroSection/HeroSection.jsx'
import About from './component/About/About.jsx'
import Blog from './component/Blog/Blog.jsx'
import Success from './component/Success/Success.jsx'
import User from './component/User/User.jsx'


const router=createBrowserRouter([
  {
    path:'/',
    Component:Root,
    children:[
      {
        index:true,Component:Home
      },
      {
        path:'about',Component:About
      },
      {
        path:'blog',Component:Blog
      },
      {
        path:'success',Component:Success
      },
      {
        path:'user',

        loader:()=> fetch("https://jsonplaceholder.typicode.com/users")
        ,Component:User
      },
      {
        path:'user1',
      }
    ]
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
