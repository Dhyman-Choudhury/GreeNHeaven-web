import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../pages/Home";
import ErrorPage from "../pages/ErrorPage";
import AuthLayout from "../AuthLayout/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement: <ErrorPage></ErrorPage>,
    children:[
      {
        index:true,
        path:'/',
        Component:Home
      }
    ]
  },
  {
    path:'/auth',
    Component:AuthLayout,
    children:[
      {
        path:'/auth/login',
        Component: Login
      },
      {
        path:'/auth/register',
        Component: Register
      }
    ]
  }
]);
