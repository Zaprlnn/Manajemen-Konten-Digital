// Fungsi:
// Endpoint utama untuk operasi koleksi narasi (GET all dan POST)
// Menangani pagination, filtering, dan sorting
// Proses upload file melalui FormData

import { NextResponse } from 'next/server'
import { createNarasi, getNarasiList } from '@/lib/services/narasi.service'
import { handleApiError } from '@/lib/utils/api-handler'
import { validateNarasiInput } from '@/lib/utils/validation'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status') as 'active' | 'non-active' | 'expired' | undefined
    const organisasiId = searchParams.get('organisasiId')

    const result = await getNarasiList({ page, limit, status, organisasiId })
    return NextResponse.json(result)
  } catch (error) {
    return handleApiError(error)
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    
    const input = {
      judul: formData.get('judul') as string,
      deskripsi: formData.get('deskripsi') as string,
      id_organisasi: formData.get('id_organisasi') as string,
      expired_at: formData.get('expired_at') as string | undefined,
      status: formData.get('status') as 'active' | 'non-active' | undefined,
      crowdfund: formData.get('crowdfund') ? Number(formData.get('crowdfund')) : undefined,
      foto: formData.get('foto') as File | null,
      kategory_konten: formData.get('kategory_konten') as 
        'infografis' | 'poster' | 'video' | 'meme' | 'gambar',
      budget_infografis: Number(formData.get('budget_infografis')) || 0,
      budget_poster: Number(formData.get('budget_poster')) || 0,
      budget_video: Number(formData.get('budget_video')) || 0,
      budget_meme: Number(formData.get('budget_meme')) || 0,
      budget_gambar: Number(formData.get('budget_gambar')) || 0
    }

    validateNarasiInput(input)
    const result = await createNarasi(input)
    
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    return handleApiError(error)
  }
}

export const dynamic = 'force-dynamic'
