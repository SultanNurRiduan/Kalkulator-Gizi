import {
  cariBarisWeightForAge,
  cariBarisHeightForAge,
  cariBarisWeightForLength,
  cariBarisWeightForHeight,
} from './who-lookup';
import { hitungZScore, koreksiZScoreEkstrem } from './zscore';
import {
  klasifikasiBeratUmur,
  klasifikasiTinggiUmur,
  klasifikasiBeratTinggi,
  rekomendasiStunting,
} from './klasifikasi';

const BATAS_BULAN_PANJANG_TINGGI = 24;
const USIA_MIN_BULAN = 0;
const USIA_MAX_BULAN = 60;

export class ValidasiError extends Error {}

// Setara Carbon::diffInMonths() + floor()
function hitungUmurBulan(tanggalLahir, tanggalPengukuran) {
  const lahir = new Date(tanggalLahir);
  const ukur = tanggalPengukuran ? new Date(tanggalPengukuran) : new Date();

  let bulan = (ukur.getFullYear() - lahir.getFullYear()) * 12 + (ukur.getMonth() - lahir.getMonth());
  if (ukur.getDate() < lahir.getDate()) bulan -= 1;

  return bulan;
}

function validasiRentangUsia(umurBulan) {
  if (umurBulan < USIA_MIN_BULAN || umurBulan > USIA_MAX_BULAN) {
    throw new ValidasiError(
      `Kalkulator ini hanya berlaku untuk anak usia 0-60 bulan (balita). Umur anak saat ini: ${umurBulan} bulan.`
    );
  }
}

function mapGender(jenisKelamin) {
  return jenisKelamin === 'laki-laki' ? 'male' : 'female';
}

function koreksiTinggi(nilai, umurBulan, posisiUkur) {
  const seharusnyaPanjang = umurBulan < BATAS_BULAN_PANJANG_TINGGI;
  if (seharusnyaPanjang && posisiUkur === 'berdiri') return nilai + 0.7;
  if (!seharusnyaPanjang && posisiUkur === 'berbaring') return nilai - 0.7;
  return nilai;
}

function hasilKosong() {
  return { z_score: null, status: 'Data referensi tidak ditemukan' };
}

function hitungBeratUmur(gender, umurBulan, berat) {
  const baris = cariBarisWeightForAge(gender, umurBulan);
  if (!baris) return hasilKosong();

  let z = hitungZScore(baris.L, baris.M, baris.S, berat);
  z = koreksiZScoreEkstrem(z, baris, berat);

  return { z_score: Math.round(z * 100) / 100, status: klasifikasiBeratUmur(z) };
}

function hitungTinggiUmur(gender, umurBulan, tinggi) {
  const tipe = umurBulan < BATAS_BULAN_PANJANG_TINGGI ? 'length' : 'height';
  const baris = cariBarisHeightForAge(gender, umurBulan, tipe);
  if (!baris) return hasilKosong();

  // Indikator PB/TB-U (height-for-age) tidak skewed, tidak perlu koreksi ekstrem.
  const z = hitungZScore(baris.L, baris.M, baris.S, tinggi);

  return { z_score: Math.round(z * 100) / 100, status: klasifikasiTinggiUmur(z) };
}

function hitungBeratTinggi(gender, umurBulan, tinggi, berat) {
  const baris =
    umurBulan < BATAS_BULAN_PANJANG_TINGGI
      ? cariBarisWeightForLength(gender, tinggi)
      : cariBarisWeightForHeight(gender, tinggi);
  if (!baris) return hasilKosong();

  let z = hitungZScore(baris.L, baris.M, baris.S, berat);
  z = koreksiZScoreEkstrem(z, baris, berat);

  return { z_score: Math.round(z * 100) / 100, status: klasifikasiBeratTinggi(z) };
}

export function prosesKalkulasi(data) {
  const umurBulan = hitungUmurBulan(data.tanggal_lahir, data.tanggal_pengukuran);
  validasiRentangUsia(umurBulan);

  const gender = mapGender(data.jenis_kelamin);
  const berat = Number(data.berat_badan);
  const tinggiTerkoreksi = koreksiTinggi(Number(data.tinggi_badan), umurBulan, data.posisi_ukur ?? null);

  const bbU = hitungBeratUmur(gender, umurBulan, berat);
  const pbtbU = hitungTinggiUmur(gender, umurBulan, tinggiTerkoreksi);
  const bbPbTb = hitungBeratTinggi(gender, umurBulan, tinggiTerkoreksi, berat);

  return {
    umur_bulan: umurBulan,
    tinggi_terkoreksi_cm: Math.round(tinggiTerkoreksi * 10) / 10,
    bb_u: bbU,
    pb_tb_u: pbtbU,
    bb_pb_tb: bbPbTb,
    indikasi_stunting: ['Sangat Pendek', 'Pendek'].includes(pbtbU.status),
  };
}

export function deteksiStunting(data) {
  const umurBulan = hitungUmurBulan(data.tanggal_lahir, data.tanggal_pengukuran);
  validasiRentangUsia(umurBulan);

  const gender = mapGender(data.jenis_kelamin);
  const tinggiTerkoreksi = koreksiTinggi(Number(data.tinggi_badan), umurBulan, data.posisi_ukur ?? null);

  const pbtbU = hitungTinggiUmur(gender, umurBulan, tinggiTerkoreksi);
  const stunting = ['Sangat Pendek', 'Pendek'].includes(pbtbU.status);

  return {
    umur_bulan: umurBulan,
    tinggi_terkoreksi_cm: Math.round(tinggiTerkoreksi * 10) / 10,
    z_score: pbtbU.z_score,
    status: pbtbU.status,
    indikasi_stunting: stunting,
    rekomendasi: rekomendasiStunting(pbtbU.status),
  };
}