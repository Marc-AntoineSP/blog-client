export async function postLoader(){
    const res = await fetch("https://blog-api-dqc2a0ftfra7akc5.francecentral-01.azurewebsites.net/api/v1/blog/posts");
    const {posts, username} = await res.json();
    console.log("posts : ", posts);
    console.log("username : ", username);
    return {posts, username};
}