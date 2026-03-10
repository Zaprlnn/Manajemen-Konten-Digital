'use client';

import { useState, ChangeEvent } from 'react';
import Image from 'next/image';
import { FiChevronLeft, FiChevronRight, FiUpload, FiX } from 'react-icons/fi';

export default function ImageUploadCarousel() {
  const [images, setImages] = useState<File[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setImages((prev) => [...prev, ...filesArray]);
      setCurrentIndex(images.length); // pindah ke gambar baru
    }
  };

  const goToPrev = () => {
    if (images.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + images.length + 1) % (images.length + 1));
    }
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % (images.length + 1));
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    setCurrentIndex(0);
  };

  return (
    <div className="border border-gray-300 rounded-md flex overflow-hidden min-h-[300px]">
      {/* Sidebar Preview Placeholder */}
      <div className="w-1/4 border-r p-4 flex items-center justify-center text-sm text-gray-500">
        preview
      </div>

      {/* Main Image Upload Preview */}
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
  );
}