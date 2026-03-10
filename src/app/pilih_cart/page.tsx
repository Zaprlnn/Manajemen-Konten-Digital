'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaUsers, FaUser } from 'react-icons/fa';
import "@fontsource/lato";

export default function PilihCartPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<'organisasi' | 'creator'>('organisasi');

  function handleSubmit() {
    localStorage.setItem("register_role", selected);
    
    if (selected === 'organisasi') {
      router.push('/form_organisasi');
    } else {
      router.push('/form_user');
    }
  }
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white relative overflow-hidden">
      {/* Logo kiri atas */}
      <div className="absolute top-6 left-6">
        <img src="/logo.png" alt="logo" className="w-full max-w-[80px] h-auto" />
      </div>

      {/* KIRI */}
      <div className="pointer-events-none absolute -left-[200px] bottom-[-100px]">
        <div className="w-[450px] h-[450px] rounded-full border-[28px] border-[#4E5E72]/80" />
        <div className="absolute top-[90px] left-[90px] w-[400px] h-[400px] rounded-full border-[24px] border-[#4E5E72]/60" />
      </div>

      {/* KANAN */}
      <div className="pointer-events-none absolute -right-[200px] top-[100px]">
        <div className="w-[450px] h-[450px] rounded-full border-[28px] border-[#4E5E72]/80" />
        <div className="absolute top-[150px] right-[50px] w-[400px] h-[400px] rounded-full border-[24px] border-[#4E5E72]/60" />
      </div>

      {/* Konten utama */}
      <div className="text-center z-10 px-4"
        style={{ fontFamily: "Lato, sans-serif" }}

      >
        <h2 className="text-lg font-medium text-gray-800 text-[30px]">
          Gabung sebagai{' '}
          <span className="text-blue-700 font-semibold">Organisasi</span> atau{' '}
          <span className="text-blue-700 font-semibold">Creator</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-6 mt-8 text-left">
          {/* Card Organisasi */}
          <div
            onClick={() => setSelected('organisasi')}
            className={`relative w-60 p-5 border rounded-lg cursor-pointer transition-all ${
              selected === 'organisasi' ? 'border-black' : 'border-gray-300'
            }`}
          >
            <input
              type="radio"
              name="role"
              className="absolute top-3 right-3"
              checked={selected === 'organisasi'}
              onChange={() => setSelected('organisasi')}
            />
            <div className="flex flex-col items-right gap-2 mt-4">
              <FaUsers className="text-3xl text-gray-700" />
              <p className="font-medium">Daftar menjadi</p>
              <p className="text-blue-700 font-semibold">Organisasi</p>
            </div>
          </div>

          {/* Card Creator */}
          <div
            onClick={() => setSelected('creator')}
            className={`relative w-60 p-5 border rounded-lg cursor-pointer transition-all ${
              selected === 'creator' ? 'border-black' : 'border-gray-300'
            }`}
          >
            <input
              type="radio"
              name="role"
              className="absolute top-3 right-3"
              checked={selected === 'creator'}
              onChange={() => setSelected('creator')}
            />
            <div className="flex flex-col items-right gap-2 mt-4">
              <FaUser className="text-2xl text-gray-700" />
              <p className="font-medium">Daftar menjadi</p>
              <p className="text-blue-700 font-semibold">Creator</p>
            </div>
          </div>
        </div>

        {/* Tombol Buat Akun */}
        <button
          onClick={handleSubmit}
          className="mt-10 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-all"
        >
          Buat Akun
        </button>
      </div>
    </div>
  );
}
