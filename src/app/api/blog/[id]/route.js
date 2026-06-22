import supabase from "@/config/supabaseClients";

export async function GET(request , {params}){
    const {id} = await params;

    const { data , error}= await supabase.from('blogs').select(`*, users(name)`).eq("id" ,id).single()

    if(error){
        return Response.json(
            { error: error.message },
            { status: 404 }
        )
    }

    return Response.json(data)
}