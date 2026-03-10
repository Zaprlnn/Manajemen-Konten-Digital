'use client';

import React from 'react';
import {
  BellIcon,
  HeartIcon,
  UserIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

const PendingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* === TOP NAVBAR === */}
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-md">
        {/* KIRI: Logo dan Title */}
        <div className="flex items-center gap-3" onClick={() => router.push('/dashboard_organisasi')}>
          <img src="/logo.png" alt="Logo S1nar Biru" className="h-8 w-auto" />
          <span className="text-sm font-semibold text-gray-800 ml-2">Organization</span>
        </div>

        {/* TENGAH + KANAN: Search + Creator + Icons (Gabung seperti desain) */}
        <div className="flex items-center gap-4 text-gray-700 text-sm">
          {/* Search Bar */}
          <div className="relative w-64">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 text-sm text-gray-800 focus:outline-none"
            />
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {/* Ornamen kiri bawah */}
          <div className="absolute bottom-50 left-20 -translate-x-1/2 translate-y-1/2">
            <img src="/circle-left2.png" alt="circle left" className="w-30 md:w-40" />
          </div>

          {/* Ornamen kanan atas */}
          <div className="absolute top-80 right-20 translate-x-1/2 -translate-y-1/2">
            <img src="/circle-right.png" alt="circle right" className="w-30 md:w-40" />
          </div>

          {/* Creator Dropdown */}
          <div className="flex items-center gap-1 px-3 py-1 rounded-md hover:bg-gray-100 cursor-pointer">
            <span>Creator</span>
            <ChevronDownIcon className="w-4 h-4" />
          </div>

          {/* Icons */}
          <HeartIcon className="w-5 h-5" />
          <BellIcon className="w-5 h-5" />
          <UserIcon className="w-5 h-5" />
        </div>
      </header>

      {/* === DETAIL SECTION === */}
      <main className="px-6 py-8 max-w-4xl mx-auto">
        {/* User and Status */}
        <div className="flex items-center gap-4 mb-6">
          <div className="rounded-full border p-2">
            <UserIcon className="w-8 h-8 text-gray-500" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-blue-800">irahrdnaa</h2>
            <div className="mt-1">
              <span className="inline-block bg-red-600 text-white text-xs px-2 py-0.5 rounded">Pending</span>
            </div>
          </div>
        </div>

        {/* Judul Narasi */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Judul Narasi</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            value="Narasi Kita untuk Dunia"
            readOnly
          />
        </div>

        {/* Kategori Konten */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Kategori Konten</label>
          <div className="flex gap-4">
            <input
              type="text"
              className="w-1/2 border border-gray-300 rounded px-3 py-2 text-sm"
              value="Meme"
              readOnly
            />
            <input
              type="text"
              className="w-1/2 border border-gray-300 rounded px-3 py-2 text-sm"
              value="Rp. 50.000,00"
              readOnly
            />
          </div>
        </div>

        {/* Deskripsi */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
          <div className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 bg-gray-50">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum fermentum pretium dictum. Quisque commodo, augue facilisis cursus imperdiet, enim ex finibus justo, eu vestibulum mauris tellus ac ipsum. Mauris maximus quam non neque euismod venenatis. Pellentesque vestibulum hendrerit risus quis lacinia. Maecenas at tortor volutpat, pharetra mi ac, posuere magna.
          </div>
        </div>

        {/* Preview File */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Preview File</h3>
          <div className="border rounded-lg px-4 py-4 flex items-center justify-center gap-6 bg-gray-50">
            <span className="text-gray-500">◀</span>
            <img
              src="/logo.png"
              alt="preview"
              className="h-24 w-auto object-contain"
            />
            <span className="text-gray-500">▶</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PendingPage;