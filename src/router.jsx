import { createBrowserRouter } from "react-router-dom";
import { Homepage } from "./components/Homepage";
import Posts from "./components/Posts";
import { postLoader } from "./loader/postLoader";
import LoginForm from "./components/LoginForm";
import loginAction from "./actions/loginAction";

export const router = createBrowserRouter([
    {
        path:'/',
        element: <Homepage/>,
        children: [
            {
                index:true,
                element:<Posts/>,
                loader:postLoader
            },
            {
                path:"/login",
                element:<LoginForm/>,
                action:loginAction
            }
        ]
    }
])