"use client"

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

export default  function ById({params}){
    const { id } = useParams();
    const [ blog, setBlog]= useState(null)
    
    useEffect(()=>{
        const getBlog = async()=>{
            const response = await fetch(`/api/blog/${id}`)

            const data = await response.json()
            if(!response.ok){
            alert(data.error)
            }
            setBlog(data)
        };
        if (id) {
            getBlog();
        }
        
    }, [id])

    if (!blog) {
        return <h1>Loading...</h1>;
    }
    return(
        <div>
        
                    <div  style={{
                                    border: "1px solid #ddd",
                                    padding: "15px",
                                    marginBottom: "15px"
                                    
                        }}>
                        <h2>Author: {blog.users?.name}</h2>
                        <h4>{blog.title}</h4>
                        <p>{blog.description}</p>
                    </div>
            
        </div>
    )
}