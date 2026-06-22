"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from 'react'
import { useRouter } from "next/navigation";

export default function Home() {
  
  const [ loggedIn , setLoggedIn]= useState(false);
  const router = useRouter()

  useEffect(()=>{
    const checkUser= async () => {
      const response = await fetch("/api/loginStatus")
      const data = await response.json()

      setLoggedIn(data.loggedIn)
    }; 
    checkUser();
  },[])

  const handleClick= async () =>{

    const response = await fetch("/api/logout",{
      method: "POST"
    })

    router.push("/signin")
  }
  return (
    <>

        <h1>hi</h1>
        {loggedIn? 
          (<button onClick={handleClick}>Log out</button>):
          (<Link href="/signin">Login</Link> )
          
        }
    </>
  )
}
