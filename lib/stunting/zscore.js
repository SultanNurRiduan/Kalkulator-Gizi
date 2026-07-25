export function hitungZScore(l, m, s, nilai) {
  if (l !== 0) {
    return ((nilai / m) ** l - 1) / (l * s);
  }
  return Math.log(nilai / m) / s;
}

/**
 * Koreksi z-score ekstrem (>3 atau <-3) khusus indikator berat badan
 * (BB/U dan BB/PB-TB), sesuai rekomendasi teknis WHO.
 */
export function koreksiZScoreEkstrem(z, baris, nilai) {
  if (z > 3) {
    const sd2pos = baris.SD2;
    const sd3pos = baris.SD3;
    return 3 + (nilai - sd3pos) / (sd3pos - sd2pos);
  }

  if (z < -3) {
    const sd2neg = baris.SD2neg;
    const sd3neg = baris.SD3neg;
    return -3 + (nilai - sd3neg) / (sd2neg - sd3neg);
  }

  return z;
}