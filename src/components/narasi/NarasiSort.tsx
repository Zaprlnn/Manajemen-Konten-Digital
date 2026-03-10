'use client'

import { useRouter } from 'next/navigation'

const sortOptions = [
  { value: 'judul-asc', label: 'Judul (A-Z)' },
  { value: 'judul-desc', label: 'Judul (Z-A)' },
  { value: 'createdAt-desc', label: 'Terbaru' },
  { value: 'createdAt-asc', label: 'Terlama' },
  { value: 'crowdfund-desc', label: 'Crowdfund Tertinggi' }
]

export default function NarasiSort() {
  const router = useRouter()

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, order] = e.target.value.split('-')
    router.push(`/narasi?sortBy=${sortBy}&order=${order}`)
  }

  return (
    <select 
      onChange={handleSort}
      className="p-2 border rounded"
    >
      {sortOptions.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
