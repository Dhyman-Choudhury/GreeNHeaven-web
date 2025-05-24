import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../pages/Home";
import ErrorPage from "../pages/ErrorPage";
import AuthLayout from "../AuthLayout/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoute from "../Provider/PrivateRoute";
import AddPlants from "../pages/AddPlants";
import Loading from "../pages/Loading";
import MyPlants from "../pages/MyPlants";
import PlantsCards from "../pages/PlantsCards";
import PlantsDetails from "../pages/PlantsDetails";
import AllPlants from "../pages/AllPlants";
import UpdatePlants from "../pages/UpdatePlants";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        path: '/',
        Component: Home,
        hydrateFallbackElement: <Loading></Loading>,
        loader: () => fetch('https://tree-care-server.vercel.app/plants')
      },
      {
        path: '/plantsCards',
        Component: PlantsCards,
        hydrateFallbackElement: <Loading></Loading>,

      },
      {
        path: '/addPlants',
        element: (
          <PrivateRoute>
            <AddPlants></AddPlants>
          </PrivateRoute>
        )
      },
      {
        path: '/allPlants',
        Component: AllPlants,
        hydrateFallbackElement: <Loading></Loading>,
        loader: () => fetch('https://tree-care-server.vercel.app/plants')
      },
      {
        path: '/myPlants/:email',
        hydrateFallbackElement: <Loading />,
        loader: ({ params }) =>
          fetch(`https://tree-care-server.vercel.app/plants/email/${params.email}`),
        element: (
          <PrivateRoute>
            <MyPlants />
          </PrivateRoute>
        ),
      },
      {
        path: '/updatePlants/:id',
         hydrateFallbackElement:<Loading />,
        loader: ({ params }) =>
          fetch(`https://tree-care-server.vercel.app/plants/${params.id}`),
        Component: UpdatePlants
      }
    ]
  },
  {
    path: '/auth',
    Component: AuthLayout,
    children: [
      {
        path: '/auth/login',
        Component: Login
      },
      {
        path: '/auth/register',
        Component: Register
      },
     

    ]
  },
  {
    path: '/plantDetails/:id',
    hydrateFallbackElement: <Loading></Loading>,
    loader: ({ params }) => fetch(`https://tree-care-server.vercel.app/plants/${params.id}`),
    element: (
      <PrivateRoute>
        <PlantsDetails></PlantsDetails>
      </PrivateRoute>)

  }
]);
