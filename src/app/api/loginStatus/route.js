import { cookies } from "next/headers";

export async function GET(){

    const cookieStore = await cookies();

    const userId = cookieStore.get("userId")

    if(!userId){
        return Response.json(
            {loggedIn : false}
        )
    }

    return Response.json(
        {loggedIn : true,
        userId : userId.value}
    )

}