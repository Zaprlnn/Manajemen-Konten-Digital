"use client";

import Head from "next/head";
import Image from "next/image";
import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import WithdrawModal from "./popup_withdraw";
import TopupModal from "./popup_topup";
import { BellIcon, HeartIcon, UserCircle2Icon, UserCircleIcon } from "lucide-react";

const CircularBatteryIcon = ({ currentAmount, targetAmount }) => {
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

const API_BASE = "http://localhost:8010";

export default function Dashboard() {
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showTopup, setShowTopup] = useState(false);
  const [activeStatus, setActiveStatus] = useState("All");
  const [cardData, setCardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [saldo, setSaldo] = useState<number>(0);
  const [topupAmount, setTopupAmount] = useState<number>(0);
  const [topupLoading, setTopupLoading] = useState(false);
  const [topupError, setTopupError] = useState<string | null>(null);
  const [topupSuccess, setTopupSuccess] = useState<string | null>(null);
  const [selectedNarasiId, setSelectedNarasiId] = useState<string>("");
  const [tambahDanaAmount, setTambahDanaAmount] = useState<string>("");
  const [tambahDanaLoading, setTambahDanaLoading] = useState(false);
  const [tambahDanaError, setTambahDanaError] = useState<string | null>(null);
  const [tambahDanaSuccess, setTambahDanaSuccess] = useState<string | null>(null);
  const router = useRouter();

  // Ganti dengan id organisasi yang sesuai (bisa dari auth/user context)
  const [organisasi, setOrganisasi] = useState<{ uid: string } | null>(null);

  useEffect(() => {
    try {
      const organisasiStr = localStorage.getItem("organisasi");
      if (organisasiStr) {
        const parsed = JSON.parse(organisasiStr);
        if (parsed?.uid) {
          setOrganisasi(parsed);
        } else {
          console.warn("Organisasi di localStorage tidak valid", parsed);
        }
      }
    } catch (err) {
      console.error("Gagal membaca organisasi dari localStorage", err);
    }
  }, []);


  const organisasiId = organisasi?.uid || "";

  // Fetch narasi data from API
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
          organizationIcon: item.fotoProfile || "/logo.jpg",
          currentAmount: item["crowdfund"] || 0,
          targetAmount: (() => {
            // Sum all budget fields
            let total = 0;
            ["budget-infografis", "budget-poster", "budget-video", "budget-meme", "budget-gambar"].forEach((k) => {
              total += Number(item[k] || 0);
            });
            return total || 1;
          })(),
          daysLeft: (() => {
            if (!item.expired_at) return 0;
            const now = new Date();
            const exp = new Date(item.expired_at);
            const diff = Math.ceil((exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
            return diff > 0 ? diff : 0;
          })(),
          liked: false,
          status: item.status === "active" ? "Active" : "Non-Active",
        }));
        setCardData(mapped);
        setLoading(false);
      })
      .catch((err) => {
        setFetchError(err.message || "Error fetching data");
        setLoading(false);
      });
  }, []);

  // Fetch saldo organisasi dari API
  useEffect(() => {
    if (!organisasiId) return;
    fetch(`${API_BASE}/pembayaran/organisasi/${organisasiId}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to fetch saldo organisasi");
        return res.json();
      })
      .then((data) => {
        // data: array of pembayaran, sum field 'jumlah'
        const total = Array.isArray(data)
          ? data.reduce((sum, item) => sum + (item.jumlah || 0), 0)
          : 0;
        setSaldo(total);
      })
      .catch(() => setSaldo(0));
  }, [organisasiId]);

  // Handler top up saldo organisasi
  const handleTopup = async () => {
    setTopupError(null);
    setTopupSuccess(null);
    if (!organisasiId) {
      setTopupError("Organisasi tidak ditemukan.");
      return;
    }
    if (!topupAmount || isNaN(Number(topupAmount)) || Number(topupAmount) <= 0) {
      setTopupError("Masukkan jumlah top up yang valid.");
      return;
    }
    setTopupLoading(true);
    try {
      const res = await fetch(`${API_BASE}/pembayaran/organisasi`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organisasiId,
          jumlah: Number(topupAmount),
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Gagal top up saldo organisasi");
      }
      setTopupSuccess("Top up berhasil!");
      setTopupAmount(0);
      // Refresh saldo
      fetch(`${API_BASE}/pembayaran/organisasi/${organisasiId}`)
        .then(async (res) => {
          if (!res.ok) throw new Error("Failed to fetch saldo organisasi");
          return res.json();
        })
        .then((data) => {
          const total = Array.isArray(data)
            ? data.reduce((sum, item) => sum + (item.jumlah || 0), 0)
            : 0;
          setSaldo(total);
        })
        .catch(() => {});
    } catch (err: any) {
      setTopupError(err.message || "Gagal top up saldo organisasi");
    } finally {
      setTopupLoading(false);
    }
  };

  const handleLikeClick = () => router.push("");
  const handleNotificationClick = () => router.push("");
  const handleProfileClick = () => router.push("/dashboard_organisasi/profil");
  const handleViewFile = () => router.push("/ide_submission");
  const handleInfoClick = () => router.push("");
  const handleClickNarasi = () => router.push("/add_narasi");

  const handleToggleLike = (cardId) => {
    setCardData((prevData) =>
      prevData.map((card) =>
        card.id === cardId ? { ...card, liked: !card.liked } : card
      )
    );
  };

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { All: cardData.length };
    cardData.forEach((card) => {
      counts[card.status] = (counts[card.status] || 0) + 1;
    });
    return counts;
  }, [cardData]);

  const filteredCards = useMemo(() => {
    if (activeStatus === "All") return cardData;
    return cardData.filter((card) => card.status === activeStatus);
  }, [activeStatus, cardData]);

  const statuses = ["All", "Active", "Non-Active"];

  // Ambil daftar narasi untuk dropdown
  const narasiOptions = useMemo(
    () =>
      cardData.map((item) => ({
        id: item.id,
        title: item.title,
      })),
    [cardData]
  );

  // Handler tambah dana
  const handleTambahDana = async () => {
    setTambahDanaError(null);
    setTambahDanaSuccess(null);
    if (!selectedNarasiId) {
      setTambahDanaError("Pilih narasi terlebih dahulu.");
      return;
    }
    if (!tambahDanaAmount || isNaN(Number(tambahDanaAmount)) || Number(tambahDanaAmount) <= 0) {
      setTambahDanaError("Masukkan jumlah dana yang valid.");
      return;
    }
    if (!organisasiId) {
      setTambahDanaError("Organisasi tidak ditemukan.");
      return;
    }
    setTambahDanaLoading(true);
    try {
      const res = await fetch(`${API_BASE}/pembayaran`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          narasiId: selectedNarasiId,
          organisasiId,
          jumlah: Number(tambahDanaAmount),
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Gagal menambah dana");
      }
      setTambahDanaSuccess("Dana berhasil ditambahkan!");
      setTambahDanaAmount("");
      setSelectedNarasiId("");
      // Optionally, refresh saldo/narasi
    } catch (err: any) {
      setTambahDanaError(err.message || "Gagal menambah dana");
    } finally {
      setTambahDanaLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Dashboard Organisasi - Sinar</title>
      </Head>

      <div className="bg-gray-50 min-h-screen font-sans relative overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/gambar/circles-pattern.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "150px",
            opacity: 0.15,
          }}
        />

        <header className="bg-white shadow px-6 py-4 flex justify-between items-center relative z-10">
          <div className="flex items-center space-x-4">
            <Image
              src="/logo.png"
              alt="Logo Sinar"
              width={66}
              height={56}
              onClick={() => router.push("/")} 
              className="cursor-pointer"
            />
            <div className="border-l h-6 border-gray-300" />
            <span className="text-gray-600 text-base">Organization</span>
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
                <HeartIcon
                  className="w-5 h-5 cursor-pointer"
                />
              </button>
              <button onClick={handleNotificationClick}>
                <BellIcon
                  className="w-5 h-5 cursor-pointer"
                />
              </button>
              <button onClick={handleProfileClick}>
                <UserCircleIcon
                  className="w-6 h-6 cursor-pointer "
                />
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-[1200px] w-full h-[230px] mx-auto bg-white rounded-xl shadow-md p-6 flex justify-between items-start mt-4 relative z-10">
          <div className="flex flex-col gap-4 w-[65%]">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/gambar/solar_wallet-linear.png"
                  alt="wallet"
                  className="w-7 h-7"
                />
                <h2 className="text-lg font-medium text-gray-700">
                  Saldo <span className="font-bold text-black">Organisasi</span>
                </h2>
              </div>
              <div className="text-gray-600 text-sm flex items-center gap-1 cursor-pointer hover:text-black">
                <span onClick={() => setShowWithdraw(true)}>Withdraw</span>
                <span>|</span>
                <span onClick={() => setShowTopup(true)}>Top up</span>
                <span className="text-lg">›</span>
              </div>
            </div>

            <p className="text-[#34C334] text-3xl font-bold">
              Rp. {saldo.toLocaleString("id-ID")},00
            </p>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <img src="/gambar/Group.png" alt="history" className="w-5 h-5" />
              <span>History Donasi</span>
            </div>
            <div className="w-[70%] h-10 bg-gray-100 rounded-md shadow-inner" />
          </div>

          <div className="w-px h-full bg-gray-200 mx-6" />

          <div className="flex flex-col items-center justify-center w-[30%] gap-3">
            <h3 className="text-gray-700 font-medium text-center">
              Kirim Dana ke Narasi
            </h3>
            <div className="relative w-90">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <img
                  src="/gambar/iconnair.png"
                  alt="Icon Narasi"
                  className="w-5 h-5"
                />
              </div>
              <select
                className="appearance-none w-full bg-[#C2FFC9] text-green-900 pl-10 pr-10 py-2 rounded shadow border border-gray-200"
                value={selectedNarasiId}
                onChange={e => setSelectedNarasiId(e.target.value)}
              >
                <option value="">Pilih Narasi...</option>
                {narasiOptions.map((n) => (
                  <option key={n.id} value={n.id}>{n.title}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-green-800"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
            <input
              type="number"
              min={1}
              placeholder="Jumlah Dana (Rp)"
              className="mt-2 w-full bg-gray-100 border border-gray-200 rounded px-3 py-2 text-sm"
              value={tambahDanaAmount}
              onChange={e => setTambahDanaAmount(e.target.value)}
              disabled={tambahDanaLoading}
            />
            <button
              className={`bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-4 w-60 mt-2 rounded ${tambahDanaLoading ? "opacity-60 cursor-not-allowed" : ""}`}
              onClick={handleTambahDana}
              disabled={tambahDanaLoading}
            >
              {tambahDanaLoading ? "Memproses..." : "Tambah Dana"}
            </button>
            {tambahDanaError && (
              <div className="text-red-600 text-xs mt-1">{tambahDanaError}</div>
            )}
            {tambahDanaSuccess && (
              <div className="text-green-600 text-xs mt-1">{tambahDanaSuccess}</div>
            )}
          </div>
        </div>

        <h2 className="text-black text-3xl font-semibold text-center mb-3 mt-5 relative z-10">
          Narasi Hebat Lahir dari Kolaborasi.
        </h2>
        <div className="bg-[#1167B1] text-white max-w-[1200px] w-full h-[190px] mx-auto rounded-xl shadow-md p-6 flex justify-between items-start mt-6 relative z-10">
          <div>
            <p className="text-sm mb-4">Sinar Narasi Manager</p>
            <h3 className="text-xl font-semibold leading-snug">
              Kembangkan ide konten bersama Creator,
              <br />
              dukung melalui Crowdfunding,
              <br />
              dan Realisasikan Misi Organisasimu
            </h3>
          </div>
          <div>
            <img
              src="/logo.svg"
              alt="Sinar Logo"
              className="w-[200px] h-auto mt-4"
            />
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-8 mt-6">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <h3 className="text-3xl font-bold tracking-tight">
                <span className="text-blue-500">NARASI</span>
                <span className="text-gray-600">-MU</span>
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
              onClick={handleClickNarasi}
              className="z-10 flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg shadow transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v12m6-6H6"
                />
              </svg>
              <span>Tambah Narasi</span>
            </button>
          </div>

          <div className="flex justify-start gap-2 relative z-10">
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

        <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-8 mt-8 pb-12 relative z-10">
          {loading ? (
            <div className="col-span-full text-center text-gray-500 py-12">Loading...</div>
          ) : fetchError ? (
            <div className="col-span-full text-center text-red-500 py-12">{fetchError}</div>
          ) : filteredCards.length === 0 ? (
            <div className="col-span-full text-center text-gray-400 py-12">Tidak ada narasi.</div>
          ) : (
            filteredCards.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-4 w-[362px] h-[483px] mx-auto relative"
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

                <div className="mt-4">
                  <div className="flex items-start gap-3">
                    <Image
                      src={item.organizationIcon}
                      alt="Organization Logo"
                      width={48}
                      height={48}
                      className="rounded-full border border-gray-300 p-0.5 object-cover flex-shrink-0 mt-2"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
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
                    {/* Placeholder, ideally use item.deskripsi from API */}
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam
                    orci nunc, sodales sed sem eu, tincidunt facilisis nulla.
                  </p>
                  <div className="mt-4 flex justify-between items-center">
                    <div className="text-sm">
                      <span className="text-black font-light">Total </span>
                      <span className="text-[#2A9DF4] font-semibold">
                        Crowdfund
                      </span>
                      <br />
                      <span className="text-green-600 font-semibold">
                        {`Rp. ${(item.currentAmount ?? 0).toLocaleString("id-ID")},00`}
                      </span>
                    </div>
                    <button
                      onClick={() => router.push('/ide_submission')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm rounded transition-colors"
                    >
                      View file
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

       <div className="pointer-events-none absolute -left-[180px] top-[250px] z-0">
          <div className="w-[350px] h-[350px] rounded-full border-[24px] border-[#687C94]/80" />
          <div className="absolute top-[110px] left-[60px] w-[300px] h-[300px] rounded-full border-[20px] border-[#687C94]/60" />
        </div>
        <div className="pointer-events-none absolute left-0 bottom-0 translate-x-[-60%] translate-y-[60%] z-0">
          <div className="w-[320px] h-[320px] rounded-full border-[24px] border-[#687C94]/80" />
          <div className="absolute top-[80px] left-[100px] w-[280px] h-[280px] rounded-full border-[20px] border-[#687C94]/60" />
        </div>
        <div className="pointer-events-none absolute -right-[250px] top-[100px] z-0">
          <div className="relative w-[250px] h-[250px] rounded-full border-[24px] border-[#687C94]/80">
            <div className="absolute top-[50px] left-[50px] w-[300px] h-[300px] rounded-full border-[20px] border-[#687C94]/60" />
          </div>
        </div>
        <div className="pointer-events-none absolute -right-[200px] bottom-[450px] z-0">
          <div className="relative w-[350px] h-[350px] rounded-full border-[24px] border-[#687C94]/80">
            <div className="absolute top-[100px] left-[0px] w-[350px] h-[350px] rounded-full border-[20px] border-[#687C94]/60" />
          </div>
        </div>
        <WithdrawModal
          isOpen={showWithdraw}
          onClose={() => setShowWithdraw(false)}
        />
        <TopupModal isOpen={showTopup} onClose={() => setShowTopup(false)} />

        {/* Modal Top Up Organisasi */}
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
                <h2 className="text-xl font-bold mb-2">Top Up Saldo Organisasi</h2>
                <input
                  type="number"
                  min={1}
                  placeholder="Jumlah Top Up (Rp)"
                  className="w-full border border-gray-300 rounded px-3 py-2 mb-3"
                  value={topupAmount === 0 ? "" : topupAmount}
                  onChange={e => setTopupAmount(Number(e.target.value))}
                  disabled={topupLoading}
                />
                <button
                  className={`w-full bg-green-600 text-white font-bold py-2.5 rounded-lg hover:bg-green-700 transition-colors text-sm ${topupLoading ? "opacity-60 cursor-not-allowed" : ""}`}
                  onClick={handleTopup}
                  disabled={topupLoading}
                >
                  {topupLoading ? "Memproses..." : "Top Up"}
                </button>
                {topupError && (
                  <div className="text-red-600 text-xs mt-2">{topupError}</div>
                )}
                {topupSuccess && (
                  <div className="text-green-600 text-xs mt-2">{topupSuccess}</div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}