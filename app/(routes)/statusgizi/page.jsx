'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import GenderSelector from '@/components/gizi/GenderSelector'

function todayIso() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export default function StatusGiziPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    nama: '',
    jenis_kelamin: 'laki-laki',
    tanggal_lahir: '',
    tanggal_pengukuran: todayIso(),
    berat_badan: '',
    tinggi_badan: '',
    posisi_ukur: 'berbaring',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!form.tanggal_lahir) {
      setError('Tanggal lahir wajib diisi.')
      return
    }
    if (!form.berat_badan || !form.tinggi_badan) {
      setError('Berat badan dan tinggi badan wajib diisi.')
      return
    }

    setLoading(true)
    try {
      const payload = {
        nama: form.nama || undefined,
        jenis_kelamin: form.jenis_kelamin,
        tanggal_lahir: form.tanggal_lahir,
        tanggal_pengukuran: form.tanggal_pengukuran,
        berat_badan: Number(form.berat_badan),
        tinggi_badan: Number(form.tinggi_badan),
        posisi_ukur: form.posisi_ukur,
      }

      const res = await fetch('/api/status-gizi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })

      const json = await res.json().catch(() => ({}))

      if (!res.ok || !json.success) {
        throw new Error(json.message || `Gagal memproses (HTTP ${res.status}).`)
      }

      // Bonus: Sekaligus panggil deteksi-stunting untuk rekomendasi
      let deteksi = null
      try {
        const resDet = await fetch('/api/deteksi-stunting', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        })
        const jsonDet = await resDet.json().catch(() => ({}))
        if (resDet.ok && jsonDet.success) deteksi = jsonDet.data
      } catch {
        /* opsional, abaikan */
      }

      sessionStorage.setItem(
        'giziHasil',
        JSON.stringify({ form: payload, hasil: json.data, deteksi })
      )
      router.push('/statusgizi/hasil')
    } catch (err) {
      console.error(err)
      setError(err.message || 'Terjadi kesalahan tak terduga.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-white to-white">
      <main className="mx-auto max-w-2xl px-4 py-10">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Kalkulator Perhitungan
          </p>
          <h1 className="mt-1 text-2xl font-bold text-foreground sm:text-3xl">
            Status Perkembangan <span className="text-primary">Gizi Anak</span>
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Isi data anak sesuai kondisi terakhir. Berlaku untuk anak usia 0-60 bulan.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm"
        >
          {/* Nama */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Nama Anak
            </label>
            <input
              type="text"
              value={form.nama}
              onChange={(e) => handleChange('nama', e.target.value)}
              placeholder="Contoh: Budi"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Jenis Kelamin - SVG selector */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Jenis Kelamin
            </label>
            <GenderSelector
              value={form.jenis_kelamin}
              onChange={(v) => handleChange('jenis_kelamin', v)}
            />
          </div>

          {/* Tanggal */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Tanggal Lahir <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={form.tanggal_lahir}
                onChange={(e) => handleChange('tanggal_lahir', e.target.value)}
                required
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Tanggal Pengukuran
              </label>
              <input
                type="date"
                value={form.tanggal_pengukuran}
                onChange={(e) => handleChange('tanggal_pengukuran', e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Berat & Tinggi */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Berat Badan (kg) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={form.berat_badan}
                onChange={(e) => handleChange('berat_badan', e.target.value)}
                placeholder="Contoh: 8.5"
                required
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Tinggi/Panjang Badan (cm) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={form.tinggi_badan}
                onChange={(e) => handleChange('tinggi_badan', e.target.value)}
                placeholder="Contoh: 74.5"
                required
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Posisi Ukur */}
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Posisi Pengukuran Tinggi
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: 'berbaring', label: 'Berbaring (Telentang)', hint: '≤ 2 tahun' },
                { key: 'berdiri', label: 'Berdiri', hint: '≥ 2 tahun' },
              ].map((opt) => {
                const active = form.posisi_ukur === opt.key
                return (
                  <button
                    type="button"
                    key={opt.key}
                    onClick={() => handleChange('posisi_ukur', opt.key)}
                    className={`rounded-xl border-2 px-3 py-3 text-left text-sm transition ${
                      active
                        ? 'border-primary bg-primary/10 text-foreground'
                        : 'border-[var(--border)] bg-white text-[var(--muted)] hover:border-primary/40'
                    }`}
                  >
                    <p className="font-semibold">{opt.label}</p>
                    <p className="text-xs text-[var(--muted)]">{opt.hint}</p>
                  </button>
                )
              })}
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Menghitung…' : 'Hitung Status Gizi'}
          </button>

          <p className="text-center text-[11px] text-[var(--muted)]">
            API endpoint: <code className="font-mono">/api/status-gizi</code>
          </p>
        </form>
      </main>
    </div>
  )
}