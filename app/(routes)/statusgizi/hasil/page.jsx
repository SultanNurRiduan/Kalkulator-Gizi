'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import GrowthChart from '@/components/gizi/GrowthChart'
import ResultCard from '@/components/gizi/ResultCard'

async function fetchReference(indicator, genderKey) {
  const gender = genderKey === 'laki-laki' ? 'male' : 'female'
  const res = await fetch(`/api/who-reference/${indicator}/${gender}`)
  if (!res.ok) throw new Error(`Gagal memuat data referensi ${indicator}`)
  const json = await res.json()
  if (!json.success) throw new Error(json.message || `Gagal memuat data referensi ${indicator}`)
  return json.data
}

// ------------- PDF HELPERS (native jsPDF, NO html2canvas) -------------

// Serialize an <svg> DOM node -> PNG data URL (no html2canvas -> no color parsing issues)
function svgElementToPngDataUrl(svgEl, scale = 2) {
  return new Promise((resolve, reject) => {
    try {
      // Clone so we can safely mutate
      const cloned = svgEl.cloneNode(true)
      // Ensure XML namespaces are present
      if (!cloned.getAttribute('xmlns')) cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
      if (!cloned.getAttribute('xmlns:xlink'))
        cloned.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink')

      // Prefer intrinsic size from viewBox to avoid 0x0 issues
      const vb = svgEl.viewBox && svgEl.viewBox.baseVal
      const width = (vb && vb.width) || svgEl.clientWidth || 640
      const height = (vb && vb.height) || svgEl.clientHeight || 320
      cloned.setAttribute('width', String(width))
      cloned.setAttribute('height', String(height))

      const xml = new XMLSerializer().serializeToString(cloned)
      const svg64 = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml)

      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = width * scale
        canvas.height = height * scale
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve({ dataUrl: canvas.toDataURL('image/png'), width, height })
      }
      img.onerror = (e) => reject(e)
      img.src = svg64
    } catch (err) {
      reject(err)
    }
  })
}

function formatDateID(dateStr) {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })
}

// -------------------- MAIN PAGE --------------------

export default function HasilGiziPage() {
  const router = useRouter()
  const [data, setData] = useState(null)
  const [curves, setCurves] = useState(null)
  const [curvesError, setCurvesError] = useState(null)
  const [downloading, setDownloading] = useState(false)
  const [downloadStep, setDownloadStep] = useState('')

  useEffect(() => {
    const raw = sessionStorage.getItem('giziHasil')
    if (!raw) {
      router.replace('/statusgizi')
      return
    }
    try {
      setData(JSON.parse(raw))
    } catch {
      router.replace('/statusgizi')
    }
  }, [router])

  useEffect(() => {
    if (!data) return
    const gender = data.form.jenis_kelamin
    let cancelled = false
    async function loadCurves() {
      try {
        const [wfa, hfa, wfh] = await Promise.all([
          fetchReference('wfa', gender),
          fetchReference('hfa', gender),
          fetchReference('wfh', gender),
        ])
        if (!cancelled) setCurves({ wfa, hfa, wfh })
      } catch (err) {
        console.error(err)
        if (!cancelled) setCurvesError(err.message)
      }
    }
    loadCurves()
    return () => {
      cancelled = true
    }
  }, [data])

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-[var(--muted)]">
        Memuat hasil…
      </div>
    )
  }

  const { form, hasil, deteksi } = data
  const gender = form.jenis_kelamin
  const genderLabel = gender === 'laki-laki' ? 'Laki-laki' : 'Perempuan'

  const extraCommon = {
    nama: form.nama,
    jenis_kelamin: genderLabel,
    umur_bulan: hasil.umur_bulan,
    berat_badan: form.berat_badan,
    tinggi_badan: hasil.tinggi_terkoreksi_cm,
  }

  const stunting = hasil.indikasi_stunting

  // -------------------- PDF GENERATION (native jsPDF) --------------------
  const handleDownloadPdf = async () => {
    setDownloading(true)
    setDownloadStep('Menyiapkan dokumen…')
    try {
      const { jsPDF } = await import('jspdf')
      const doc = new jsPDF('p', 'mm', 'a4')

      const pageWidth = doc.internal.pageSize.getWidth() // 210mm
      const pageHeight = doc.internal.pageSize.getHeight() // 297mm
      const margin = 14
      let y = margin

      // ---------- HEADER ----------
      doc.setFillColor(157, 23, 77) // primary-dark (#9d174d)
      doc.rect(0, 0, pageWidth, 22, 'F')
      doc.setTextColor(255, 255, 255)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(14)
      doc.text('LAPORAN STATUS GIZI ANAK', margin, 10)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9)
      doc.text('Berdasarkan Standar Antropometri WHO', margin, 16)
      doc.setFontSize(8)
      const printedAt = new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
      doc.text(`Dicetak: ${printedAt}`, pageWidth - margin, 16, { align: 'right' })

      y = 30

      // ---------- DIAGNOSIS BANNER ----------
      setDownloadStep('Menulis ringkasan diagnosa…')
      const bannerH = 24
      if (stunting) {
        doc.setFillColor(254, 226, 226) // red-100
        doc.setDrawColor(220, 38, 38) // red-600
      } else {
        doc.setFillColor(220, 252, 231) // emerald-100
        doc.setDrawColor(5, 150, 105) // emerald-600
      }
      doc.setLineWidth(0.4)
      doc.roundedRect(margin, y, pageWidth - margin * 2, bannerH, 2, 2, 'FD')

      // Icon circle
      const iconCx = margin + 8
      const iconCy = y + bannerH / 2
      if (stunting) doc.setFillColor(220, 38, 38)
      else doc.setFillColor(5, 150, 105)
      doc.circle(iconCx, iconCy, 5, 'F')
      doc.setTextColor(255, 255, 255)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(11)
      doc.text(stunting ? '!' : 'v', iconCx, iconCy + 1.5, { align: 'center' })

      // Banner text
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(12)
      doc.setTextColor(stunting ? 153 : 6, stunting ? 27 : 95, stunting ? 27 : 70)
      doc.text(
        stunting ? 'Terindikasi Stunting — Deteksi Dini' : 'Tidak Terindikasi Stunting',
        margin + 18,
        y + 9
      )
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9)
      doc.setTextColor(60, 60, 60)
      const bannerMsg = stunting
        ? 'Tinggi badan menurut umur (PB-TB/U) berada di bawah ambang normal. Disarankan konsultasi ke fasilitas kesehatan terdekat untuk pemeriksaan lebih lanjut.'
        : 'Tinggi badan menurut umur (PB-TB/U) berada dalam rentang normal. Lanjutkan pemantauan rutin di Posyandu.'
      const wrappedMsg = doc.splitTextToSize(bannerMsg, pageWidth - margin * 2 - 22)
      doc.text(wrappedMsg, margin + 18, y + 14)

      y += bannerH + 6

      // ---------- CHILD INFO TABLE ----------
      setDownloadStep('Menulis data anak…')
      doc.setTextColor(31, 41, 55)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10)
      doc.text('DATA ANAK', margin, y)
      y += 4
      doc.setDrawColor(229, 231, 235)
      doc.line(margin, y, pageWidth - margin, y)
      y += 4

      const infoRows = [
        ['Nama', form.nama || '-'],
        ['Jenis Kelamin', genderLabel],
        ['Tanggal Lahir', formatDateID(form.tanggal_lahir)],
        ['Tanggal Pengukuran', formatDateID(form.tanggal_pengukuran)],
        ['Umur', `${hasil.umur_bulan} bulan`],
        ['Berat Badan', `${form.berat_badan} kg`],
        ['Tinggi/Panjang Badan', `${hasil.tinggi_terkoreksi_cm} cm`],
        ['Posisi Ukur', form.posisi_ukur === 'berbaring' ? 'Berbaring (Telentang)' : 'Berdiri'],
      ]

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9)
      const colW = (pageWidth - margin * 2) / 2
      infoRows.forEach((row, i) => {
        const col = i % 2
        const rowIdx = Math.floor(i / 2)
        const rx = margin + col * colW
        const ry = y + rowIdx * 7
        doc.setTextColor(107, 114, 128)
        doc.text(row[0], rx, ry)
        doc.setTextColor(31, 41, 55)
        doc.setFont('helvetica', 'bold')
        doc.text(String(row[1]), rx + 45, ry)
        doc.setFont('helvetica', 'normal')
      })
      y += Math.ceil(infoRows.length / 2) * 7 + 4

      // ---------- REKOMENDASI ----------
      if (deteksi?.rekomendasi) {
        doc.setFont('helvetica', 'bold')
        doc.setFontSize(10)
        doc.setTextColor(31, 41, 55)
        doc.text('REKOMENDASI', margin, y)
        y += 4
        doc.setDrawColor(229, 231, 235)
        doc.line(margin, y, pageWidth - margin, y)
        y += 4
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(9)
        doc.setTextColor(55, 65, 81)
        const wrapped = doc.splitTextToSize(deteksi.rekomendasi, pageWidth - margin * 2)
        doc.text(wrapped, margin, y)
        y += wrapped.length * 4.5 + 4
      }

      // ---------- INDICATORS with charts ----------
      const indicators = [
        { id: 'chart-wfa', label: 'BB/U', sublabel: 'Berat Badan menurut Umur', result: hasil.bb_u },
        { id: 'chart-hfa', label: 'PB-TB/U', sublabel: 'Tinggi Badan menurut Umur', result: hasil.pb_tb_u },
        { id: 'chart-wfh', label: 'BB/PB-TB', sublabel: 'Berat Badan menurut Tinggi', result: hasil.bb_pb_tb },
      ]

      for (let i = 0; i < indicators.length; i++) {
        const ind = indicators[i]
        setDownloadStep(`Menyisipkan grafik ${ind.label}…`)

        // Estimate needed space: title 6 + chart 70 + status 22 = ~ 100mm
        if (y > pageHeight - 105) {
          doc.addPage()
          y = margin
        }

        // Section title
        doc.setFont('helvetica', 'bold')
        doc.setFontSize(10)
        doc.setTextColor(236, 72, 153) // primary (#ec4899)
        doc.text(`${ind.label} — ${ind.sublabel}`, margin, y)
        y += 5

        // Grab SVG
        const svgEl = document.getElementById(ind.id)
        if (svgEl) {
          try {
            const { dataUrl, width, height } = await svgElementToPngDataUrl(svgEl, 2)
            const imgW = pageWidth - margin * 2
            const imgH = (imgW * height) / width
            doc.addImage(dataUrl, 'PNG', margin, y, imgW, imgH, undefined, 'FAST')
            y += imgH + 4
          } catch (err) {
            console.warn('Chart render failed', err)
            doc.setFont('helvetica', 'italic')
            doc.setFontSize(8)
            doc.setTextColor(150, 150, 150)
            doc.text('(Grafik tidak dapat dimuat)', margin, y + 5)
            y += 10
          }
        }

        // Status box for this indicator
        const status = ind.result?.status || '-'
        const zScore = ind.result?.z_score ?? '-'
        const tone = toneOf(status)
        const [r, g, b] = tone === 'good' ? [5, 150, 105] : tone === 'caution' ? [217, 119, 6] : tone === 'danger' ? [220, 38, 38] : [107, 114, 128]

        const statusH = 16
        doc.setFillColor(r, g, b)
        doc.roundedRect(margin, y, pageWidth - margin * 2, statusH, 2, 2, 'F')
        doc.setTextColor(255, 255, 255)
        doc.setFont('helvetica', 'bold')
        doc.setFontSize(9)
        doc.text('STATUS', margin + 3, y + 6)
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(11)
        doc.text(String(status), margin + 3, y + 12)

        doc.setFont('helvetica', 'bold')
        doc.setFontSize(9)
        doc.text('Z-SCORE', pageWidth - margin - 30, y + 6)
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(11)
        doc.text(String(zScore), pageWidth - margin - 30, y + 12)
        y += statusH + 6
      }

      // ---------- FOOTER on every page ----------
      const totalPages = doc.internal.getNumberOfPages()
      for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p)
        doc.setDrawColor(229, 231, 235)
        doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12)
        doc.setFont('helvetica', 'italic')
        doc.setFontSize(8)
        doc.setTextColor(107, 114, 128)
        doc.text(
          'Laporan ini dibuat otomatis berdasarkan standar WHO Child Growth Standards.',
          margin,
          pageHeight - 7
        )
        doc.text(`Halaman ${p} / ${totalPages}`, pageWidth - margin, pageHeight - 7, { align: 'right' })
      }

      setDownloadStep('Menyimpan file…')
      const safeName = (form.nama || 'anak').trim().replace(/\s+/g, '-').toLowerCase()
      const today = new Date().toISOString().slice(0, 10)
      doc.save(`Status-Gizi-${safeName}-${today}.pdf`)
    } catch (err) {
      console.error(err)
      alert('Gagal membuat PDF: ' + (err?.message || 'Unknown error'))
    } finally {
      setDownloading(false)
      setDownloadStep('')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-white to-white">
      <main className="mx-auto max-w-3xl px-4 py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Kalkulator Perhitungan
            </p>
            <h1 className="mt-1 text-2xl font-bold text-foreground">
              Status Perkembangan <span className="text-primary">Gizi Anak</span>
              {form.nama ? ` — ${form.nama}` : ''}
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => router.push('/statusgizi')}
              className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--muted)] hover:border-primary/40 hover:text-foreground"
            >
              Data Baru
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {downloading ? (
                <>
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                    <path
                      d="M12 2a10 10 0 0 1 10 10"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                  Membuat PDF…
                </>
              ) : (
                <>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Unduh PDF
                </>
              )}
            </button>
          </div>
        </div>

        {downloading && (
          <div className="mb-4 flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-primary">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
            {downloadStep || 'Memproses…'}
          </div>
        )}

        <div className="space-y-6 p-2">
          {/* RINGKASAN DIAGNOSA STUNTING */}
          <div
            className={`rounded-2xl border-2 p-6 shadow-sm ${
              stunting
                ? 'border-red-300 bg-red-50'
                : 'border-emerald-300 bg-emerald-50'
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl ${
                  stunting ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'
                }`}
              >
                {stunting ? '!' : 'v'}
              </div>
              <div className="flex-1">
                <p className={`text-lg font-bold ${stunting ? 'text-red-800' : 'text-emerald-800'}`}>
                  {stunting
                    ? 'Terindikasi Stunting — Deteksi Dini'
                    : 'Tidak Terindikasi Stunting'}
                </p>
                <p className={`mt-1 text-sm ${stunting ? 'text-red-700' : 'text-emerald-700'}`}>
                  {stunting
                    ? 'Tinggi badan menurut umur (PB-TB/U) berada di bawah ambang normal. Disarankan konsultasi ke fasilitas kesehatan terdekat untuk pemeriksaan lebih lanjut.'
                    : 'Tinggi badan menurut umur (PB-TB/U) berada dalam rentang normal. Lanjutkan pemantauan rutin di Posyandu.'}
                </p>

                {deteksi?.rekomendasi && (
                  <div className="mt-3 rounded-lg bg-white/80 p-3 text-sm text-foreground">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                      Rekomendasi
                    </p>
                    <p className="mt-1">{deteksi.rekomendasi}</p>
                  </div>
                )}

                <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                  <div>
                    <p className="text-[var(--muted)]">Nama</p>
                    <p className="font-semibold text-foreground">{form.nama || '-'}</p>
                  </div>
                  <div>
                    <p className="text-[var(--muted)]">Jenis Kelamin</p>
                    <p className="font-semibold text-foreground">{genderLabel}</p>
                  </div>
                  <div>
                    <p className="text-[var(--muted)]">Umur</p>
                    <p className="font-semibold text-foreground">{hasil.umur_bulan} bulan</p>
                  </div>
                  <div>
                    <p className="text-[var(--muted)]">Tinggi Terkoreksi</p>
                    <p className="font-semibold text-foreground">
                      {hasil.tinggi_terkoreksi_cm} cm
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {curvesError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {curvesError}
            </div>
          )}

          {/* BB/U */}
          <GrowthChart
            chartId="chart-wfa"
            title={`Berat Badan Menurut Umur (BB/U) — ${genderLabel}`}
            xLabel="Umur (bulan)"
            yLabel="Berat (kg)"
            curve={curves?.wfa}
            xDomain={[0, 60]}
            yDomain={[0, 28]}
            childPoint={{ x: hasil.umur_bulan, y: Number(form.berat_badan) }}
          />
          <ResultCard
            label="BB/U"
            sublabel="Berat Badan menurut Umur"
            result={hasil.bb_u}
            extra={extraCommon}
          />

          {/* PB-TB/U */}
          <GrowthChart
            chartId="chart-hfa"
            title={`Tinggi Badan Menurut Umur (PB-TB/U) — ${genderLabel}`}
            xLabel="Umur (bulan)"
            yLabel="Tinggi (cm)"
            curve={curves?.hfa}
            xDomain={[0, 60]}
            yDomain={[40, 135]}
            childPoint={{ x: hasil.umur_bulan, y: hasil.tinggi_terkoreksi_cm }}
          />
          <ResultCard
            label="PB-TB/U"
            sublabel="Tinggi Badan menurut Umur"
            result={hasil.pb_tb_u}
            extra={extraCommon}
          />

          {/* BB/PB-TB */}
          <GrowthChart
            chartId="chart-wfh"
            title={`Berat Badan Menurut Tinggi Badan (BB/PB-TB) — ${genderLabel}`}
            xLabel="Tinggi (cm)"
            yLabel="Berat (kg)"
            curve={curves?.wfh}
            xDomain={[45, 120]}
            yDomain={[0, 34]}
            childPoint={{ x: hasil.tinggi_terkoreksi_cm, y: Number(form.berat_badan) }}
          />
          <ResultCard
            label="BB/PB-TB"
            sublabel="Berat Badan menurut Tinggi"
            result={hasil.bb_pb_tb}
            extra={extraCommon}
          />
        </div>
      </main>
    </div>
  )
}

function toneOf(status) {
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