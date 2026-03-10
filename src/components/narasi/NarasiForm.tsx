// Fungsi:
// Form reusable untuk create/edit narasi
// Handle form state dan validation
// Integrasi dengan API

'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { type Narasi, NarasiStatus, NarasiKategori } from '@/types/narasi.d'
import { createNarasi, updateNarasi } from '@/lib/api/narasi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/components/ui/use-toast'
import { FilePreview } from '@/components/ui/file-preview'
import { format } from 'date-fns'
import { MAX_FILE_SIZE, ACCEPTED_IMAGE_TYPES } from '@/lib/constants'

interface NarasiFormProps {
  initialData?: Narasi
  organisasiId: string
  onSuccess?: () => void
}

export function NarasiForm({ 
  initialData, 
  organisasiId,
  onSuccess 
}: NarasiFormProps) {
  const [form, setForm] = useState({
    judul: initialData?.judul || '',
    deskripsi: initialData?.deskripsi || '',
    kategory_konten: initialData?.kategory_konten || NarasiKategori.INFOGRAFIS,
    budget_infografis: initialData?.budget_infografis || 0,
    budget_poster: initialData?.budget_poster || 0,
    budget_video: initialData?.budget_video || 0,
    budget_meme: initialData?.budget_meme || 0,
    budget_gambar: initialData?.budget_gambar || 0,
    id_organisasi: initialData?.id_organisasi || organisasiId,
    status: initialData?.status || NarasiStatus.ACTIVE,
    expired_at: initialData?.expired_at 
      ? format(new Date(initialData.expired_at), "yyyy-MM-dd'T'HH:mm")
      : ''
  })

  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    
    if (!selectedFile) {
      setFile(null)
      return
    }

    // Validate file
    if (selectedFile.size > MAX_FILE_SIZE) {
      setFileError('File size should be less than 5MB')
      return
    }

    if (!ACCEPTED_IMAGE_TYPES.includes(selectedFile.type)) {
      setFileError('Only JPEG, PNG, and GIF images are allowed')
      return
    }

    setFileError('')
    setFile(selectedFile)
  }

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const formData = new FormData()
      
      // Append all form fields
      Object.entries(form).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          formData.append(key, value.toString())
        }
      })

      // Append file if exists
      if (file) {
        formData.append('foto', file)
      }

      if (initialData) {
        await updateNarasi(initialData.id, formData)
        toast({
          title: 'Berhasil',
          description: 'Narasi berhasil diperbarui',
          variant: 'success'
        })
      } else {
        await createNarasi(formData)
        toast({
          title: 'Berhasil',
          description: 'Narasi berhasil dibuat',
          variant: 'success'
        })
      }

      onSuccess?.() || router.push('/main/narasi')
    } catch (error) {
      toast({
        title: 'Gagal',
        description: error instanceof Error 
          ? error.message 
          : 'Terjadi kesalahan saat memproses narasi',
        variant: 'destructive'
      })
    } finally {
      setIsSubmitting(false)
    }
  }, [form, file, initialData, router, toast, onSuccess])

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Judul */}
        <div className="space-y-2">
          <Label htmlFor="judul">Judul *</Label>
          <Input
            id="judul"
            value={form.judul}
            onChange={(e) => setForm({...form, judul: e.target.value})}
            required
            minLength={5}
            maxLength={100}
            placeholder="Masukkan judul narasi (5-100 karakter)"
          />
        </div>

        {/* Kategori Konten */}
        <div className="space-y-2">
          <Label htmlFor="kategory_konten">Kategori Konten *</Label>
          <Select
            value={form.kategory_konten}
            onValueChange={(value) => 
              setForm({...form, kategory_konten: value as NarasiKategori})
            }
            required
          >
            <SelectTrigger>
              <SelectValue placeholder="Pilih kategori konten" />
            </SelectTrigger>
            <SelectContent>
              {Object.values(NarasiKategori).map((kategori) => (
                <SelectItem key={kategori} value={kategori}>
                  {kategori.charAt(0).toUpperCase() + kategori.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Foto */}
        <div className="space-y-2">
          <Label htmlFor="foto">Foto {!initialData?.fotoUrl && '(Opsional)'}</Label>
          <Input
            id="foto"
            type="file"
            accept={ACCEPTED_IMAGE_TYPES.join(',')}
            onChange={handleFileChange}
          />
          {fileError && (
            <p className="text-sm text-red-500">{fileError}</p>
          )}
          {file ? (
            <FilePreview file={file} />
          ) : initialData?.fotoUrl ? (
            <div className="mt-2">
              <p className="text-sm text-gray-500">Foto saat ini:</p>
              <img 
                src={initialData.fotoUrl} 
                alt={form.judul}
                className="mt-1 h-32 object-contain rounded border"
              />
            </div>
          ) : null}
        </div>

        {/* Status */}
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={form.status}
            onValueChange={(value) => 
              setForm({...form, status: value as NarasiStatus})
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Pilih status" />
            </SelectTrigger>
            <SelectContent>
              {Object.values(NarasiStatus).map((status) => (
                <SelectItem key={status} value={status}>
                  {status === NarasiStatus.ACTIVE ? 'Aktif' : 'Non-Aktif'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Tanggal Kedaluwarsa */}
        <div className="space-y-2">
          <Label htmlFor="expired_at">Tanggal Kedaluwarsa (Opsional)</Label>
          <Input
            id="expired_at"
            type="datetime-local"
            value={form.expired_at}
            onChange={(e) => setForm({...form, expired_at: e.target.value})}
            min={format(new Date(), "yyyy-MM-dd'T'HH:mm")}
          />
        </div>

        {/* Budget */}
        <div className="space-y-2">
          <Label>Alokasi Budget (Rp)</Label>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label htmlFor="budget_infografis" className="text-xs">
                Infografis
              </Label>
              <Input
                id="budget_infografis"
                type="number"
                min="0"
                value={form.budget_infografis}
                onChange={(e) => setForm({
                  ...form, 
                  budget_infografis: Number(e.target.value) || 0
                })}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="budget_poster" className="text-xs">
                Poster
              </Label>
              <Input
                id="budget_poster"
                type="number"
                min="0"
                value={form.budget_poster}
                onChange={(e) => setForm({
                  ...form, 
                  budget_poster: Number(e.target.value) || 0
                })}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="budget_video" className="text-xs">
                Video
              </Label>
              <Input
                id="budget_video"
                type="number"
                min="0"
                value={form.budget_video}
                onChange={(e) => setForm({
                  ...form, 
                  budget_video: Number(e.target.value) || 0
                })}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="budget_meme" className="text-xs">
                Meme
              </Label>
              <Input
                id="budget_meme"
                type="number"
                min="0"
                value={form.budget_meme}
                onChange={(e) => setForm({
                  ...form, 
                  budget_meme: Number(e.target.value) || 0
                })}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="budget_gambar" className="text-xs">
                Gambar
              </Label>
              <Input
                id="budget_gambar"
                type="number"
                min="0"
                value={form.budget_gambar}
                onChange={(e) => setForm({
                  ...form, 
                  budget_gambar: Number(e.target.value) || 0
                })}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Deskripsi */}
      <div className="space-y-2">
        <Label htmlFor="deskripsi">Deskripsi *</Label>
        <Textarea
          id="deskripsi"
          value={form.deskripsi}
          onChange={(e) => setForm({...form, deskripsi: e.target.value})}
          rows={5}
          required
          minLength={20}
          maxLength={5000}
          placeholder="Masukkan deskripsi lengkap (minimal 20 karakter)"
          className="min-h-[120px]"
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end gap-4 pt-4">
        <Button 
          type="button" 
          variant="outline"
          onClick={() => router.back()}
        >
          Batal
        </Button>
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="min-w-[120px]"
        >
          {isSubmitting ? (
            <>
              <Spinner className="mr-2 h-4 w-4" />
              {initialData ? 'Menyimpan...' : 'Membuat...'}
            </>
          ) : initialData ? 'Simpan Perubahan' : 'Buat Narasi'}
        </Button>
      </div>
    </form>
  )
}

// Spinner component (add to your UI components)
function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={`animate-spin ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  )
}
