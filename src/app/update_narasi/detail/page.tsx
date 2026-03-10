"use client";

import { useSearchParams } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import Image from "next/image";
import {
  FiSearch,
  FiHeart,
  FiBell,
  FiUser,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiUpload,
} from "react-icons/fi";

const dummyData = [
  {
    id: 1,
    title: "Cerita Perempuan Pejuang",
    description: "Kisah inspiratif dari ibu-ibu UMKM di pedesaan.",
    status: "Revision",
    category: "Kampanye",
    amount: "Rp 2.000.000",
    comments: [
      {
        text: "Tolong perjelas bagian motivasi personal.",
        time: "2025-07-01 09:45",
      },
      {
        text: "Perjelas tujuan dari kampanye ini.",
        time: "2025-07-01 10:00",
      },
    ],
  },
  {
    id: 2,
    title: "UMKM Tangguh Digital",
    description: "Transformasi UMKM lewat pelatihan online.",
    status: "in_progress",
    category: "Kampanye",
    amount: "Rp 2.000.000",
    comments: [
      {
        text: "Tolong perjelas bagian motivasi personal.",
        time: "2025-07-01 09:45",
      },
      {
        text: "Perjelas tujuan dari kampanye ini.",
        time: "2025-07-01 10:00",
      },
    ],
  },
  {
    id: 3,
    title: "Rakyat Kecil, Cita Besar",
    description: "Transformasi UMKM lewat pelatihan online.",
    status: "done",
    category: "Kampanye",
    amount: "Rp 2.000.000",
    comments: [
      {
        text: "Tolong perjelas bagian motivasi personal.",
        time: "2025-07-01 09:45",
      },
      {
        text: "Perjelas tujuan dari kampanye ini.",
        time: "2025-07-01 10:00",
      },
    ],
  },
  {
    id: 4,
    title: "Narasi Ditolak",
    description: "Transformasi UMKM lewat pelatihan online.",
    status: "revision",
    category: "Kampanye",
    amount: "Rp 2.000.000",
    comments: [
      {
        text: "Tolong perjelas bagian motivasi personal.",
        time: "2025-07-01 09:45",
      },
      {
        text: "Perjelas tujuan dari kampanye ini.",
        time: "2025-07-01 10:00",
      },
    ],
  },
];

export default function DetailRevisiPage() {
  const searchParams = useSearchParams();
  const id = Number(searchParams.get("id")) || 1;
  const data = dummyData.find((d) => d.id === id);

  const [title, setTitle] = useState(data?.title || "");
  const [description, setDescription] = useState(data?.description || "");
  const [images, setImages] = useState<File[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showSubmissionSuccess, setShowSubmissionSuccess] = useState(false);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setImages((prev) => [...prev, ...filesArray]);
      setCurrentIndex(images.length);
    }
  };

  const goToPrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + images.length + 1) % (images.length + 1)
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % (images.length + 1));
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    setCurrentIndex(0);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  const closeModal = () => {
    window.history.back();
  };

  const handleCancel = () => {
    window.history.back();
  };

  if (!data) return <p className="p-6">Data tidak ditemukan.</p>;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 relative">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                className="object-contain"
              />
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
                <button className="text-gray-500 hover:text-gray-700 text-sm font-medium">
                  Filter
                </button>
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

      <div className="relative overflow-hidden">
        {/* Zigzag Decorative Icons */}
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={`bg-zigzag-${i}`}
            className={`absolute ${
              i % 2 === 0 ? "right-0" : "left-0"
            } z-0 opacity-50`}
            style={{ top: `${i * 300}px` }}
          >
            <img
              src={i % 2 === 0 ? "/bc2.png" : "/bc1.png"}
              alt="Decorative Icon"
              className="w-30 h-60"
            />
          </div>
        ))}

        <div className="min-h-screen bg-gray-100 py-6 px-4 max-w-4xl mx-auto">
          {/* Header user + status */}
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-gray-200 rounded-full p-3">
              <FiUser className="text-gray-600 text-2xl" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-blue-800">irahrdnaa</h2>
              <span className="text-sm bg-yellow-200 text-yellow-800 px-2 py-1 rounded">
                {data.status}
              </span>
            </div>
          </div>

          {/* Judul Narasi */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Judul Narasi
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Kategori dan Nominal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Kategori Konten
            </label>
            <div className="w-[40%] flex border border-gray-300 rounded-md bg-gray-100 overflow-hidden">
              <div className="w-1/2 px-4 py-2 border-r border-gray-300 text-gray-800 text-sm">
                {data.category}
              </div>
              <div className="w-1/2 px-4 py-2 text-gray-800 text-sm bg-gray-300">
                {data.amount}
              </div>
            </div>
          </div>

          {/* Deskripsi */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Deskripsi
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>

          {/* Komentar Revisi */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Revision
            </label>
            <div className="space-y-2">
              {data.comments.map((comment, index) => (
                <div key={index} className="bg-gray-200 p-3 rounded-md text-sm">
                  <p className="text-gray-700 mb-1">{comment.text}</p>
                  <span className="text-xs text-gray-500">{comment.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Upload File */}
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Upload File
          </label>
          <div className="border border-gray-300 rounded-md flex overflow-hidden min-h-[300px]">
            <div className="w-1/4 border-r p-4 flex items-center justify-center text-sm text-gray-500">
              preview
            </div>

            <div className="w-3/4 flex items-center justify-between relative p-4">
              {images.length > 0 && (
                <button onClick={goToPrev} className="absolute left-4 z-10">
                  <FiChevronLeft size={24} className="text-blue-900" />
                </button>
              )}

              <div className="mx-auto">
                {currentIndex < images.length ? (
                  <div className="relative">
                    <Image
                      src={URL.createObjectURL(images[currentIndex])}
                      alt={`Uploaded ${currentIndex}`}
                      width={250}
                      height={250}
                      className="rounded-md object-contain"
                    />
                    <button
                      onClick={() => removeImage(currentIndex)}
                      className="absolute -top-2 -right-2 bg-white border border-gray-300 rounded-full p-1"
                    >
                      <FiX size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="border border-dashed border-gray-400 rounded-md p-6 text-center">
                    <div className="flex justify-center mb-2">
                      <FiUpload className="text-gray-400 text-2xl" />
                    </div>
                    <p className="text-sm text-gray-500 mb-2">
                      Upload another image
                    </p>
                    <input
                      type="file"
                      id="upload-more"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                    <label
                      htmlFor="upload-more"
                      className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium cursor-pointer transition"
                    >
                      Select Image
                    </label>
                  </div>
                )}
              </div>

              {images.length > 0 && (
                <button onClick={goToNext} className="absolute right-4 z-10">
                  <FiChevronRight size={24} className="text-blue-900" />
                </button>
              )}
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              onClick={handleCancel}
              className="px-6 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
            >
              Submit Revisi
            </button>
          </div>
          {showModal && (
            <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 pointer-events-none">
              <div className="bg-white border shadow-lg rounded-lg p-25 text-center relative w-[90%] max-w-md pointer-events-auto">
                <button
                  onClick={closeModal}
                  className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
                >
                  <FiX size={18} />
                </button>
                <Image
                  src="/succes.jpg"
                  alt="Submit Success"
                  width={150}
                  height={150}
                  className="mx-auto mb-4"
                />
                <p className="text-lg font-semibold text-blue-500">
                  Ide berhasil disubmit
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
