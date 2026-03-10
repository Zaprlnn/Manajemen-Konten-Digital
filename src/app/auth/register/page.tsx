export default function registerPage() {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-10 overflow-none -mt-8">
            <div className="flex flex-col gap-1 w-full">
                <h1 className="font-semibold text-3xl">Create An Account</h1>
                <div className="flex flex-row gap-1 font-normal text-sm">
                    <p>Already have an account?</p>
                    <a href="#" className="underline hover:text-gray-500">Login</a>
                </div>
            </div>

            <div className="w-full h-full flex flex-col gap-3">
                <div className="w-full flex flex-col gap-3">
                    <input type="text" placeholder="Email" required className="w-full p-3 bg-white rounded-xl focus:ring-0 focus:outline-none focus:border-transparent placeholder-gray-500 text-black"/>
                    <input type='password' placeholder="Password" required maxLength={8} className="w-full p-3 bg-white rounded-xl focus:ring-0 focus:outline-none focus:border-transparent placeholder-gray-500 text-black" />
                </div>
                <div className="flex flex-row gap-4 items-center">
                    <input type="checkbox" className="w-4 h-4 rounded-xl shadow-sm"/>
                    <p>I agree to the terms and conditions</p>
                </div>
            </div>
            <button className="w-full py-3 px-4 bg-white text-[#03254C] font-semibold rounded-xl hover:bg-gray-200 duration-200 cursor-pointer ">Get Started</button>
        </div>
    )
}