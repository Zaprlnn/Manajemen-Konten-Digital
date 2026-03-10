"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import popupImg from "@/public/popup.png";

const API_BASE = "http://localhost:8010";

const kategoriToApi = {
  Gambar: { api: "gambar", budget: "budget_gambar" },
  Video: { api: "video", budget: "budget_video" },
  Meme: { api: "meme", budget: "budget_meme" },
  Poster: { api: "poster", budget: "budget_poster" },
  Infografis: { api: "infografis", budget: "budget_infografis" },
  Artikel: { api: "artikel", budget: "budget_artikel" }, // not in API, but for future
  Podcast: { api: "podcast", budget: "budget_podcast" }, // not in API, but for future
  Dokument: { api: "dokument", budget: "budget_dokument" }, // not in API, but for future
};

const AddNarasi: React.FC = () => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [kategori, setKategori] = useState<string>("");
  const [harga, setHarga] = useState<string>("");
  const [kategoriHargaList, setKategoriHargaList] = useState<{ kategori: string; harga: string }[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [showSuccessPopup, setShowSuccessPopup] = useState<boolean>(false);
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [targetDana, setTargetDana] = useState("");
  const [durasi, setDurasi] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFile(file);
    setFileName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => setPreviewUrl(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleAddKategoriHarga = () => {
    if (kategori && harga) {
      if (editingIndex !== null) {
        // Mode edit - update existing item
        const updatedList = [...kategoriHargaList];
        updatedList[editingIndex] = { kategori, harga };
        setKategoriHargaList(updatedList);
        setEditingIndex(null);
      } else {
        // Mode add - add new item
        setKategoriHargaList([...kategoriHargaList, { kategori, harga }]);
      }
      setKategori("");
      setHarga("");
    }
  };

  const handleEditKategoriHarga = (index: number) => {
    const item = kategoriHargaList[index];
    setKategori(item.kategori);
    setHarga(item.harga);
    setEditingIndex(index);
  };

  const handleDeleteKategoriHarga = (index: number) => {
    const updatedList = kategoriHargaList.filter((_, i) => i !== index);
    setKategoriHargaList(updatedList);
    
    // Reset editing state if we're deleting the item being edited
    if (editingIndex === index) {
      setEditingIndex(null);
      setKategori("");
      setHarga("");
    }
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setKategori("");
    setHarga("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Validation
    if (!judul.trim()) return setErrorMsg("Judul wajib diisi.");
    if (!deskripsi.trim()) return setErrorMsg("Deskripsi wajib diisi.");
    if (kategoriHargaList.length === 0) return setErrorMsg("Minimal 1 kategori & harga.");
    // id_organisasi hardcoded, replace with actual org id if available
    const id_organisasi = "ORG123";

    // Map kategoriHargaList to API fields
    let kategory_konten = "";
    const budgetFields: Record<string, number> = {
      "budget_infografis": 0,
      "budget_poster": 0,
      "budget_video": 0,
      "budget_meme": 0,
      "budget_gambar": 0,
    };
    kategoriHargaList.forEach(({ kategori, harga }) => {
      const lower = kategori.toLowerCase();
      if (lower === "infografis") {
        budgetFields["budget_infografis"] = Number(harga) || 0;
        kategory_konten = "infografis";
      } else if (lower === "poster") {
        budgetFields["budget_poster"] = Number(harga) || 0;
        kategory_konten = "poster";
      } else if (lower === "video") {
        budgetFields["budget_video"] = Number(harga) || 0;
        kategory_konten = "video";
      } else if (lower === "meme") {
        budgetFields["budget_meme"] = Number(harga) || 0;
        kategory_konten = "meme";
      } else if (lower === "gambar") {
        budgetFields["budget_gambar"] = Number(harga) || 0;
        kategory_konten = "gambar";
      }
    });

    // Use the first kategori as kategory_konten
    if (!kategory_konten && kategoriHargaList.length > 0) {
      kategory_konten = kategoriHargaList[0].kategori.toLowerCase();
    }

    const formData = new FormData();
    formData.append("judul", judul);
    formData.append("deskripsi", deskripsi);
    formData.append("id_organisasi", id_organisasi);
    if (targetDana) formData.append("crowdfund", targetDana);
    if (durasi) {
      // expired_at = now + durasi (days)
      const now = new Date();
      now.setDate(now.getDate() + Number(durasi));
      formData.append("expired_at", now.toISOString());
    }
    formData.append("status", "active");
    formData.append("kategory_konten", kategory_konten);
    Object.entries(budgetFields).forEach(([k, v]) => formData.append(k, String(v)));
    if (file) formData.append("foto", file);

    try {
      const res = await fetch(`${API_BASE}/narasi`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Gagal upload narasi");
      }
      setShowSuccessPopup(true);
      // Reset form
      setJudul("");
      setDeskripsi("");
      setTargetDana("");
      setDurasi("");
      setKategori("");
      setHarga("");
      setKategoriHargaList([]);
      setEditingIndex(null);
      setPreviewUrl(null);
      setFileName(null);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err: any) {
      setErrorMsg(err.message || "Gagal upload narasi");
    }
  };

  const handleClosePopup = () => {
    setShowSuccessPopup(false);
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden bg-white text-gray-800">
     {/* ===== 8 LINGKARAN: 4 KIRI (2 atas + 2 bawah), 4 KANAN (2 atas + 2 bawah) ===== */}

{/* === KIRI ATAS === */}
<div className="pointer-events-none absolute -left-[200px] top-[180px]">
  {/* besar */}
  <div className="w-[300px] h-[300px] rounded-full border-[20px] border-[#687C94]/80" />
  {/* kecil */}
  <div className="absolute top-[150px] left-[50px] w-[280px] h-[280px] rounded-full border-[20px] border-[#687C94]/60" />
</div>

{/* === KIRI BAWAH – DI POJOK SUDUT KIRI BAWAH === */}
<div className="pointer-events-none absolute left-0 bottom-0 translate-x-[-60%] translate-y-[60%]">
  {/* besar */}
  <div className="w-[400px] h-[400px] rounded-full border-[24px] border-[#687C94]/80" />
  {/* kecil */}
  <div className="absolute top-[90px] left-[90px] w-[200px] h-[200px] rounded-full border-[20px] border-[#687C94]/60" />
</div>

{/* === KANAN ATAS === */}
<div className="pointer-events-none absolute -right-[200px] top-[20px]">
  {/* besar */}
  <div className="w-[300px] h-[300px] rounded-full border-[20px] border-[#687C94]/80" />
  {/* kecil */}
  <div className="absolute top-[150px] right-[50px] w-[280px] h-[280px] rounded-full border-[20px] border-[#687C94]/60" />
</div>

{/* === KANAN BAWAH === */}
<div className="pointer-events-none absolute -right-[200px] bottom-[20px]">
  {/* besar */}
  <div className="w-[300px] h-[300px] rounded-full border-[20px] border-[#687C94]/80" />
  {/* kecil */}
  <div className="absolute top-[150px] right-[50px] w-[280px] h-[280px] rounded-full border-[20px] border-[#687C94]/60" />
</div>


     {/* ===== HEADER ===== */}
<header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm relative z-10">
  {/* Logo + Label */}
  <div className="flex items-center gap-3">
    <Image src="/logo.png" alt="Sinar Logo" width={65} height={32} priority />
    <span className="h-6 w-px bg-gray-300" />
    <span className="text-sm text-gray-600">Organization</span>
  </div>

  {/* Search + Creator + Icons */}
  <div className="flex items-center gap-4 text-sm text-gray-600">
    {/* kapsul search + creator */}
    <div className="flex items-center gap-2 rounded-full border px-3 py-1.5">
      {/* ikon kaca pembesar */}
      <svg
        className="h-4 w-4 text-gray-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path d="M21 21l-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0z" />
      </svg>

      {/* input search – lebar seragam */}
      <input
        type="text"
        placeholder="Search..."
        className="w-44 bg-transparent placeholder-gray-400 focus:outline-none text-sm"
      />

      {/* garis vertikal */}
      <span className="h-5 w-px bg-gray-300" />

      {/* label Creator (bisa ganti dropdown kalau mau) */}
      <span className="text-gray-400">Creator ▾</span>
    </div>

    {/* Icons */}
    <svg
      className="h-5 w-5 text-gray-600 hover:text-gray-800 cursor-pointer"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
    <svg
      className="h-5 w-5 text-gray-600 hover:text-gray-800 cursor-pointer"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
    <div className="h-6 w-6 rounded-full border border-gray-600 flex items-center justify-center cursor-pointer hover:border-gray-800">
      <svg
        className="h-4 w-4 text-gray-600 hover:text-gray-800"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </div>
  </div>
</header>

      {/* ───────────────────────── Main content */}
      <main className="flex flex-1 items-start justify-center px-10 py-6">
        <div className="relative w-full max-w-[857px] rounded bg-white p-8 shadow-md">
          {/* Title */}
          <div className="mb-6 flex items-center gap-5">
            <div className="flex h-[90px] w-[90px] items-center justify-center rounded-full bg-gray-100 text-4xl">⌘</div>
            <h1 className="text-3xl font-bold text-gray-900">
              Buat <span className="text-blue-600">Narasi</span> Baru
            </h1>
          </div>

          {/* Form */}
          <form className="space-y-6 text-sm" onSubmit={handleSubmit}>
            {/* Judul */}
            <div>
              <label className="font-medium">Judul Narasi</label>
              <input
                type="text"
                placeholder="Isi judul narasi yang menarik"
                className="mt-1 w-full rounded border border-gray-300 px-4 py-2"
                value={judul}
                onChange={e => setJudul(e.target.value)}
              />
            </div>

            {/* Kategori + Harga */}
            <div>
              <label className="font-medium">Kategori Konten</label>
              <select className="mt-1 w-full rounded border border-gray-300 bg-white px-4 py-2" value={kategori} onChange={(e) => setKategori(e.target.value)}>
                <option value="">Pilih Kategori</option>
                <option value="Gambar">Gambar</option>
                <option value="Video">Video</option>
                <option value="Meme">Meme</option>
                <option value="Podcast">Podcast</option>
                <option value="Dokument">Dokument</option>
                <option value="Artikel">Artikel</option>
              </select>
            </div>
            {kategori && (
              <div className="flex items-end gap-4">
                <div className="w-1/2">
                  <label className="font-medium">Kategori</label>
                  <input type="text" value={kategori} readOnly className="mt-1 w-full rounded border border-gray-300 px-4 py-2 bg-gray-50" />
                </div>
                <div className="w-1/2">
                  <label className="font-medium">Harga</label>
                  <input type="text" placeholder="Masukkan harga..." value={harga} onChange={(e) => setHarga(e.target.value)} className="mt-1 w-full rounded border border-gray-300 px-4 py-2" />
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={handleAddKategoriHarga} className="mt-auto h-10 rounded bg-blue-600 px-4 text-white hover:bg-blue-700">
                    {editingIndex !== null ? "Update" : "Tambah"}
                  </button>
                  {editingIndex !== null && (
                    <button type="button" onClick={handleCancelEdit} className="mt-auto h-10 rounded bg-gray-500 px-4 text-white hover:bg-gray-600">
                      Batal
                    </button>
                  )}
                </div>
              </div>
            )}
            {kategoriHargaList.length > 0 && (
              <div>
                <label className="font-medium">Kategori & Harga yang Dipilih</label>
                <div className="mt-2 space-y-2 rounded border border-gray-300 bg-gray-50 p-3">
                  {kategoriHargaList.map((item, idx) => (
                    <div key={idx} className={`flex items-center justify-between rounded border-b border-gray-200 pb-2 last:border-none ${editingIndex === idx ? 'bg-blue-50 border-blue-200' : ''}`}>
                      <div className="flex items-center gap-4">
                        <span className="font-medium">{item.kategori}</span>
                        <span className="text-gray-600">|</span>
                        <span className="text-green-600 font-medium">{item.harga}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditKategoriHarga(idx)}
                          className="text-blue-600 hover:text-blue-800 text-sm px-2 py-1 rounded hover:bg-blue-100"
                          disabled={editingIndex !== null && editingIndex !== idx}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteKategoriHarga(idx)}
                          className="text-red-600 hover:text-red-800 text-sm px-2 py-1 rounded hover:bg-red-100"
                        >
                          🗑️ Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Assets */}
            <div>
              <label className="font-medium">Assets</label>
              <div className="mt-1 flex items-center gap-4 rounded border border-gray-300 p-4">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded bg-gray-100">
                  {previewUrl ? (
                    <img src={previewUrl} alt="preview" className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-xs text-gray-400">preview</span>
                  )}
                </div>
                <div className="flex flex-col">
                  <label className="cursor-pointer text-blue-600 hover:underline">
                    Upload Foto atau Video
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleFileChange}
                      ref={fileInputRef}
                    />
                  </label>
                  <span className="text-xs text-gray-500">Gambar atau video utama, max 5MB</span>
                  {fileName && <span className="text-xs text-green-600">✅ {fileName}</span>}
                </div>
              </div>
            </div>

            {/* Deskripsi */}
            <div>
              <label className="font-medium">Deskripsi</label>
              <textarea
                rows={3}
                placeholder="Isi ringkasan singkat yang menarik perhatian"
                className="mt-1 w-full resize-none rounded border border-gray-300 px-4 py-2"
                value={deskripsi}
                onChange={e => setDeskripsi(e.target.value)}
              />
            </div>

            {/* Ide Konten */}
            <div>
              <label className="font-medium">Ide Konten yang Diajukan</label>
              <div className="mt-1 rounded border border-gray-300 bg-gray-50 p-4 text-sm text-justify">
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>Video Vending 60 Detik:</strong> Kamu berbicara langsung ke kamera, menyampaikan pesanmu secara singkat dan berdikari pada seluruh umat manusia.</li>
                  <li><strong>Teks Narasi + Visualisasi:</strong> Buat narasi padu maksimal 240 kata lalu padukan dengan visual pendukung seperti foto/grafik atau animasi sederhana.</li>
                  <li><strong>Animasi / Motion Graphic (Opsional):</strong> Jika ada kru yang mampuni dalam animasi, sampaikan pesanmu dalam bentuk grafis atau animasi yang ringan namun kuat dampaknya.</li>
                </ul>
              </div>
            </div>

            {/* Syarat & Ketentuan */}
<div>
  <label className="font-medium">Syarat & Ketentuan</label>
  <div className="mt-1 rounded border border-gray-300 bg-gray-50 p-4 text-sm">
    <ol className="list-decimal list-inside space-y-1 text-justify leading-relaxed break-words">
      <li>Konten tidak mengandung unsur kekerasan, diskriminatif, atau provokatif yang dapat memecah belah masyarakat.</li>
      <li>Dilarang menyebarkan informasi palsu (hoaks) dan konten manipulatif terkait isu politik maupun HAM.</li>
      <li>Tidak menyertakan logo, simbol, atau identitas partai politik atau lembaga tanpa izin resmi.</li>
      <li>Menggunakan bahasa yang sopan, netral, dan tidak menyerang individu, kelompok, atau institusi tertentu.</li>
      <li>Menjaga objektivitas dan menghindari narasi yang mengandung unsur SARA.</li>
      <li>Wajib mencantumkan sumber data atau referensi yang valid jika memuat kutipan, statistik, atau pernyataan.</li>
      <li>Konten tidak boleh memuat materi pornografi, kekerasan ekstrem, atau konten yang mengganggu emosional.</li>

      <li>Tidak melanggar hak cipta, hak privasi, atau hak hukum pihak lain.</li>
      <li>Konten harus orisinal, dibuat sendiri, dan bukan hasil menjiplak atau menyalin karya orang lain (menghindari plagiasi).</li>
      <li>Disajikan secara rapi, profesional, dan mudah dipahami oleh khalayak umum.</li>
    </ol>
  </div>
</div>

            {/* Target Dana */}
            <div>
              <label className="block text-sm text-gray-700 mb-1">Target Dana & Durasi (Opsional)</label>
              <div className="flex gap-4">
                <div className="w-[210px]">
                  <label className="block text-sm text-gray-600 mb-1">Target Dana</label>
                  <input
                    type="number"
                    placeholder="Isi Jumlah Crowdfunding"
                    className="w-full border rounded px-3 py-1 border-gray-300 text-sm"
                    value={targetDana}
                    onChange={e => setTargetDana(e.target.value)}
                  />
                </div>
                <div className="w-[210px]">
                  <label className="block text-sm text-gray-600 mb-1">Durasi</label>
                  <input
                    type="number"
                    placeholder="Hari"
                    className="w-full border rounded px-3 py-1 border-gray-300 text-sm"
                    value={durasi}
                    onChange={e => setDurasi(e.target.value)}
                  />
                </div>
              </div>
            </div>
            {errorMsg && (
              <div className="text-red-600 text-sm">{errorMsg}</div>
            )}
            <div className="text-right">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-semibold"
              >
                + Tambah Narasi
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* ─── Success Popup ─── */}
{showSuccessPopup && (
  <div className="fixed inset-0 z-50 flex items-center justify-center
                  bg-gray-900/50 backdrop-blur-sm">

    <div className="relative w-[450px] rounded-xl border-2 border-blue-600
                    bg-white shadow-md animate-[scaleIn_.15s_ease-out_forwards]">
      {/* Tombol X */}
      <button
        onClick={handleClosePopup}
        className="absolute -top-4 -right-4 flex h-8 w-8 items-center
                   justify-center rounded-full border-2 border-blue-600
                   bg-white text-blue-600 hover:bg-blue-50">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth={2} strokeLinecap="round"
             strokeLinejoin="round">
          <path d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Isi Popup */}
      <div className="px-10 py-8 text-center">
        {/* Gambar bukumu – taruh file di /public/images/book.png */}
        <Image
          src="/popup.png"   // <- ganti path kalau beda
          alt="Upload sukses"
          width={120}
          height={120}
          className="mx-auto mb-6"
        />

        <p className="text-lg font-semibold text-blue-700">
          Narasi berhasil di Upload!
        </p>

        <button
          onClick={handleClosePopup}
          className="mt-8 w-full rounded-md bg-blue-600 py-2
                     text-sm font-medium text-white hover:bg-blue-700">
          Tutup
        </button>
      </div>
    </div>
  </div>
      )}
    </div>
  );
};

export default AddNarasi;