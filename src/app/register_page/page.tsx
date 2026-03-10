"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleRegister() {
        setLoading(true);
        setError(null);
        try {
            // Save to localStorage for next step
            localStorage.setItem("register_email", email);
            localStorage.setItem("register_password", password);
            router.push("/pilih_cart");
        } catch (err: any) {
            setError("Terjadi kesalahan.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="w-full max-w-sm mx-auto mt-10 flex flex-col items-center justify-center gap-6">
            <div className="flex flex-col gap-1 w-full">
                <h1 className="font-semibold text-3xl">Create An Account</h1>
                <div className="flex flex-row gap-1 font-normal text-sm">
                    <p>Already have an account?</p>
                    <a href="/SignIn" className="underline hover:text-gray-500">Login</a>
                </div>
            </div>

            <div className="w-full flex flex-col gap-3">
                <input
                    type="email"
                    placeholder="Email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-white rounded-xl focus:ring-0 focus:outline-none focus:border-transparent placeholder-gray-500 text-black"
                />
                <input
                    type="password"
                    placeholder="Password"
                    maxLength={30}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 bg-white rounded-xl focus:ring-0 focus:outline-none focus:border-transparent placeholder-gray-500 text-black"
                />
                <div className="flex flex-row gap-4 items-center">
                    <input type="checkbox" className="w-4 h-4 rounded-xl shadow-sm" />
                    <p>I agree to the terms and conditions</p>
                </div>
            </div>

            <button
                onClick={handleRegister}
                disabled={loading}
                className="w-full py-3 px-4 bg-white text-[#03254C] font-semibold rounded-xl hover:bg-gray-200 duration-200 cursor-pointer"
            >
                {loading ? "Loading..." : "Next"}
            </button>
            {error && <p className="text-red-600 text-sm">{error}</p>}
        </div>
    );
}