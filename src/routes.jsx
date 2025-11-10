import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "./layouts/Mainlayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AlumniDetails from "./pages/AlumniDetails";
import Alumni from "./pages/Alumni";
import AddAlumni from "./pages/AddAlumni";
import Notice from "./pages/Notice";
import AddNotice from "./pages/AddNotice";
import PrivateRoute from "./sections/PrivateRoute";
import Teachers from "./pages/Teachers";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout></Mainlayout>,
    children:[
      {
        path:'/',
        element: <Home></Home>
      },
      {
        path:'/login',
        element: <Login></Login>
      },
      {
        path:'/register',
        element: <Register></Register>
      },
      {
        path:'alumniPage',
        element:<Alumni></Alumni>

      },
      {
        path:'/alumni/:id',
        element: <AlumniDetails></AlumniDetails>,
        loader: ({params})=> fetch(`http://localhost:5000/alumni/${params.id}`)
      },
      {
        path:'/addAlumni',
        element:<PrivateRoute><AddAlumni></AddAlumni></PrivateRoute>
      },
      {
        path:'/notice',
        element:<Notice></Notice>

      },
      {
        path:'/addNotice',
        element:<PrivateRoute><AddNotice></AddNotice></PrivateRoute>
      },
      {
        path: "/teachers",
        element: <Teachers></Teachers>
      }
    ]
  }
]);

export default router;
