import supabase from "@/config/supabaseClients";
import { cookies } from "next/headers";

export async function POST(request){
    const {title, description } = await request.json();

    const cookieStore = await cookies()
    const user_id = cookieStore.get('userId')?.value

    const {data, error} = await supabase.from('blogs').insert([{user_id, title, description}]).select()

    if(error){
        return Response.json(
            {error: error.message}, 
            {status: 400}
        )
    }
    if(data){
        return Response.json(
            {message: "Blog created succesfully"},
            {status: 200}

        )
    }
}