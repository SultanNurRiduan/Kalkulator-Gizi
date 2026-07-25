import { z } from 'zod';

const tanggalValid = (val) => !isNaN(Date.parse(val));
const tidakDiMasaDepan = (val) => new Date(val) <= new Date();

export const hitungStatusGiziSchema = z
  .object({
    tanggal_lahir: z
      .string({ required_error: 'Tanggal lahir wajib diisi.' })
      .refine(tanggalValid, 'Format tanggal lahir tidak valid.')
      .refine(tidakDiMasaDepan, 'Tanggal lahir tidak boleh di masa depan.'),
    tanggal_pengukuran: z
      .string()
      .refine(tanggalValid, 'Format tanggal pengukuran tidak valid.')
      .refine(tidakDiMasaDepan, 'Tanggal pengukuran tidak boleh di masa depan.')
      .optional()
      .nullable(),
    jenis_kelamin: z.enum(['laki-laki', 'wanita'], {
      errorMap: () => ({ message: 'Jenis kelamin harus laki-laki atau wanita.' }),
    }),
    berat_badan: z.coerce
      .number({
        invalid_type_error: 'Berat badan harus berupa angka.',
        required_error: 'Berat badan wajib diisi.',
      })
      .min(1, 'Berat badan minimal 1 kg.')
      .max(50, 'Berat badan maksimal 50 kg.'),
    tinggi_badan: z.coerce
      .number({
        invalid_type_error: 'Tinggi/panjang badan harus berupa angka.',
        required_error: 'Tinggi/panjang badan wajib diisi.',
      })
      .min(30, 'Tinggi/panjang badan minimal 30 cm.')
      .max(150, 'Tinggi/panjang badan maksimal 150 cm.'),
    posisi_ukur: z.enum(['berdiri', 'berbaring']).optional().nullable(),
  })
  .refine(
    (data) => !data.tanggal_pengukuran || new Date(data.tanggal_pengukuran) >= new Date(data.tanggal_lahir),
    {
      message: 'Tanggal pengukuran tidak boleh sebelum tanggal lahir.',
      path: ['tanggal_pengukuran'],
    }
  );

export const deteksiStuntingSchemaFinal = z
  .object({
    tanggal_lahir: z
      .string({ required_error: 'Tanggal lahir wajib diisi.' })
      .refine(tanggalValid, 'Format tanggal lahir tidak valid.')
      .refine(tidakDiMasaDepan, 'Tanggal lahir tidak boleh di masa depan.'),
    tanggal_pengukuran: z
      .string()
      .refine(tanggalValid, 'Format tanggal pengukuran tidak valid.')
      .refine(tidakDiMasaDepan, 'Tanggal pengukuran tidak boleh di masa depan.')
      .optional()
      .nullable(),
    jenis_kelamin: z.enum(['laki-laki', 'wanita'], {
      errorMap: () => ({ message: 'Jenis kelamin harus laki-laki atau wanita.' }),
    }),
    tinggi_badan: z.coerce
      .number({ invalid_type_error: 'Tinggi/panjang badan harus berupa angka.' })
      .min(30, 'Tinggi/panjang badan minimal 30 cm.')
      .max(150, 'Tinggi/panjang badan maksimal 150 cm.'),
    posisi_ukur: z.enum(['berdiri', 'berbaring']).optional().nullable(),
  })
  .refine(
    (data) => !data.tanggal_pengukuran || new Date(data.tanggal_pengukuran) >= new Date(data.tanggal_lahir),
    {
      message: 'Tanggal pengukuran tidak boleh sebelum tanggal lahir.',
      path: ['tanggal_pengukuran'],
    }
  );