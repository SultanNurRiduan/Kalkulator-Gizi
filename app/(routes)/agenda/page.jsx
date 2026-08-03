import React from 'react'
import PageHeader from '@/components/layout/Header.jsx'

const Agenda = () => {
  return (
    <div className="min-h-[60vh] flex flex-col">
      <PageHeader title="Agenda" description="Jadwal kegiatan KKN Kelompok 78" />

      <div className="flex-1 flex items-center justify-center px-4">
        <div className="flex flex-col items-center text-center max-w-sm mx-auto py-16">
          <div className="w-20 h-20 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center mb-5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="w-9 h-9 text-primary-dark"
            >
              <rect x="3" y="4.5" width="18" height="16" rx="2" />
              <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
              <path d="M9.5 14.5l1.5 1.5 3-3" />
            </svg>
          </div>

          <h3 className="text-lg font-semibold text-foreground mb-1">
            Belum ada agenda yang ditetapkan
          </h3>
          <p className="text-sm text-muted">
            Agenda kegiatan akan muncul di sini setelah dijadwalkan.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Agenda