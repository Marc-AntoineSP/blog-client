export default async function signupAction({ request }){
    const formData = request.formData();
    const {username, password, isAuthor} = Object.fromEntries(formData);
}