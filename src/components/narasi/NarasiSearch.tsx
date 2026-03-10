'use client'

import { useState } from 'react'
import type { Narasi } from '@/types/narasi.d'

const API_BASE = "http://localhost:8010";

export default function NarasiSearch() {
  const [results, setResults] = useState<Narasi[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async () => {
    if (query.length < 2) return
    setLoading(true)
    setError(null)
    try {
      // Search by judul/deskripsi (filter client-side, API does not support search param)
      const res = await fetch(`${API_BASE}/narasi`)
      if (!res.ok) throw new Error("Gagal fetch narasi")
      const data: Narasi[] = await res.json()
      const filtered = data.filter(
        n =>
          n.judul?.toLowerCase().includes(query.toLowerCase()) ||
          n.deskripsi?.toLowerCase().includes(query.toLowerCase())
      )
      setResults(filtered)
    } catch (e: any) {
      setError(e.message || "Gagal fetch narasi")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari judul/deskripsi..."
          className="flex-1 p-2 border rounded"
        />
        <button 
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Search
        </button>
      </div>
      {loading && <div className="mt-2 text-sm text-gray-500">Loading...</div>}
      {error && <div className="mt-2 text-sm text-red-500">{error}</div>}
      {results.length > 0 && (
        <div className="mt-4 space-y-3">
          {results.map(narasi => (
            <div key={narasi.id} className="p-3 border-b">
              <h4 className="font-medium">{narasi.judul}</h4>
              <p className="text-sm text-gray-600">{narasi.deskripsi?.substring(0, 100)}...</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
