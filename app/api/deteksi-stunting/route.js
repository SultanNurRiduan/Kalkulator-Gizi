import { NextResponse } from 'next/server';
import { deteksiStuntingSchemaFinal } from '@/lib/stunting/validation';
import { deteksiStunting, ValidasiError } from '@/lib/stunting/calculator';

export async function POST(request) {
  const body = await request.json();
  const parsed = deteksiStuntingSchemaFinal.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: parsed.error.issues[0]?.message ?? 'Data tidak valid.',
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  try {
    const hasil = deteksiStunting(parsed.data);
    return NextResponse.json({ success: true, data: hasil });
  } catch (e) {
    if (e instanceof ValidasiError) {
      return NextResponse.json({ success: false, message: e.message }, { status: 422 });
    }
    throw e;
  }
}