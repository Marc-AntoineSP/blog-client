import { useLoaderData, useOutletContext } from "react-router-dom";
import Post from "./Post";

export default function Posts(){
    const {posts, username} = useLoaderData();
    console.log(posts)
    // const setUser = useOutletContext();
    // setUsername(username ? username : null)
    return (
        <>  
            <p>Posts :</p>
            <ul>
                {posts.map(post => <Post key={post.title} post={post}/>)}
            </ul>
        </>
    )
}