import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "./Layout";
import Home from "./Home";
import Movies from "./Movies";
import Movie from "./Movie";
import Handler404 from "./Handler404";
import { AuthProvider } from "./auth";
import Login from "./Login";
import ProtectedRoute from "./ProtectedRoute";
import PublicOnlyRoute from "./PublicOnlyRoute";
import './App.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        element: <ProtectedRoute />,
        children: [{
        path: "movies",
        element: <Movies />,
      },
      {
        path: "movies/:id",
        element: <Movie />,
      }]},
      {
        path: "*",
        element: <Handler404 />,
      },
      {
        element: <PublicOnlyRoute />,
        children: [{
        path: "login",
        element: <Login />,
      }]},
    ],
  }
]);

function App() {

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App
