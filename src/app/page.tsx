'use client';

import { useState } from 'react';
import Link from 'next/link';
import SignIn from './SignIn/page';
import RegisterPage from './register_page/page';

export default function AuthPage() {
  const [isSignIn, setIsSignIn] = useState(true);

  return (
    <main className="w-full h-screen flex flex-row justify-center items-center overflow-none relative">
      {/* Kiri */}
      <div className="w-1/2 bg-white h-full">
        <div className="flex flex-col gap-2 items-start justify-start p-20">
          <h1 className="text-4xl text-[#053061] font-extrabold">Hello Everyone!</h1>
          <p className="text-xl text-[#053061] font-semibold">Welcome To SINAR Apps</p>
        </div>

        <div className="absolute  top-64 transform translate-y-1/2 z-10 flex flex-col gap-2 justify-end ml-162">
          <button
            className={`text-[#03254C] font-bold px-6 py-6 rounded-l-3xl custom-clip cursor-pointer ${isSignIn ? 'bg-gradient-to-r from-[#0757B2] to-[#03254C] text-white' : 'bg-white'}`}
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

      {/* Kanan */}
      <div className="w-1/2 bg-gradient-to-r from-[#03254C] via-[#0757B2] to-[#0757B2] h-full flex justify-center items-center">
        <div className="w-full p-20 flex flex-col gap-20 items-center justify-center">
          <img src='logo.svg' alt="logo" className="w-30" />
          <div className="w-1/2 flex flex-col gap-10 items-center justify-center">
            {isSignIn ? <SignIn /> : <RegisterPage />}
            <div className="w-full flex flex-row gap-2 items-center justify-center">
              <div className="w-full h-[1px] bg-white" />
              <div className="w-3 h-2 border-2 rounded-full border-white" />
              <div className="w-full h-[1px] bg-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigasi halaman menggunakan Link */}
      <ul className="absolute top-4 left-4 text-white space-y-1 text-sm">
        <li><Link href="/profil"></Link></li>
        <li><Link href="/first_time"></Link></li>
        <li><Link href="/detail_narasi"></Link></li>
        <li><Link href="/ide_submission"></Link></li>
        <li><Link href="/add_narasi"></Link></li>
        <li><Link href="/dashboard"></Link></li>
        <li><Link href="/pilih_cart"></Link></li>
        <li><Link href="/form_organisasi"></Link></li>
        <li><Link href="/form_user"></Link></li>
        <li><Link href="/update_narasi"></Link></li>
        <li><Link href="/first_time"></Link></li>
        <li><Link href="/history_submit"></Link></li>
        <li><Link href="/history_submit/pending"></Link></li>
        <li><Link href="/history_submit/in-progress"></Link></li>
        <li><Link href="/history_submit/done"></Link></li>
        <li><Link href="/history_submit/rejected"></Link></li>
        <li><Link href="/dashboard_user"></Link></li>
      </ul>
      <ul style={{ lineHeight: '2rem' }}>
        <li>
          <Link href="/auth" />
          <Link href="/profil"></Link>
          <Link href="/first_time"></Link>
          <Link href="/detail_narasi"></Link>
          <Link href="/ide_submission"></Link>
          <Link href="/narasi"></Link>
          <Link href="/dashboard"></Link>
        </li>
      </ul>
    </main>
  );
}
