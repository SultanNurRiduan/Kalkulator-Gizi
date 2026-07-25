export function klasifikasiBeratUmur(z) {
  if (z < -3) return 'Berat Badan Sangat Kurang';
  if (z < -2) return 'Berat Badan Kurang';
  if (z <= 1) return 'Berat Badan Normal';
  return 'Risiko Berat Badan Lebih';
}

export function klasifikasiTinggiUmur(z) {
  if (z < -3) return 'Sangat Pendek';
  if (z < -2) return 'Pendek';
  if (z <= 3) return 'Normal';
  return 'Tinggi';
}

export function klasifikasiBeratTinggi(z) {
  if (z < -3) return 'Gizi Buruk';
  if (z < -2) return 'Gizi Kurang';
  if (z <= 1) return 'Gizi Baik';
  if (z <= 2) return 'Berisiko Gizi Lebih';
  if (z <= 3) return 'Gizi Lebih';
  return 'Obesitas';
}

export function rekomendasiStunting(status) {
  const map = {
    'Sangat Pendek':
      'Segera rujuk ke Puskesmas/tenaga kesehatan untuk pemeriksaan lebih lanjut dan intervensi gizi intensif.',
    Pendek:
      'Disarankan pemantauan rutin di Posyandu dan konsultasi gizi untuk mencegah perburukan status.',
    Tinggi: 'Pantau pertumbuhan secara berkala, umumnya tidak memerlukan intervensi khusus.',
  };
  return map[status] ?? 'Pertumbuhan sesuai standar, lanjutkan pemantauan rutin di Posyandu.';
}