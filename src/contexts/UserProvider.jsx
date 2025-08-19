import { useState } from "react";
import { UserContext } from "./userContext";

export default function UserProvider({ children }){
    const [bearer, setBearer] = useState(null);
    return (
        <UserContext.Provider value={{bearer, setBearer}}>
            {children}
        </UserContext.Provider>
    )
}