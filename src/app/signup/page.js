"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { FaGoogle, FaApple } from "react-icons/fa";
import styles from "./signup.module.css";
import Link from "next/link";
import supabase from "../../config/supabaseClients";

export default function signup(){
    const router = useRouter();

    const [name , setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPass , setShowPass] = useState(false)
    const [confirm , setConfirm] = useState('')
    const [checked , setChecked] = useState(false)
    const [formError , setFormError]= useState(null)


    const handleClick = async (e) => {

        e.preventDefault();

        if(!name || !email || !password || !checked){
            setFormError('Please fill in all the fields correctly')
            return
        }

        if(password != confirm){
            setFormError('Password mismatch')
            return
        }

        if(password.length < 8 ){
            setFormError('Enter password of min 8 characters')
            return
        }

        setFormError(null)
        const Response = await fetch("/api/signup",{
            method: "POST",
            headers: { "Content-Type" : "application/json"  },
            body: JSON.stringify({ name , email, password})
        })

        const result = await Response.json();

        console.log(result)

        if(Response.ok){
            router.push('/')
        }
    } 

    return(
        <div className={styles.loginCard}>
        <div className={styles.buttons}>
            <button>
                <a href = "/signin">
                    SignIn
                </a>
            </button>
            <button className={styles.active}>
                <a href="/signup">
                    SignUp
                </a>
            </button>
        </div>
        <div className={styles.form}>
            <div>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" value={name} onChange={(e)=>setName(e.target.value)}/>
            </div>
            <div>
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            </div>
            <div className ={styles.password}>
                <label htmlFor="password">Password</label>
            </div>
             <div className={styles.passwordBox}>
                <input type={showPass? "text" : "password" } placeholder="8+ characters" id="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                <span onClick={()=>setShowPass(!showPass)}>
                    {showPass? <FiEyeOff /> : <FiEye/>}
                </span>
            </div>
            <div className ={styles.password}>
                <label  htmlFor="comfirm_password" >Confirm Password</label>
            </div>
            <div className={styles.passwordBox}>
                <input type="text" id="confirm_password" value={confirm} onChange={(e)=>setConfirm(e.target.value)}/>
            </div>

            <div className={styles.terms}>
                <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)}/>
                <label htmlFor="terms">Are you agree to Clicon Terms of Condition and Privacy Policy.</label>
            </div>

            <button className={styles.signinBtn} onClick={handleClick}>
                SIGN UP <FiArrowRight />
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