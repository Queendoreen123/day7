import Link from "next/link"
export default function Auth(){
    return(
        <div>
            <h1> choose between signin or signup</h1>
            <button className="bg-blue-200 mt-10 w-20" type="button">  <Link href="/Auth/signin" className="text-blue-700 font-semibold hover:underline">
         signin
        </Link></button><br/>
            <button className="bg-blue-200 mt-10 w-20"> signup</button><br/>

            

        </div>
    )
}