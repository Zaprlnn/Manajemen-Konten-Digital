'use client'

import Link from 'next/link'
import type { Narasi } from '@/types/narasi.d'

interface Props {
  narasi: Narasi
}

export default function NarasiCard({ narasi }: Props) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <Link href={`/narasi/${narasi.id}`}>
        <h3 className="font-bold text-lg">{narasi.judul}</h3>
        <p className="text-gray-600 line-clamp-2">{narasi.deskripsi}</p>
        {narasi.fotoUrl && (
          <img 
            src={narasi.fotoUrl} 
            alt={narasi.judul}
            className="mt-2 rounded-md w-full h-48 object-cover"
          />
        )}
      </Link>
    </div>
  )
}
