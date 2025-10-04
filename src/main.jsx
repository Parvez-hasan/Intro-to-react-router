import { Component, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Root } from './components/root/Root.jsx'
import { Home } from './components/home/Home.jsx'
import { Mobiles } from './components/mobiles/Mobiles.jsx'
import Leptop from './components/Leptop/Leptop.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/Contact.jsx'
import Users from './components/users/Users.jsx'
import User2 from './components/user2/User2.jsx'
import UersDetails from './components/UersDetails/UersDetails.jsx'
import Posts from './components/posts/Posts.jsx'
import PostDetails from './components/postDetails/PostDetails.jsx'


const usersPromise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

const router = createBrowserRouter([

  {
    path: '/',
    // element: <div>wellcome react to router</div>
    Component: Root,

    children: [
      { index: true, Component: Home},
      { path: 'mobiles', Component: Mobiles},
      { path: 'Leptop', Component: Leptop },
      {path: "About", Component: About},
      { path: "Contact", Component: Contact},

      {path: "users",

         loader: () => fetch('https://www.themealdb.com/api/json/v1/1/filter.php?a=Canadian'),

         Component: Users
      },

      {
        path: "user2",
        element: <Suspense fallback={<span className='text-center'>Loading..</span>}>
          <User2 usersPromise={usersPromise}></User2>
        </Suspense>
      },

      // dynamic uers id deknur jonno : ues korte hoy.
      {
        path: "user2/:userId",
        loader: ({params}) => (
          // console.log('params inside the loader',params.userId);
          
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`)),
        Component: UersDetails     
      },
      {
        path: "posts",
        loader: () => fetch('https://jsonplaceholder.typicode.com/posts/'),
        Component: Posts 
      },
      {
        path: "posts/:postId",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component:  PostDetails
      },
      // {
      //   path: '*',
      //   element: <h3>not found 404 page</h3>
      // }
    ]

  },

  {
    path: 'about',
    element: <div>about me
    </div>
  },
  {
    path: 'home',
    element: <div>wellcome to your home page</div>
  },
  {
    path: 'app',
    // Component: App
    element: <App></App>
  },
  
  // error page handle
 {
  path: '*',
   element: <h3>not found 404 page</h3>
 }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
