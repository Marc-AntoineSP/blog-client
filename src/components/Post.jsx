export default function Post({ post }){
    return (
        <>
            <article className="postCard">
                <h2>{post.title}</h2>
                <p>{post.desc}</p>
            </article>
        </>
    )
}

//         title: true,
//         desc: true,
//         content: true,
//         author: {
//             select:{
//                 username: true,
//             }
//         },
//         is_published: true,
//         createdAt: true