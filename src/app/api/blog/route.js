import supabase from "@/config/supabaseClients";

export async function GET(){

    const {data, error}= await supabase.from('blogs').select(`*, users(name)`)

    if(error){
        return Response.json(
            {error: error.message},
            {status: 404}
        )
    }
    if(data){
        return Response.json(
            data
        )
    }
}