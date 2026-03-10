"use client";

import React, { useEffect, useState } from "react";
import {
  HeartIcon,
  BellIcon,
  UserCircleIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { app } from "../../../services/auth/auth";

export default function FirstTime() {
  const [nama, setNama] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    const auth = getAuth(app);
    const db = getFirestore(app);

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const docRef = doc(db, "user", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setNama(data.nama);
          setRole(data.role);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  function handleGetStarted() {
    if (role === "organisasi") {
      router.push("/dashboard_organisasi");
    } else if (role === "creator") {
      router.push("/dashboard_user");
    } else {
      alert("Role tidak dikenali. Silakan login ulang.");
    }
  }
  return (
    <div
      className="min-h-screen bg-white text-gray-900 relative overflow-hidden"
      style={{ fontFamily: "Lato, sans-serif" }}
    >
      {/* ===== LINGKARAN DEKORATIF (warna #4E5E72) ===== */}
      {/* KIRI */}
      <div className="pointer-events-none absolute -left-[200px] bottom-[-100px]">
        <div className="w-[400px] h-[400px] rounded-full border-[28px] border-[#4E5E72]/80" />
        <div className="absolute top-[90px] left-[90px] w-[350px] h-[340px] rounded-full border-[24px] border-[#4E5E72]/60" />
      </div>

      {/* KANAN */}
      <div className="pointer-events-none absolute -right-[200px] bottom-[200px]">
        <div className="w-[350px] h-[350px] rounded-full border-[28px] border-[#4E5E72]/80" />
        <div className="absolute top-[150px] right-[50px] w-[300px] h-[300px] rounded-full border-[24px] border-[#4E5E72]/60" />
      </div>

      {/* ===== HEADER ===== */}
      <header className="flex items-center justify-between px-6 py-4 border-b bg-white shadow-sm relative z-10">
        {/* Logo + Label */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="logo"
            style={{ width: "65px", height: "32px", objectFit: "contain" }}
          />
          <div className="h-6 w-px bg-gray-300" />
          <span className="text-sm text-gray-600">Organization</span>
        </div>

        {/* Search + Role (dalam satu kolom, dipisah garis) + Icons */}
        <div className="flex items-center gap-4">
          {/* Kotak Search + Creator */}
          <div className="flex items-center gap-2 rounded-full border px-3 py-1.5">
            <MagnifyingGlassIcon className="w-4 h-4 text-gray-700" />
            <input
              type="text"
              placeholder="Search..."
              className="w-44 bg-transparent text-sm focus:outline-none"
            />
            <div className="h-5 w-px bg-gray-300" />
            <select className="bg-transparent text-sm focus:outline-none">
              <option>Creator</option>
            </select>
          </div>

          {/* Icons */}
          <HeartIcon className="h-5 w-5 text-gray-700" />
          <BellIcon className="h-5 w-5 text-gray-700" />
          <UserCircleIcon className="h-6 w-6 text-gray-700" />
        </div>
      </header>

      {/* ===== HERO SECTION ===== */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <div className="text-[128px] leading-none mb-8">⌘</div>

        <h1 className="text-[56px] font-semibold leading-snug text-gray-900">
          <div>
            Selamat Datang,{" "}
            <span className="text-blue-600 font-bold">{nama}</span>!
          </div>
          <div>Mari mulai post</div>
          <div>
            <span className="text-blue-600 font-bold">Narasi</span> pertamamu.
          </div>
        </h1>

        <p className="mt-6 text-[25px] font-light text-gray-700 max-w-xl leading-relaxed">
          Unggah <span className="font-bold">ide</span> besarmu,{" "}
          <span className="font-bold">kolaborasi</span> dengan para creator, dan
          realisasikan <span className="font-bold">visi</span> organisasimu.
        </p>

        <button
          onClick={handleGetStarted}
          className="mt-8 bg-blue-600 text-white font-medium text-[18px] px-6 py-2 rounded shadow hover:bg-blue-700 transition"
        >
          Get Started
        </button>
      </main>
    </div>
  );
}