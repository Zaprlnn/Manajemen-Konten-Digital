'use client';

import { useState, ChangeEvent, FormEvent } from 'react';
import Image from 'next/image';
import { FiSearch, FiHeart, FiCheckCircle, FiBell, FiUser, FiBattery, FiArrowRight, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ImageUploadCarousel from './ImageUploadCarausel';

interface FormData {
  title: string;
  description: string;
  files: File[];
}

const IdeSubmission = () => {
  const [activeTab, setActiveTab] = useState<'brief' | 'idea'>('brief');
  const [activeSubTab, setActiveSubTab] = useState<string>('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showSubmissionSuccess, setShowSubmissionSuccess] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    files: []
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).filter(file =>
        file.type.startsWith("image/")
      );
      setFormData(prev => ({ ...prev, files: [...prev.files, ...newFiles] }));
      setCurrentSlide(formData.files.length); // langsung geser ke gambar baru
    }
  };


  const removeFile = (index: number) => {
    const newFiles = [...formData.files];
    newFiles.splice(index, 1);
    setFormData(prev => ({ ...prev, files: newFiles }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setShowModal(true); // tampilkan popup langsung saat submit
  };

  const closeModal = () => {
    setShowModal(false);         // tutup popup
    setShowSubmissionSuccess(true); // tampilkan halaman sukses
    resetForm();                 // bersihkan data
  };


  const resetForm = () => {
    // Revoke object URLs agar gambar tidak tertinggal
    formData.files.forEach(file => {
      URL.revokeObjectURL(URL.createObjectURL(file));
    });

    setFormData({ title: '', description: '', files: [] });
    setCurrentSlide(0);
  };

  const accordionItems = [
    {
      key: 'deskripsi',
      title: 'Deskripsi',
      content: (
        <p className="text-gray-700">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum fermentum pretium dictum.
          Quisque commodo, augue facilisis cursus imperdiet, enim ex finibus justo, eu vestibulum mauris tellus ac ipsum.
          Mauris maximus quam non neque euismod venenatis. Pellentesque vestibulum hendrerit risus quis lacinia.
          Maecenas at tortor volutpat, pharetra mi ac, posuere magna. Mauris a pharetra dolor. Ut fermentum sapien vel ipsum maximus,
          quis semper nibh convallis. Maecenas sapien ligula, convallis sit amet erat a, condimentum posuere metus. Proin in dui vel
          ligula tincidunt molestie. Etiam scelerisque, eros quis auctor laoreet, enim lacus feugiat libero, at fringilla odio dolor non enim.
          Phasellus et purus non sem finibus consectetur eget in nisi. Suspendisse potenti. Proin commodo mattis tellus, et dignissim purus posuere ut.</p>
      )
    },
    {
      key: 'product',
      title: 'Product Requirement Design',
      content: (
        <p className="list-disc list-inside text-gray-700">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum fermentum pretium dictum.
          Quisque commodo, augue facilisis cursus imperdiet, enim ex finibus justo, eu vestibulum mauris tellus ac ipsum.
          Mauris maximus quam non neque euismod venenatis. Pellentesque vestibulum hendrerit risus quis lacinia.
          Maecenas at tortor volutpat, pharetra mi ac, posuere magna. Mauris a pharetra dolor. Ut fermentum sapien vel ipsum maximus,
          quis semper nibh convallis. Maecenas sapien ligula, convallis sit amet erat a, condimentum posuere metus. Proin in dui vel
          ligula tincidunt molestie. Etiam scelerisque, eros quis auctor laoreet, enim lacus feugiat libero, at fringilla odio dolor non enim.
          Phasellus et purus non sem finibus consectetur eget in nisi. Suspendisse potenti. Proin commodo mattis tellus, et dignissim purus posuere ut.</p>
      )
    },
    {
      key: 'syarat',
      title: 'Syarat & Ketentuan',
      content: (
        <ol className="list-disc list-inside text-gray-700">
          <p>🎥 Video Monolog 60 Detik:</p>
          <li>Kamu berbicara langsung ke kamera, menyampaikan pesanmu seolah-olah berbicara pada seluruh umat manusia.</li>
          <li>Bisa dilakukan di tempat yang sunyi, penuh suasana, atau di lokasi yang mendukung pesanmu.</li>
          <p></p>
          <p>✍️ Teks Naskah + Visualisasi:</p>
          <li>Buat naskah pidato pendek maksimal 200 kata lalu padukan dengan visual pendukung seperti footage alam, urban, atau animasi.</li>
          <p>🔄 Animasi / Motion Graphic (Opsional):</p>
          <li>Jika kamu punya kemampuan desain animasi, sampaikan pesanmu dalam bentuk grafis atau animasi yang ringkas namun kuat dampaknya.</li>
        </ol>
      )
    },
    {
      key: 'assets',
      title: 'Assets',
      content: (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-4">
            <Image src="/logo.png" alt="Logo UMKM" width={100} height={100} />
            <Image src="/logo.png" alt="Color Palette" width={100} height={100} />
            <Image src="/logo.png" alt="Template" width={100} height={100} />
          </div>
        </div>
      )
    }
  ];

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
              onClick={() => {
                setActiveTab('idea'); // Pindahkan ke tab idea
                const formElement = document.getElementById('idea-submission-form');
                if (formElement) {
                  formElement.scrollIntoView({ behavior: 'smooth' });
                }
              }}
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
              className={`absolute ${i % 2 === 0 ? 'right-0' : 'left-0'} z-0 opacity-80`}
              style={{ top: `${i * 300}px` }} // agak dekat tiap 160px
            >
              <img
                src={i % 2 === 0 ? '/bc2.png' : '/bc1.png'}
                alt="Decorative Icon"
                className="w-30 h-40"
              />
            </div>
          ))}

          {/* Konten utama tetap */}
          <main className="relative z-10 mx-auto px-6 max-w-[90rem] py-12 w-full">
            <section className="bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-md overflow-hidden">
              <div className="flex border-b border-gray-200">
                <button
                  className={`flex-1 py-4 text-center font-medium ${activeTab === 'brief' ? 'border-b-2 border-gray-800 text-gray-800' : 'text-gray-500'}`}
                  onClick={() => setActiveTab('brief')}
                >
                  Brief & Assets
                </button>
                <button
                  className={`flex-1 py-4 text-center font-medium ${activeTab === 'idea' ? 'border-b-2 border-gray-800 text-gray-800' : 'text-gray-500'}`}
                  onClick={() => setActiveTab('idea')}
                >
                  Idea Submission
                </button>
              </div>

              {activeTab === 'brief' && (
                <div className="p-6 divide-y divide-gray-200">
                  {accordionItems.map(item => (
                    <div key={item.key}>
                      <button
                        className="w-full flex justify-between items-center py-4 font-semibold text-left text-gray-800"
                        onClick={() => setActiveSubTab(activeSubTab === item.key ? '' : item.key)}
                      >
                        <span>{item.title}</span>
                        <span>{activeSubTab === item.key ? '▾' : '▸'}</span>
                      </button>
                      {activeSubTab === item.key && (
                        <div className="pb-4 text-sm">{item.content}</div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Idea Submission Tab Tetap */}
              <div className="p-6" id="idea-submission-form">
                {activeTab === 'idea' && (
                  <div className="p-6">
                    {!showSubmissionSuccess ? (
                      <>
                        <form onSubmit={handleSubmit}>
                          <div className="mb-6">
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Judul Idea</label>
                            <input
                              type="text"
                              id="title"
                              name="title"
                              value={formData.title}
                              onChange={handleChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                              placeholder="Novas Rita untuk Duni"
                              required
                            />
                          </div>

                          <div className="mb-6">
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                            <textarea
                              id="description"
                              name="description"
                              value={formData.description}
                              onChange={handleChange}
                              rows={8}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                              placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum fermentum pretium dictum."
                              required
                            />
                          </div>

                          <div className="mb-8">
                            <ImageUploadCarousel />
                          </div>

                          <div className="flex justify-end space-x-4">
                            <button
                              type="button"
                              onClick={resetForm}
                              className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                            >
                              Batal
                            </button>
                            <button
                              type="submit"
                              className="px-6 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-500 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                            >
                              Kirim
                            </button>
                          </div>
                        </form>

                        {showModal && (
                          <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 pointer-events-none">
                            <div className="bg-white border shadow-lg rounded-lg p-25 text-center relative w-[90%] max-w-md pointer-events-auto">
                              <button
                                onClick={closeModal}
                                className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
                              >
                                <FiX size={18} />
                              </button>
                              <Image src="/icons_succes.jpg" alt="Submit Success" width={150} height={150} className="mx-auto mb-4" />
                              <p className="text-lg font-semibold text-blue-500">Ide berhasil disubmit</p>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="min-h-[60vh] flex items-center justify-center">
                        <div className="text-center bg-white rounded-lg shadow-md p-8 max-w-md mx-auto border border-gray-200">
                          <div className="flex flex-col items-center space-y-4">
                            <h3 className="text-2xl font-semibold text-green-600">Ide berhasil dikirim!</h3>
                            <FiCheckCircle className="text-green-500 w-16 h-16" />
                            <p className="text-gray-600">Kami telah menerima ide kamu. Terima kasih telah berkontribusi.</p>
                            <button
                              onClick={() => {
                                window.location.href = '/history_submit';
                              }}
                              className="mt-4 px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
                            >
                              Cek Status Ide Kamu
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          </main>
        </div>
      )}
    </div>
  );
};

export default IdeSubmission;