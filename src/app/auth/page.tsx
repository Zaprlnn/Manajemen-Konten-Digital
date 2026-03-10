'use client';

import SignIn from './signIn/page';
import RegisterPage from "./register/page";
import { useEffect, useState } from 'react';

export default function AuthPage() {
    const [isSignIn, setIsSignIn] = useState(true);

    return (
        <div className="w-full h-screen flex flew-row justify-center items-center overflow-none">
            <div className="w-1/2 bg-white h-full">
                <div className="flex flex-col gap-2 items-start justify-start p-20">
                    <h1 className="text-4xl text-[#053061] font-extrabold ">Hello Everyone!</h1>
                    <p className="text-xl text-[#053061] font-semibold">Welcome To SINAR Apps</p>
                </div>
                
                <div className="absolute left-[403px] top-64 transform translate-y-1/2 z-10 flex flex-col gap-2">

                    <button 
                    className={`text-[#03254C] font-bold px-6 py-6 rounded-l-3xl custom-clip cursor-pointer ${isSignIn ? 'bg-gradient-to-r from-[#0757B2] to-[#03254C] text-white' : 'bg-white  '}`}
                    style={{ clipPath: "url(#gin-clip)" }}
                    onClick={() => setIsSignIn(true)}
                    >
                        Login
                    </button>
                    <button 
                    className={`text-[#03254C] font-bold px-6 py-6 rounded-l-3xl cursor-pointer ${isSignIn ? 'bg-white' : 'bg-gradient-to-r from-[#0757B2] to-[#03254C] text-white'}`}
                    onClick={() => setIsSignIn(false)}
                    >
                        Sign up
                    </button>
                </div>

            </div>
            <div className="w-[100%] bg-blue-500 h-full bg-gradient-to-r from-[#03254C] via-[#0757B2] to-[#0757B2] justify-center items-center " >
                <div className="w-full items-center justify-center p-20 flex flex-col gap-20">
                    <img src='logo.svg' alt="logo" className="w-70" />
                    <div className="w-1/2 h-full items-center justify-center flex flex-col gap-10">
                        {isSignIn ? <SignIn /> : <RegisterPage />}
                        <div className="w-full flex flex-row gap-2 items-center justify-center">
                            <div className="w-full h-[1px] bg-white border-white  border-1" />
                            <div className="w-3 h-2 border-2 border-1 rounded-full" />
                            <div className="w-full h-[1px] bg-white border-white  border-1" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}