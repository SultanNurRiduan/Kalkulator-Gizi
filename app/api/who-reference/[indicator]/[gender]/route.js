import { NextResponse } from 'next/server';
import whoHeightForAge from '@/constants/who_data/who_height_for_age.json';
import whoWeightForAge from '@/constants/who_data/who_weight_for_age.json';
import whoWeightForHeight from '@/constants/who_data/who_weight_for_height.json';
import whoWeightForLength from '@/constants/who_data/who_weight_for_length.json';

function formatBaris(x, row) {
  return {
    x: Number(x),
    sd3neg: Number(row.SD3neg),
    sd2neg: Number(row.SD2neg),
    sd1neg: Number(row.SD1neg),
    median: Number(row.M),
    sd1: Number(row.SD1),
    sd2: Number(row.SD2),
    sd3: Number(row.SD3),
  };
}

function ambilWfa(gender) {
  return whoWeightForAge
    .filter((r) => r.gender === gender)
    .sort((a, b) => a.age - b.age)
    .map((r) => formatBaris(r.age, r));
}

// 0-24 bulan pakai 'length' (telentang), 24-60 bulan pakai 'height' (berdiri)
function ambilHfaGabungan(gender) {
  const length = whoHeightForAge
    .filter((r) => r.gender === gender && r.measurement_type === 'length' && r.age < 24)
    .sort((a, b) => a.age - b.age);
  const height = whoHeightForAge
    .filter((r) => r.gender === gender && r.measurement_type === 'height' && r.age >= 24)
    .sort((a, b) => a.age - b.age);
  return [...length, ...height].map((r) => formatBaris(r.age, r));
}

function ambilWfhGabungan(gender) {
  const panjang = whoWeightForLength
    .filter((r) => r.gender === gender)
    .sort((a, b) => a.length - b.length)
    .map((r) => formatBaris(r.length, r));
  const tinggi = whoWeightForHeight
    .filter((r) => r.gender === gender)
    .sort((a, b) => a.height - b.height)
    .map((r) => formatBaris(r.height, r));
  return [...panjang, ...tinggi];
}

export async function GET(_request, { params }) {
  const { indicator, gender } = await params; // Next.js 15: params adalah Promise

  if (!['male', 'female'].includes(gender)) {
    return NextResponse.json({ success: false, message: 'Gender tidak valid.' }, { status: 422 });
  }

  let data;
  switch (indicator) {
    case 'wfa':
      data = ambilWfa(gender);
      break;
    case 'hfa':
      data = ambilHfaGabungan(gender);
      break;
    case 'wfh':
      data = ambilWfhGabungan(gender);
      break;
    default:
      return NextResponse.json({ success: false, message: 'Indikator tidak valid.' }, { status: 422 });
  }

  return NextResponse.json({ success: true, data });
}