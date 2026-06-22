"use client"

import Link from 'next/link';

import { useEffect , useState } from 'react'

export default function blogs(){
    
    const[blogs , setBlogs]=useState([])

    useEffect(()=>{
        const getBlogs = async () => {
            const response = await fetch("/api/blog")
            const data = await response.json()

            setBlogs(data)
        }; getBlogs()
    },[])
    return (
        <div>
            <h1>All Blogs</h1>

            {blogs.map((blog)=>(
                <Link  key={blog.id} href={`/blogs/${blog.id}`}>
                    <div  style={{
                                    border: "1px solid #ddd",
                                    padding: "15px",
                                    marginBottom: "15px"
                                    
                        }}>
                        <h2>Author: {blog.users.name}</h2>
                        <h4>{blog.title}</h4>
                        <p>{blog.description}</p>
                    </div>
                </Link>
            ))}
        </div>
    )
}