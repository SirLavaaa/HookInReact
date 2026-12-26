import { useEffect, useState } from "react"
import type { Post } from "../types/post"
import styles from "./index.module.css"

export function PostList()
{
 const [posts, setPosts] = useState<Post[]>([])

 useEffect(() => {
    async function loadPosts(){
        const res = await fetch('http://localhost:3000/posts')
        const data = await res.json()
        setPosts(data)
    }
    loadPosts()
 }, [])

 return (
    <ul className={styles.postList}>
        {posts.map(post => (
            <li>
                <h1>{post.title}</h1>
            </li>
        ))}
    </ul>
 )
}