// Fungsi:
// Endpoint untuk operasi spesifik narasi (GET by ID, PUT, DELETE)
// Dynamic route dengan parameter id

import { NextResponse } from 'next/server'
import { 
  getNarasiById,
  updateNarasi,
  deleteNarasi 
} from '@/lib/services/narasi.service'
import { handleApiError } from '@/lib/utils/api-handler'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const narasi = await getNarasiById(params.id)
    return NextResponse.json(narasi)
  } catch (error) {
    return handleApiError(error)
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const formData = await request.formData()
    const input = {
      judul: formData.get('judul') as string | undefined,
      deskripsi: formData.get('deskripsi') as string | undefined,
      status: formData.get('status') as 'active' | 'non-active' | undefined,
      foto: formData.get('foto') as File | null,
      expired_at: formData.get('expired_at') as string | undefined
    }

    const updated = await updateNarasi(params.id, input)
    return NextResponse.json(updated)
  } catch (error) {
    return handleApiError(error)
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await deleteNarasi(params.id)
    return NextResponse.json({ message: 'Narasi deleted successfully' })
  } catch (error) {
    return handleApiError(error)
  }
}
