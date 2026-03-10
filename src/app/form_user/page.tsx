'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '../../../services/auth/auth';
import { onAuthStateChanged } from 'firebase/auth';
import { getFirestore, setDoc, doc } from 'firebase/firestore';
import { FaInstagram, FaLinkedin, FaFacebook } from 'react-icons/fa';
import { app } from '../../../services/auth/auth';

export default function FormUserPage() {
  const router = useRouter();
  const [foto, setFoto] = useState<File | null>(null);
  const [nama, setNama] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [website, setWebsite] = useState("");
  const [instagram, setInstagram] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [facebook, setFacebook] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("register_email") || "";
    const storedPassword = localStorage.getItem("register_password") || "";
    const storedRole = localStorage.getItem("register_role") || "creator";

    setEmail(storedEmail);
    setPassword(storedPassword);
    setRole(storedRole);
  }, []);


  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!email || !password) {
      setErrorMessage("Email dan password tidak ditemukan. Silakan ulangi proses registrasi.");
      setTimeout(() => setErrorMessage(null), 3000);
      return;
    }

    try {
      const payload = {
        email,
        password,
        role,
        nama,
        deskripsi,
        website,
        facebook,
        instagram,
        linkedin,
        domisili: website, // contoh, jika memang field domisili diambil dari website
        foto: null, // Kalau ingin kirim URL foto, kirim string. Kalau file upload, pakai endpoint terpisah.
      };

      const res = await fetch("http://localhost:8010/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      console.log("Status:", res.status);
      console.log("Data dari server:", data);

      if (!res.ok) {
        setErrorMessage(data.error || "Gagal mendaftar.");
        return;
      }

      const db = getFirestore(app);
      const user = auth.currentUser;
      if (user) {
        await setDoc(doc(db, 'user', user.uid), {
          nama,
          deskripsi,
          website,
          facebook,
          instagram,
          linkedin,
          domisili: website,
          role,
        });
      }

      setSuccessMessage("Data berhasil disimpan!");
      setTimeout(() => {
        localStorage.removeItem("register_email");
        localStorage.removeItem("register_password");
        localStorage.removeItem("register_role");
        router.push("/first_time");
      }, 1500);
    } catch {
      setErrorMessage("Gagal menyimpan data. Silakan coba lagi.");
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white relative overflow-hidden px-6">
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

      <div className="max-w-md w-full bg-white z-10 mt-20 ">
        <div className="flex items-center  gap-2 mb-6">
          <img src="/logo-organisasi.png" alt='logo-organisasi' className="w-20 md:w-14" />
          <h1 className="text-2xl font-medium">Buat <span className="text-blue-600 font-semibold">User</span></h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="font-medium">Nama User</label>
          <input
            type="text"
            placeholder="Isi nama..."
            className="border rounded p-2"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
          <label className="font-medium">About Me</label>
          <textarea
            placeholder="Isi deskripsi..."
            className="border rounded p-2"
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
          />
          <label className="font-medium">Domisili</label>
          <input
            type="text"
            placeholder="Masukkan Kota Asal..."
            className="border rounded p-2"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />

          {/* Upload Foto */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">Foto Profile</label>

            {foto && (
              <img
                src={URL.createObjectURL(foto)}
                alt="Preview Foto"
                className="w-32 h-32 object-cover rounded-full mb-2"
              />
            )}

            <label className="border rounded p-4 flex flex-col items-center justify-center cursor-pointer">
              <span className="text-sm">{foto ? "Ganti Foto" : "Upload Foto"}</span>
              <span className="text-xs text-gray-500">(Max 4MB, PNG/JPG)</span>
              <input
                type="file"
                accept="image/png, image/jpeg"
                className="hidden"
                onChange={(e) => setFoto(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          {/* Social Media */}
          <div className="flex flex-col gap-2 mt-4">
            <label className="font-medium">Social Media (opsional)</label>
            <div className="flex items-center gap-2">
              <FaInstagram className="text-xl" />
              <input
                type="text"
                placeholder="Masukkan link Instagram..."
                className="border rounded p-2 w-full"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <FaLinkedin className="text-xl" />
              <input
                type="text"
                placeholder="Masukkan link LinkedIn..."
                className="border rounded p-2 w-full"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <FaFacebook className="text-xl" />
              <input
                type="text"
                placeholder="Masukkan link Facebook..."
                className="border rounded p-2 w-full"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end mt-6">
            <button type="submit" className="mt-6 bg-blue-600 text-white rounded p-2 hover:bg-blue-700 transition-all">
              + Buat User
            </button>
          </div>
          {errorMessage && <p className="text-red-600 text-sm">{errorMessage}</p>}
          {successMessage && <p className="text-green-600 text-sm">{successMessage}</p>}
        </form>
      </div>
    </div>
  );
}