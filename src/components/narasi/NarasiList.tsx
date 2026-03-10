'use client'

import { useState, useEffect } from 'react'
import { getNarasiList } from '@/lib/api/narasi'
import NarasiCard from './NarasiCard'
import type { Narasi } from '@/types/narasi.d'

export default function NarasiList() {
  const [narasi, setNarasi] = useState<Narasi[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getNarasiList({ page })
        setNarasi(data)
      } catch (error) {
        console.error('Failed to load narasi:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [page])

  return (
    <div className="space-y-4">
      {loading ? (
        <div>Loading...</div>
      ) : (
        narasi.map(item => (
          <NarasiCard key={item.id} narasi={item} />
        ))
      )}
    </div>
  )
}
