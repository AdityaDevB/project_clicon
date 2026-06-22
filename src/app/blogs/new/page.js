"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import styles from "./new.module.css"

export default function CreateBlog() {

    const [ title, setTitle]=useState('')
    const [ description, setDescription] = useState('')
    const [formError, setFormError] = useState(null)
    const router = useRouter()

    const handleSubmit= async(e)=>{
        e.preventDefault();

        if(!title || !description){
            setFormError('All input fields are required')
            return
        }
        setFormError(null)

        const response = await fetch('/api/blog/new',{
            method: "POST",
            headers: { "Content-Type":"application/json"},
            body: JSON.stringify({
                title,
                description
            })
        })

        const result = await response.json()

        if(response.ok){
            alert(result.message)
            router.push("/blogs")
        }
        else{
            alert(result.error)
        }

    }
    return(
        <div className={styles.box}>
            
            <form onSubmit={handleSubmit} className={styles.form}>
                <h2>Create Blog</h2>
                <div className={styles.title}>
                    <label htmlFor="title">Title</label>
                    <input type="text" id="title" value={title} onChange={(e)=>setTitle(e.target.value)}/>
                </div>
                <div className={styles.title}>
                    <label htmlFor="description">Description</label>
                    <textarea placeholder="Content" id="description" value={description} onChange={(e)=> setDescription(e.target.value)}/>
                </div>
                <button type="submit"  className={styles.createBtn}>Create Blog</button>
                {formError && <p>{formError}</p>}
            </form>
        </div>
    )
}