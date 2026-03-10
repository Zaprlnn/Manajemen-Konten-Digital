// Fungsi:
// Type definitions untuk modul narasi
// Digunakan baik di frontend maupun backend

interface Narasi {
  id: string
  judul: string
  deskripsi: string
  id_organisasi: string
  fotoUrl?: string
  expired_at?: string
  status: 'active' | 'non-active' | 'expired'
  crowdfund?: number
  kategory_konten: 'infografis' | 'poster' | 'video' | 'meme' | 'gambar'
  budget_infografis: number
  budget_poster: number
  budget_video: number
  budget_meme: number
  budget_gambar: number
  createdAt: string
  updatedAt: string
  namaOrganisasi?: string
  fotoProfile?: string
}

type NarasiInput = Omit<Narasi, 'id' | 'createdAt' | 'updatedAt'> & {
  foto?: File | null
}

export enum NarasiStatus {
  ACTIVE = 'active',
  NON_ACTIVE = 'non-active',
  EXPIRED = 'expired'
}

export enum NarasiKategori {
  INFOGRAFIS = 'infografis',
  POSTER = 'poster',
  VIDEO = 'video',
  MEME = 'meme',
  GAMBAR = 'gambar'
}
