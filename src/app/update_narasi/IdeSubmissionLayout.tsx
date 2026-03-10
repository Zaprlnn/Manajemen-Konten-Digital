'use client';

import { ReactNode } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FiSearch, FiHeart, FiBell, FiUser, FiBattery, FiArrowRight } from 'react-icons/fi';

interface LayoutProps {
  children: ReactNode;
  activeTab: 'brief' | 'idea';
}

export default function IdeSubmissionLayout({ children, activeTab }: LayoutProps) {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 relative">
              <Image src="/logo.png" alt="Logo" fill className="object-contain" />
            </div>
            <span className="text-gray-400">|</span>
            <span className="font-medium text-gray-700">organization</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative hidden md:flex">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <button className="text-gray-500 hover:text-gray-700 text-sm font-medium">Filter</button>
              </div>
            </div>
            <button className="text-gray-500 hover:text-gray-700 p-1">
              <FiHeart className="h-5 w-5" />
            </button>
            <button className="text-gray-500 hover:text-gray-700 p-1">
              <FiBell className="h-5 w-5" />
            </button>
            <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-300">
              <FiUser className="h-4 w-4 text-gray-500" />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full bg-[url('/bc.jpg')] bg-no-repeat bg-center bg-cover">
        <div className="w-full flex flex-col items-center justify-center text-center py-16 px-4">
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4">
            <Image src="/logo.jpg" alt="Logo" width={80} height={80} className="object-contain mb-4 md:mb-0" />
            <div className="text-white">
              <h1 className="text-2xl md:text-3xl font-bold">Dari Dapur Ibu, Menuju Layar Digital:</h1>
              <p className="text-white text-opacity-80">Cerita UMKM Perempuan Bangkit</p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <div className="w-full bg-[#0b1224] text-white px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          {/* Crowdfund */}
          <div className="flex items-start gap-4">
            <FiBattery className="text-green-400 text-2xl mt-1" />
            <div>
              <p className="text-sm">Crowdfund Terkumpul:</p>
              <p className="text-xl font-bold">Rp.7.580.000,00</p>
              <button className="mt-2 bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded text-sm">Donasi</button>
            </div>
          </div>

          {/* Status Ide */}
          <div className="flex items-start gap-2">
            <div className="h-3 w-3 bg-green-400 rounded-full mt-1" />
            <div>
              <p className="text-sm">Terbuka Untuk Ide</p>
              <p className="text-xl font-bold">7 Hari 08:42:56</p>
              <p className="text-sm text-gray-300">Deadline 7 Juli 2027</p>
            </div>
          </div>

          {/* Kategori */}
          <div>
            <p className="text-sm mb-1 font-medium">Project Category:</p>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Kampanye</li>
              <li>Marketing</li>
            </ul>
          </div>

          {/* Button Submit */}
          <div className="flex justify-end items-start">
            <button
              onClick={() => router.push('/update_narasi')}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded font-bold flex items-center gap-2"
            >
              SUBMIT IDEA <FiArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      {activeTab && (
        <div className="relative overflow-hidden">
          {/* Zigzag Decorative Icons */}
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={`bg-zigzag-${i}`}
              className={`absolute ${i % 2 === 0 ? 'right-0' : 'left-0'} z-0 opacity-50`}
              style={{ top: `${i * 300}px` }}
            >
              <img
                src={i % 2 === 0 ? '/bc2.png' : '/bc1.png'}
                alt="Decorative Icon"
                className="w-30 h-60"
              />
            </div>
          ))}

          <main className="relative z-10 mx-auto px-6 max-w-[90rem] py-12 w-full">
            <section className="bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-md overflow-hidden">
              <div className="flex border-b border-gray-200">
                <button
                  className={`flex-1 py-4 text-center font-medium ${activeTab === 'brief' ? 'border-b-2 border-gray-800 text-gray-800' : 'text-gray-500'}`}
                  onClick={() => router.push('/ide_submission')}
                >
                  Brief & Assets
                </button>
                <button
                  className={`flex-1 py-4 text-center font-medium ${activeTab === 'idea' ? 'border-b-2 border-gray-800 text-gray-800' : 'text-gray-500'}`}
                  onClick={() => router.push('/update_narasi')}
                >
                  Idea Submission
                </button>
              </div>
              {children}
            </section>
          </main>
        </div>
      )}
    </div>
  );
}