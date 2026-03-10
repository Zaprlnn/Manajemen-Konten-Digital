import { UserRound, Eye } from "lucide-react"

export default function signin() {
    return (
        <div className="w-full items-center justify-center items-center flex flex-col gap-15">
            <div className="w-full h-full items-center justify-center flex flex-col gap-2 ">
                <div className="flex flex-row gap-2 w-full justify-center items-center border-b-1 px-10 py-1 hover:none">
                    <UserRound />
                    <input type="text" id="username" placeholder="Username" required className="w-full p-2 border-none focus:outline-none focus:ring-0 focus:border-transparent"></input>

                </div>
                <div className="flex flex-row gap-2 w-full justify-center items-center border-b-1 px-10 py-1 hover:none">
                    <Eye />
                    <input type="password" placeholder="Password" maxLength={8} required className="w-full p-2 border-none focus:outline-none focus:ring-0 focus:border-transparent" />
                </div>
            </div>
            <button className="w-full py-3 px-4 bg-white text-[#03254C] font-semibold rounded-xl hover:bg-gray-200 duration-200 cursor-pointer ">Login</button>
        </div>
    )
}