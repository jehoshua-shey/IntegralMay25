import User from "@/models/users";
import { connectToDB } from "@/utils/database";

export const POST = async (req) => {
    const slug = await req.json()
    console.log('this is slug', slug)

    try {
        await connectToDB()

        const user = await User.findOne({username: slug})
        .select('email username name')

        if (user) {
            return new Response(JSON.stringify(user), {status: 200})
        } else {
            return new Response(JSON.stringify({message: "No user"}), {status: 404})
        }
    } catch (error) {
        console.log("Get User", error)
        return new Response(JSON.stringify(error), {status: 500})
    }
}