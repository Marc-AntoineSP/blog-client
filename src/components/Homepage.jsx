import { Link, Outlet } from "react-router-dom";
import UserProvider from "../contexts/UserProvider";
import { useContext } from "react";
import { UserContext } from "../contexts/userContext";

export function Homepage(){
    const user = useContext(UserContext);
    return (
        <>
            <UserProvider>
                <nav>
                    <ul>
                        <li>logo</li>
                        <li>{user ? `Welcome ${user}` : "Visitor"}</li>
                        <li>{user ? 'loggedin' : <Link to='/login'>Login</Link>}</li>
                    </ul>
                </nav>
                <h1>Homepage</h1>
                <Outlet/>
            </UserProvider>
        </>
    )
}