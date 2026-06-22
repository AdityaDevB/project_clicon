"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiEye,  FiEyeOff, FiArrowRight } from "react-icons/fi";
import { FaGoogle, FaApple } from "react-icons/fa";
import styles from "./signin.module.css";
import Link from "next/link";

export default function signin() {

    const router = useRouter();

    const [email,setEmail] = useState('')
    const [ password, setPassword ]=useState('')
    const [showPass, setShowPass ]= useState(false)
    const [ formError, setFormError ]= useState(null)

    const handleClick = async (e) => {
        e.preventDefault()

        if(!email || !password){
            setFormError('All input fields are required')
            return 
        }

        const response = await fetch("/api/signin",{
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({
                email,
                password
            })
        })

        const result = await response.json();

        if(response.ok){
            alert('Login Succesfull');
            router.push('/')
        }
        else{
            alert(result.error);
        }

    }

    return(
     <div className={styles.loginCard}>
        <div className={styles.buttons}>
            <button className={styles.active}>
                <a href = "/signin">
                    SignIn
                </a>
            </button>
            <button>
                <a href="/signup">
                    SignUp
                </a>
            </button>
        </div>
        <div className={styles.form}>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email"  value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <div className ={styles.password}>
                <label htmlFor="password">Password</label>
                <a href="/signin/forgotPassword">Forgot Password</a>
            </div>
             <div className={styles.passwordBox}>
                <input type={showPass? "text" : "password"} id="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                <span onClick={()=>setShowPass(!showPass)}>
                    {showPass? <FiEyeOff /> : <FiEye/>}
                </span>
            </div>

            <button className={styles.signinBtn} onClick={handleClick}>
                SIGN IN <FiArrowRight />
            </button>

            {formError && <p className={styles.error}>{formError}</p>}
            <div className={styles.divider}>
                <span>or</span>
            </div>

             <button className={styles.socialBtn}>
                <FaGoogle />
                Login with Google
            </button>

            <button className={styles.socialBtn}>
                <FaApple />
                Login with Apple
            </button>
        </div>
     </div>
    )
}