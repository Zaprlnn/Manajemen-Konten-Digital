"use client";

import Head from "next/head";
import Image from "next/image";
import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  BellIcon,
  FacebookIcon,
  HeartIcon,
  InstagramIcon,
  LinkedinIcon,
  UserCircle2Icon,
} from "lucide-react";
import { getCurrentUser, getUserProfile } from "../../../services/auth/auth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../services/auth/auth";

// Tipe untuk props CircularBatteryIcon
interface CircularBatteryIconProps {
  currentAmount: number;
  targetAmount: number;
}

const CircularBatteryIcon = ({
  currentAmount,
  targetAmount,
}: CircularBatteryIconProps) => {
  const fundedPercentage = (currentAmount / targetAmount) * 100;
  const displayPercentage = Math.min(fundedPercentage, 100);

  return (
    <div className="absolute top-5 right-5 z-10">
      <div className="w-14 h-14 rounded-full bg-white border-[3px] border-[#40D8FA] flex items-center justify-center shadow-lg">
        <div className="relative">
          <div className="w-6 h-10 border-2 border-gray-700 rounded-md bg-gray-100 flex flex-col-reverse p-0.5">
            <div
              className="w-full bg-green-500 rounded-sm"
              style={{ height: `100%` }}
            ></div>
          </div>
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-1 bg-gray-700 rounded-sm"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-gray-800 text-[10px] font-bold"
              style={{ textShadow: "0 0 2px white" }}
            >
              {Math.floor(displayPercentage)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Tipe untuk objek data kartu
interface CardData {
  id: number;
  title: string;
  image: string;
  organizationIcon: string;
  currentAmount: number;
  targetAmount: number;
  daysLeft: number;
  liked: boolean;
  // KOREKSI: Tipe status diubah sesuai kategori baru
  status: "meme" | "info grafis" | "vidio" | "foto" | "poster";
}

const API_BASE = "http://localhost:8010";

export default function Dashboard() {
  // KOREKSI: Tipe state diubah dan nilai awal menjadi "all"
  const [activeStatus, setActiveStatus] = useState<
    "all" | "meme" | "info grafis" | "vidio" | "foto" | "poster"
  >("all");
  const [cardData, setCardData] = useState<CardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [userSaldo, setUserSaldo] = useState<number>(0);
  const [showTopup, setShowTopup] = useState(false);
  const [topupAmount, setTopupAmount] = useState<number>(0);
  const [topupLoading, setTopupLoading] = useState(false);
  const [topupError, setTopupError] = useState<string | null>(null);
  const [topupSuccess, setTopupSuccess] = useState<string | null>(null);
  const [donationHistory, setDonationHistory] = useState([]);
  const router = useRouter();

  const handleLikeClick = () => router.push("/dashboard/favorites");
  const handleNotificationClick = () => router.push("/dashboard/notifications");
  const handleProfileClick = () => router.push("/dashboard_user/profil");
  const handleViewFile = () => router.push("/ide_submission");
  const handleInfoClick = () => router.push("/dashboard/info-narasi");

  const [formData, setFormData] = useState({ aboutMe: "" });
  const [orgData, setOrgData] = useState({
    nama: "",
    fotoUrl: "",
    domisili: "",
  });

  const handleToggleLike = (cardId: number) => {
    setCardData((prevData) =>
      prevData.map((card) =>
        card.id === cardId ? { ...card, liked: !card.liked } : card
      )
    );
  };

  // KOREKSI: Array statuses diubah sesuai kategori baru
  const statuses = [
    "all",
    "meme",
    "info grafis",
    "vidio",
    "foto",
    "poster",
  ] as const;

  type StatusCounts = {
    [key in (typeof statuses)[number]]: number;
  };

  // Fetch narasi from API
  useEffect(() => {
    setLoading(true);
    setFetchError(null);
    fetch(`${API_BASE}/narasi`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to fetch narasi");
        return res.json();
      })
      .then((data) => {
        // Map API data to cardData format
        const mapped = (data || []).map((item: any) => ({
          id: item.id,
          title: item.judul,
          image: item.fotoUrl || "/gambar/Hero.png",
          organizationIcon: item.fotoProfile || "/logo.png",
          currentAmount: item["crowdfund"] || 0,
          targetAmount: (() => {
            let total = 0;
            [
              "budget-infografis",
              "budget-poster",
              "budget-video",
              "budget-meme",
              "budget-gambar",
            ].forEach((k) => {
              total += Number(item[k] || 0);
            });
            return total || 1;
          })(),
          daysLeft: (() => {
            if (!item.expired_at) return 0;
            const now = new Date();
            const exp = new Date(item.expired_at);
            const diff = Math.ceil(
              (exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
            );
            return diff > 0 ? diff : 0;
          })(),
          liked: false,
          status: (() => {
            const kat = (item.kategory_konten || "").toLowerCase();
            if (kat === "meme") return "meme";
            if (kat === "infografis" || kat === "info grafis")
              return "info grafis";
            if (kat === "video" || kat === "vidio") return "vidio";
            if (kat === "foto" || kat === "gambar") return "foto";
            if (kat === "poster") return "poster";
            return "other";
          })(),
        }));
        setCardData(mapped);
        setLoading(false);
      })
      .catch((err) => {
        setFetchError(err.message || "Error fetching data");
        setLoading(false);
      });
  }, []);

  const statusCounts: StatusCounts = useMemo(() => {
    const counts: StatusCounts = {
      all: cardData.length,
      meme: 0,
      "info grafis": 0,
      vidio: 0,
      foto: 0,
      poster: 0,
    };
    cardData.forEach((card) => {
      if (counts[card.status] !== undefined) {
        counts[card.status]++;
      }
    });
    return counts;
  }, [cardData]);

  const filteredCards = useMemo(() => {
    if (activeStatus === "all") return cardData;
    return cardData.filter((card) => card.status === activeStatus);
  }, [activeStatus, cardData]);

  // Ambil user dari localStorage
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userStr = localStorage.getItem("user");
        if (!userStr) return;

        const user = JSON.parse(userStr);
        const uid = user.uid || user.user?.uid;
        if (!uid) return;

        // 🔹 Ambil saldo
        const res = await fetch(`${API_BASE}/pembayaran/saldo/${uid}`);
        const saldo = await res.json();
        setUserSaldo(saldo.saldo || 0);

        // 🔹 Ambil profil dari Firestore
        const userProfile = await getUserProfile(uid);
        if (userProfile) {
          setOrgData({
            nama: userProfile.nama || "Tanpa Nama",
            fotoUrl: userProfile.fotoUrl || "/gambar/image (1).png",
            domisili: userProfile.domisili || "",
          });
          setFormData({
            aboutMe: userProfile.aboutMe || "Belum ada deskripsi.",
          });
        }
      } catch (err) {
        console.error("Gagal fetch data:", err);
      }
    };

    fetchData();
  }, []);

  // Handler top up saldo user
  const handleTopup = async () => {
    setTopupError(null);
    setTopupSuccess(null);
    let userId = "";
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        userId = user.uid || user.user?.uid || "";
      }
    } catch {}
    if (!userId) {
      setTopupError("User tidak ditemukan.");
      return;
    }
    if (
      !topupAmount ||
      isNaN(Number(topupAmount)) ||
      Number(topupAmount) <= 0
    ) {
      setTopupError("Masukkan jumlah top up yang valid.");
      return;
    }
    setTopupLoading(true);
    try {
      const res = await fetch(`${API_BASE}/pembayaran/topup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          jumlah: Number(topupAmount),
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Gagal top up saldo");
      }
      setTopupSuccess("Top up berhasil!");
      setTopupAmount(0);
      // Refresh saldo
      fetch(`${API_BASE}/pembayaran/saldo/${userId}`)
        .then(async (res) => {
          if (!res.ok) throw new Error("Gagal fetch saldo user");
          return res.json();
        })
        .then((data) => {
          setUserSaldo(data.saldo || 0);
        })
        .catch(() => {});
    } catch (err: any) {
      setTopupError(err.message || "Gagal top up saldo");
    } finally {
      setTopupLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Dashboard Organisasi - Sinar</title>
      </Head>

      <div className="bg-gray-50 min-h-screen font-sans relative overflow-x-hidden overflow-y-hidden">
        {/* Latar Belakang Pola */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/gambar/circles-pattern.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "150px",
            opacity: 0.15,
          }}
        />

        {/* Decorative Circles */}
        <div className="pointer-events-none absolute -left-[210px] top-[850px] z-0">
          <div className="w-[450px] h-[450px] rounded-full border-[24px] border-[#687C94]/80" />
          <div className="absolute top-[80px] left-[100px] w-[300px] h-[300px] rounded-full border-[20px] border-[#687C94]/60" />
        </div>
        <div className="pointer-events-none absolute left-0 bottom-150 translate-x-[-60%] translate-y-[60%] z-0">
          <div className="w-[420px] h-[420px] rounded-full border-[24px] border-[#687C94]/80" />
          <div className="absolute top-[80px] left-[100px] w-[280px] h-[280px] rounded-full border-[20px] border-[#687C94]/60" />
        </div>
        <div className="pointer-events-none absolute -right-[250px] top-[430px] z-0">
          <div className="relative w-[450px] h-[450px] rounded-full border-[24px] border-[#687C94]/80">
            <div className="absolute top-[50px] left-[50px] w-[300px] h-[300px] rounded-full border-[20px] border-[#687C94]/60" />
          </div>
        </div>
        <div className="pointer-events-none absolute -right-[200px] bottom-[900px] z-0">
          <div className="relative w-[350px] h-[350px] rounded-full border-[24px] border-[#687C94]/80">
            <div className="absolute top-[100px] left-[0px] w-[300px] h-[300px] rounded-full border-[20px] border-[#687C94]/60" />
          </div>
        </div>

        {/* Konten Utama */}
        <div className="relative z-10">
          <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Image src="/logo.png" alt="Logo Sinar" width={66} height={56} onClick={() => router.push("/")} 
              className="cursor-pointer"/>
              <div className="border-l h-6 border-gray-300" />
              <span className="text-gray-600 text-base">Creator</span>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center bg-white border rounded-full shadow px-4 py-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-400 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18.5a7.5 7.5 0 006.15-1.85z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search..."
                  className="outline-none border-none text-sm w-32 bg-transparent"
                />
                <div className="border-l h-5 mx-2 border-gray-300" />
                <select className="text-sm bg-transparent outline-none">
                  <option>Creator</option>
                </select>
              </div>
              <div className="flex items-center space-x-4 text-gray-600 text-xl">
                <button onClick={handleLikeClick}>
                  <HeartIcon className="h-5 w-5 text-gray-700" />
                </button>
                <button onClick={handleNotificationClick}>
                  <BellIcon className="h-5 w-5 text-gray-700" />
                </button>
                <button onClick={handleProfileClick}>
                  <UserCircle2Icon className="w-6 h-6 text-gray-700" />
                </button>
              </div>
            </div>
          </header>

          {/* Gambar Cover Photo */}
          <div className="mx-auto mt-0">
            <div className="w-full shadow-md overflow-hidden">
              <Image
                src="/Cover-Photo.png"
                alt="Cover Photo"
                width={1200}
                height={250}
                layout="responsive"
                objectFit="cover"
              />
            </div>
          </div>

          {/* Kontainer Utama untuk Profil dan Saldo */}
          <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start gap-6 -mt-10 relative z-20 px-4 overflow-hidden">
            {/* Kolom Kiri: GARIS DI ATAS IKON SOSMED DIHAPUS */}
            <div className="w-full md:w-[300px] flex-shrink-0 mt-12">
              {/* 1. FRAME LUAR (Pembungkus Utama) */}
              <div className="bg-slate-100 rounded-xl shadow-lg p-4">
                <div className="flex flex-col gap-4">
                  {/* 2. FRAME DALAM 1: KARTU PROFIL */}
                  <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center relative overflow-hidden">
                    <Image
                      src={orgData.fotoUrl || "/gambar/image (1).png"}
                      alt="Profile Picture"
                      width={100}
                      height={100}
                      className="rounded-full border-4 border-white shadow-lg -mt-5 bg-gray-100 object-cover"
                    />
                    <div className="mt-4 text-center">
                      <div className="inline-block bg-[#1167B1] text-white px-4 py-2 rounded-md font-bold text-lg">
                        {orgData?.nama || ""}
                      </div>
                      <p className="text-gray-600 text-sm mt-1">{orgData.domisili || "Belum diisi"}</p>
                      <button
                        onClick={() => router.push("/dashboard_user/profil")}
                        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full flex items-center justify-center gap-2 mx-auto"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Edit
                      </button>
                    </div>
                  </div>
                  {/* 3. FRAME DALAM 2: KARTU ABOUT ME */}
                  <div className="bg-white rounded-xl shadow-md p-4">
                    <h4 className="text-lg font-semibold text-gray-800 px-2">
                      About Me
                    </h4>

                    {/* Frame untuk teks Lorem Ipsum */}
                    <div className="bg-slate-100 rounded-lg p-4 mt-2">
                      <p className="text-sm text-gray-700">
                        {formData.aboutMe || "Belum ada deskripsi diri."}
                      </p>
                    </div>
                    {/* Ikon Media Sosial (Tanpa Garis Pemisah) */}
                    <div className="mt-6 flex justify-center space-x-6">
                      <a href="#" className="text-gray-500 hover:text-gray-800">
                        <LinkedinIcon width={24} height={24} />
                      </a>
                      <a href="#" className="text-gray-500 hover:text-gray-800">
                        <InstagramIcon width={24} height={24} />
                      </a>
                      <a href="#" className="text-gray-500 hover:text-gray-800">
                        <FacebookIcon width={24} height={24} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Saldo Card */}
            <div className="w-full md:w-[px] bg-white rounded-xl shadow-md p-6 flex flex-col justify-start gap-4 h-[230px] md:mt-16">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="/gambar/solar_wallet-linear.png"
                    alt="wallet"
                    className="w-7 h-7"
                  />
                  <h2 className="text-lg font-medium text-gray-700">
                    Saldo <span className="font-bold text-black">User</span>
                  </h2>
                </div>
                <button
                  className="text-blue-600 text-sm underline ml-2"
                  onClick={() => setShowTopup(true)}
                >
                  Top Up
                </button>
              </div>
              <p className="text-[#34C334] text-3xl font-bold">
                Rp. {userSaldo.toLocaleString("id-ID")},00
              </p>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <img
                  src="/gambar/Group.png"
                  alt="history"
                  className="w-5 h-5"
                />
                <span>History Donasi</span>
              </div>
              <div className="w-[70%] h-10 bg-gray-100 rounded-md shadow-inner" />
            </div>
          </div>

          {/* Sisa Konten Halaman */}
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            <h2 className="text-black text-3xl font-semibold text-center mb-3 mt-12">
              Narasi Hebat Lahir dari Kolaborasi.
            </h2>
            <div className="bg-[#1167B1] text-white w-full mx-auto rounded-xl shadow-md p-6 flex justify-between items-start mt-6">
              <div>
                <p className="text-sm mb-4">Sinar Narasi Manager</p>
                <h3 className="text-xl font-semibold leading-snug">
                  Kembangkan ide konten bersama Creator,
                  <br />
                  dukung melalui Crowdfunding,
                  <br />
                  dan Realisasikan Misi Organisasimu
                </h3>
                <button className="mt-6 bg-white text-[#1167B1] font-bold py-2 px-6 rounded-lg hover:bg-gray-200 transition-colors">
                  Get Started
                </button>
              </div>
              <div>
                <img
                  src="/logo.svg"
                  alt="Sinar Logo"
                  className="w-[200px] h-auto mt-4"
                />
              </div>
            </div>

            <div className="mt-12">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-3xl font-bold tracking-tight">
                    <span className="text-gray-600">DAFTAR</span>{" "}
                    <span className="text-blue-500">NARASI</span>
                  </h3>
                  <button
                    onClick={handleInfoClick}
                    className="w-6 h-6 rounded-full border-2 border-gray-400 flex items-center justify-center cursor-pointer"
                  >
                    <span className="font-semibold text-gray-500 text-lg leading-none -translate-y-px">
                      !
                    </span>
                  </button>
                </div>
                <button
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-sm rounded-md transition-colors ml-2"
                  onClick={() => router.push("/history_submit")}
                >
                  History
                </button>
              </div>
              {/* Tombol filter dirender dari array statuses yang baru */}
              <div className="flex justify-start gap-2 flex-wrap">
                {statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => setActiveStatus(status)}
                    className={`px-4 py-1 rounded-full text-sm font-medium transition-colors duration-200 flex items-center gap-2 ${
                      activeStatus === status
                        ? "bg-[#19429D] text-white border-transparent"
                        : "bg-white border border-gray-300 hover:bg-gray-100"
                    }`}
                  >
                    {status}
                    <span
                      className={`text-xs rounded-full px-1.5 py-0.5 font-semibold ${
                        activeStatus === status
                          ? "bg-white/25 text-white"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {statusCounts[status] || 0}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Grid Kartu Narasi */}
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-8 mt-8 pb-12">
            {loading ? (
              <div className="col-span-full text-center text-gray-500 py-12">
                Loading...
              </div>
            ) : fetchError ? (
              <div className="col-span-full text-center text-red-500 py-12">
                {fetchError}
              </div>
            ) : filteredCards.length === 0 ? (
              <div className="col-span-full text-center text-gray-400 py-12">
                Tidak ada narasi.
              </div>
            ) : (
              filteredCards.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-md p-4 w-full h-[483px] mx-auto relative flex flex-col"
                >
                  <CircularBatteryIcon
                    currentAmount={item.currentAmount}
                    targetAmount={item.targetAmount}
                  />
                  <div>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  <div className="mt-4 flex flex-col flex-grow">
                    <div className="flex items-start gap-3">
                      <Image
                        src={item.organizationIcon}
                        alt="Organization Logo"
                        width={48}
                        height={48}
                        className="rounded-full border border-gray-300 p-0.5 object-cover flex-shrink-0 mt-2"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h2 className="text-lg font-semibold text-gray-900 leading-tight pr-2">
                            {item.title}
                          </h2>
                          <button
                            onClick={() => handleToggleLike(item.id)}
                            className="flex-shrink-0"
                          >
                            <img
                              src={
                                item.liked
                                  ? "/gambar/vector.png"
                                  : "/gambar/like.png"
                              }
                              alt="Like Icon"
                              className="w-6 h-6"
                            />
                          </button>
                        </div>
                        <p className="text-sm text-gray-500 mt-0.5">
                          Organization Name
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
                          <span>{`🕒 ${item.daysLeft} hari lagi`}</span>
                          <span>•</span>
                          <span className="font-medium text-green-600">{`${Math.floor(
                            (item.currentAmount / item.targetAmount) * 100
                          )}% funded`}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-3 line-clamp-2">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Nam orci nunc, sodales sed sem eu, tincidunt facilisis
                      nulla.
                    </p>
                    <div className="mt-auto pt-4 flex justify-between items-center">
                      <div className="text-sm">
                        <span className="text-black font-light">Total </span>
                        <span className="text-[#2A9DF4] font-semibold">
                          Crowdfund
                        </span>
                        <br />
                        <span className="text-green-600 font-semibold">{`Rp. ${item.currentAmount.toLocaleString(
                          "id-ID"
                        )},00`}</span>
                      </div>
                      <button
                        onClick={handleViewFile}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm rounded-md transition-colors"
                      >
                        View file
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Modal Top Up */}
      {showTopup && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 font-sans">
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg w-full max-w-md relative">
            <button
              onClick={() => setShowTopup(false)}
              className="absolute top-4 right-4 bg-[#2566B2]/50 border border-[#03254C] hover:bg-[#2566B2]/70 rounded-lg p-1.5 transition-colors z-10"
              aria-label="Tutup modal"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">Top Up Saldo</h2>
              <input
                type="number"
                min={1}
                placeholder="Jumlah Top Up (Rp)"
                className="w-full border border-gray-300 rounded px-3 py-2 mb-3"
                value={topupAmount === 0 ? "" : topupAmount}
                onChange={(e) => setTopupAmount(Number(e.target.value))}
                disabled={topupLoading}
              />
              <button
                className={`w-full bg-green-600 text-white font-bold py-2.5 rounded-lg hover:bg-green-700 transition-colors text-sm ${
                  topupLoading ? "opacity-60 cursor-not-allowed" : ""
                }`}
                onClick={handleTopup}
                disabled={topupLoading}
              >
                {topupLoading ? "Memproses..." : "Top Up"}
              </button>
              {topupError && (
                <div className="text-red-600 text-xs mt-2">{topupError}</div>
              )}
              {topupSuccess && (
                <div className="text-green-600 text-xs mt-2">
                  {topupSuccess}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
