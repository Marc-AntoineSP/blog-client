export default async function loginAction({ request }) {
    const formData = await request.formData();
    const {username, password} = Object.fromEntries(formData);
    const res = await fetch(
        "https://blog-api-dqc2a0ftfra7akc5.francecentral-01.azurewebsites.net/api/auth/login/post",
        {
            method:"POST",
            mode:"cors",
            body:JSON.stringify({username, password}),
            headers:{'Content-Type':'application/json'}
        }
    )
    const bearer = res.headers.has('Authorization') ? res.headers.get('Authorization') : null;
    return bearer ? bearer.split(' ')[1] : bearer;
}