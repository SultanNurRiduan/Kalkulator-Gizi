import whoHeightForAge from '@/constants/who_data/who_height_for_age.json';
import whoWeightForAge from '@/constants/who_data/who_weight_for_age.json';
import whoWeightForHeight from '@/constants/who_data/who_weight_for_height.json';
import whoWeightForLength from '@/constants/who_data/who_weight_for_length.json';

function cariBarisTerdekat(dataset, filterFn, kolom, target) {
  const kandidat = dataset.filter(filterFn);
  if (kandidat.length === 0) return null;

  return kandidat.reduce((terdekat, row) => {
    const selisihSaatIni = Math.abs(row[kolom] - target);
    const selisihTerdekat = Math.abs(terdekat[kolom] - target);
    return selisihSaatIni < selisihTerdekat ? row : terdekat;
  });
}

export function cariBarisWeightForAge(gender, umurBulan) {
  return cariBarisTerdekat(whoWeightForAge, (r) => r.gender === gender, 'age', umurBulan);
}

export function cariBarisHeightForAge(gender, umurBulan, tipe) {
  return cariBarisTerdekat(
    whoHeightForAge,
    (r) => r.gender === gender && r.measurement_type === tipe,
    'age',
    umurBulan
  );
}

export function cariBarisWeightForLength(gender, panjang) {
  return cariBarisTerdekat(whoWeightForLength, (r) => r.gender === gender, 'length', panjang);
}

export function cariBarisWeightForHeight(gender, tinggi) {
  return cariBarisTerdekat(whoWeightForHeight, (r) => r.gender === gender, 'height', tinggi);
}