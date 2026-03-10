"use client";
import { useState } from "react";
import { UserRound, Eye } from "lucide-react";
import { loginUser } from "../../../services/auth/auth";
import { useRouter } from "next/navigation";
import { UserCredential } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { app } from "../../../services/auth/auth";

export default function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const db = getFirestore(app);

  async function handleSignIn() {
    setLoading(true);
    setError(null);

    try {
      const userCredential = (await loginUser(email, password)) as UserCredential;

      if (!userCredential || !userCredential.user?.uid) {
        setError("Login gagal: data user tidak ditemukan.");
        setLoading(false);
        return;
      }

      const uid = userCredential.user.uid;
      const userDocRef = doc(db, "user", uid);
      const userSnapshot = await getDoc(userDocRef);

      if (!userSnapshot.exists()) {
        setError("Akun tidak ditemukan di database.");
        setLoading(false);
        return;
      }

      const userData = userSnapshot.data();
      const role = userData.role;

      localStorage.setItem("user", JSON.stringify({ ...userData, uid }));

      if (role === "creator") {
        localStorage.setItem("user", JSON.stringify({ ...userData, uid }));
        localStorage.removeItem("organisasi");
        router.push("/dashboard_user");
      } else if (role === "organisasi") {
        localStorage.setItem("organisasi", JSON.stringify({ ...userData, uid }));
        localStorage.removeItem("user");
        router.push("/dashboard_organisasi");
}
    } catch (err: any) {
      if (err?.message) {
        setError(err.message);
      } else {
        setError("Terjadi kesalahan saat login.");
      }
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="w-full max-w-sm mx-auto mt-10 flex flex-col gap-5">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row gap-2 items-center border-b px-2 py-1">
          <UserRound />
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border-none focus:outline-none"
          />
        </div>
        <div className="flex flex-row gap-2 items-center border-b px-2 py-1">
          <Eye />
          <input
            type="password"
            placeholder="Password"
            maxLength={30}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border-none focus:outline-none"
          />
        </div>
      </div>
      <button
        onClick={handleSignIn}
        disabled={loading}
        className="w-full py-3 bg-white text-[#03254C] font-semibold rounded-xl hover:bg-gray-200 duration-200 cursor-pointer"
      >
        {loading ? "Loading..." : "Login"}
      </button>
      {error && <p className="text-red-500 text-center">{error}</p>}
    </div>
  );
}
