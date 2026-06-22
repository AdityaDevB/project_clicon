import supabase from "@/config/supabaseClients";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";

export async function POST(request){
    const {email , password} = await request.json()

    const {data, error} = await supabase.from('users').select('*').eq('email', email).single()

    if(error || !data){
        return Response.json(
            {error : "User not found"},
            {status : 404}
        )
    }

    const match =await bcrypt.compare(password, data.password)

    if(!match){
        return Response.json(
            {error: "Incorrect password"},
            {status : 401}
        )
    }

    const cookieStore = await cookies();

    cookieStore.set("userId",data.id.toString(),{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60*60*24,
        path: "/"
    })

    return Response.json(
        {
            message: "User logged in",
            user: {
                id: data.id,
                name: data.name,
                email: data.email
            }
        },
        {status : 200}

    )

}