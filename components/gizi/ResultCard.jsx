'use client'

import React from 'react'

export function statusTone(status) {
  if (!status) return 'neutral'
  const berat = ['Sangat Pendek', 'Berat Badan Sangat Kurang', 'Gizi Buruk']
  const perhatian = [
    'Pendek',
    'Berat Badan Kurang',
    'Gizi Kurang',
    'Risiko Berat Badan Lebih',
    'Berisiko Gizi Lebih',
    'Gizi Lebih',
    'Obesitas',
    'Tinggi',
  ]
  if (berat.includes(status)) return 'danger'
  if (perhatian.includes(status)) return 'caution'
  return 'good'
}

const toneStyles = {
  good: {
    card: 'bg-emerald-600 text-white border-emerald-700',
    badge: 'bg-white/20 text-white border border-white/30',
    dot: 'bg-white',
    subtle: 'text-emerald-50',
  },
  caution: {
    card: 'bg-amber-500 text-white border-amber-600',
    badge: 'bg-white/20 text-white border border-white/30',
    dot: 'bg-white',
    subtle: 'text-amber-50',
  },
  danger: {
    card: 'bg-red-600 text-white border-red-700',
    badge: 'bg-white/20 text-white border border-white/30',
    dot: 'bg-white',
    subtle: 'text-red-50',
  },
  neutral: {
    card: 'bg-gray-500 text-white border-gray-600',
    badge: 'bg-white/20 text-white border border-white/30',
    dot: 'bg-white',
    subtle: 'text-gray-100',
  },
}

// Deskripsi yang muncul di dalam kartu hasil hijau tiap chart
function descriptionFor(indicator, status) {
  const map = {
    'BB/U': {
      'Berat Badan Sangat Kurang':
        'Berat badan menurut umur berada jauh di bawah standar. Sangat disarankan untuk segera berkonsultasi ke tenaga kesehatan.',
      'Berat Badan Kurang':
        'Berat badan menurut umur di bawah normal. Perlu perhatian pada pola makan dan pemantauan rutin.',
      'Berat Badan Normal':
        'Berat badan menurut umur berada dalam rentang normal. Lanjutkan pola asuh gizi yang baik.',
      'Risiko Berat Badan Lebih':
        'Berat badan menurut umur berada di atas normal. Perhatikan pola makan dan aktivitas anak.',
    },
    'PB-TB/U': {
      'Sangat Pendek':
        'Tinggi badan menurut umur jauh di bawah standar (indikasi stunting berat). Segera rujuk ke Puskesmas.',
      Pendek:
        'Tinggi badan menurut umur di bawah normal (indikasi stunting). Perlu pemantauan intensif dan konsultasi gizi.',
      Normal: 'Tinggi badan menurut umur dalam rentang normal. Anak tumbuh sesuai standar WHO.',
      Tinggi:
        'Tinggi badan menurut umur di atas rata-rata. Umumnya tidak memerlukan intervensi khusus.',
    },
    'BB/PB-TB': {
      'Gizi Buruk':
        'Berat badan terhadap tinggi jauh di bawah standar (wasting berat). Butuh penanganan medis segera.',
      'Gizi Kurang':
        'Berat badan terhadap tinggi di bawah normal. Perlu perbaikan asupan gizi dan pemantauan rutin.',
      'Gizi Baik':
        'Berat badan sesuai dengan tinggi badan. Status gizi anak baik.',
      'Berisiko Gizi Lebih':
        'Berat badan cenderung berlebih untuk tinggi badan. Perhatikan pola makan.',
      'Gizi Lebih':
        'Berat badan lebih untuk tinggi badan. Perlu perhatian pada pola makan dan aktivitas.',
      Obesitas:
        'Berat badan sangat berlebih untuk tinggi badan. Konsultasikan ke tenaga kesehatan.',
    },
  }
  return map[indicator]?.[status] || 'Data tidak tersedia untuk klasifikasi.'
}

export default function ResultCard({ label, sublabel, result, extra }) {
  const status = result?.status
  const tone = statusTone(status)
  const styles = toneStyles[tone]

  if (status === 'Data referensi tidak ditemukan' || !status) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        <p className="text-xs text-[var(--muted)]">{sublabel}</p>
        <p className="mt-3 text-sm text-[var(--muted)]">Data referensi tidak tersedia untuk input ini.</p>
      </div>
    )
  }

  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${styles.card}`}>
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide">Hasil {label}</p>
          <p className={`text-xs ${styles.subtle}`}>{sublabel}</p>
        </div>
        <div
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${styles.badge}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
          {status}
        </div>
      </div>

      {/* Detail grid mirip screenshot */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-4">
        {extra?.nama && (
          <div>
            <p className={styles.subtle}>Nama</p>
            <p className="font-semibold">{extra.nama}</p>
          </div>
        )}
        {extra?.jenis_kelamin && (
          <div>
            <p className={styles.subtle}>Jenis Kelamin</p>
            <p className="font-semibold">{extra.jenis_kelamin}</p>
          </div>
        )}
        {typeof extra?.umur_bulan === 'number' && (
          <div>
            <p className={styles.subtle}>Umur</p>
            <p className="font-semibold">{extra.umur_bulan} bulan</p>
          </div>
        )}
        {extra?.berat_badan && (
          <div>
            <p className={styles.subtle}>Berat Badan</p>
            <p className="font-semibold">{extra.berat_badan} kg</p>
          </div>
        )}
        {extra?.tinggi_badan && (
          <div>
            <p className={styles.subtle}>Tinggi Badan</p>
            <p className="font-semibold">{extra.tinggi_badan} cm</p>
          </div>
        )}
        <div>
          <p className={styles.subtle}>Z-Score</p>
          <p className="font-semibold tabular-nums">{result?.z_score ?? '-'}</p>
        </div>
      </div>

      <div className="mt-4 border-t border-white/20 pt-3">
        <p className="text-xs font-semibold uppercase tracking-wide">Interpretasi</p>
        <p className="mt-1 text-sm leading-relaxed">{descriptionFor(label, status)}</p>
      </div>
    </div>
  )
}
