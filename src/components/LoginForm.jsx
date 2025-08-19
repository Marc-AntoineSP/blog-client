import { useContext, useEffect } from "react";
import { Form, Link, useActionData, useNavigate, useSubmit } from "react-router-dom";
import { UserContext } from "../contexts/userContext";

export default function LoginForm(){
    const submit = useSubmit();
    const bearer = useActionData();
    const {setBearer} = useContext(UserContext);
    useEffect(() => {
        setBearer(bearer)
    }, [bearer])
    if(bearer){
        console.log('yes')
    }
    const navigate = useNavigate();
    return (
        <>
            {bearer && navigate("/")}
            <Form method="POST">
                <label htmlFor="username">username :
                    <input type="text" id="username" name="username" required/>
                </label>
                <label htmlFor="password">password :
                    <input type="password" id="password" name="password" required/>
                </label>
                <button type="button" onClick={(e) => {if(e.currentTarget.form.checkValidity()) {submit(e.currentTarget.form)} else {e.currentTarget.form.reportValidity()}}}>Submit</button>
            </Form>
            <p>Don't have an account ? <Link to='../signup'>Sign up !</Link></p>
        </>
    )
}