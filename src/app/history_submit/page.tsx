"use client";

import React from "react";
import {
  BellIcon,
  HeartIcon,
  UserIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

const narasiList = [
  {
    status: "Pending",
    title: "Narasi Kita Untuk Dunia",
    description:
      "Dunia adalah hal terindah dimana kita bisa mencapai semua tujuan yang akan kita gapai",
    user: "irahrdnaa",
    badgeColor: "bg-red-600",
  },
  {
    status: "In Progress",
    title: "Narasi Kita Untuk Dunia",
    description:
      "Dunia adalah hal terindah dimana kita bisa mencapai semua tujuan yang akan kita gapai",
    user: "irahrdnaa",
    badgeColor: "bg-orange-500",
  },
  {
    status: "Rejected",
    title: "Narasi Kita Untuk Dunia",
    description:
      "Dunia adalah hal terindah dimana kita bisa mencapai semua tujuan yang akan kita gapai",
    user: "irahrdnaa",
    badgeColor: "bg-gray-800",
  },
  {
    status: "Done",
    title: "Narasi Kita Untuk Dunia",
    description:
      "Dunia adalah hal terindah dimana kita bisa mencapai semua tujuan yang akan kita gapai",
    user: "irahrdnaa",
    badgeColor: "bg-green-600",
  },
  {
    status: "Revision",
    title: "Narasi Kita Untuk Dunia",
    description:
      "Dunia adalah hal terindah dimana kita bisa mencapai semua tujuan yang akan kita gapai",
    user: "irahrdnaa",
    badgeColor: "bg-red-600",
  },
];

const HistoryPage = () => {
  const router = useRouter();

  const handleClick = (status: string) => {
    const path = status.toLowerCase().replace(/\s+/g, "-"); // ubah "In Progress" jadi "in-progress"
    router.push(`/history_submit/${path}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navbar */}
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Logo S1nar Biru" className="h-8 w-auto" />
          <span className="text-sm font-semibold text-gray-800 ml-2">
            Organization
          </span>
        </div>
        <div className="flex items-center gap-4">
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
          <HeartIcon className="w-5 h-5" />
          <BellIcon className="w-5 h-5" />
          <UserIcon className="w-5 h-5" />
        </div>
      </header>

      {/* Header Banner */}
      <section className="bg-blue-900 text-white px-8 py-6 flex justify-between items-center">
        <div>
          <p className="text-sm opacity-80 mb-1">Sinar Narasi Manager</p>
          <p className="text-base font-normal leading-relaxed">
            Kembangkan ide konten bersama Creator,
            <br />
            dukung melalui Crowdfunding,
            <br />
            dan Realisasikan Misi Organisasimu
          </p>
        </div>
        <img
          src="/logo.svg"
          alt="Logo S1nar Putih"
          className="h-20 w-auto object-contain"
        />
      </section>

      {/* History List */}
      <main className="px-6 py-8">
        <h2 className="text-center text-xl font-semibold mb-2">History</h2>
        <div className="w-20 h-1 mx-auto bg-gray-300 rounded mb-6"></div>

        <div className="max-w-4xl mx-auto space-y-6">
          {narasiList.map((item, index) => (
            <div
              key={index}
              onClick={() => {
                if (item.status === "Revision") {
                  window.location.href =
                    "http://localhost:3000/update_narasi/detail?id=4";
                } else {
                  handleClick(item.status);
                }
              }}
              className="flex items-start gap-4 border-b pb-4 cursor-pointer hover:bg-gray-50 rounded p-2"
            >
              <img
                src="/logo.jpg"
                alt="Logo History"
                className="h-10 w-10 object-contain rounded-full border"
                onClick={() => router.push("/dashboard_organisasi")}
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <span
                    className={`text-xs text-white px-2 py-0.5 rounded ${item.badgeColor}`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="text-sm text-gray-700">{item.description}</p>
                <p className="text-xs text-gray-400 mt-1">{item.user}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default HistoryPage;
