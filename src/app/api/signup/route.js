import supabase from "@/config/supabaseClients";
import bcrypt from "bcrypt";

export async function POST(request){
    const {name , email, password} = await request.json();
    const hashedPassword = await bcrypt.hash(password,10)

    const {data, error} = await supabase.from('users').insert([{name , email , password: hashedPassword}]).select()

    if(error){
        return Response.json(
            {error : error.message},
            {status : 400}
        )
    }

    return Response.json(
        { message: "User created successfully", data },
        { status: 200 }
    );
}