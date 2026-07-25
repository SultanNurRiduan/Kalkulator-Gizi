"use client";

import { Sprout, Soup, Flame } from "lucide-react";

// --- Kepala bayi lucu, direcolor mengikuti tema pink project ---
function BabyHead() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-16 w-16 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" className="fill-background" stroke="var(--primary-dark)" strokeWidth="2.5" />
      <path
        d="M28 46 C28 26, 72 26, 72 46 L70 44 C66 34, 34 34, 30 44 Z"
        fill="#6B4A3A"
      />
      <path d="M27 45 Q25 40, 29 36" stroke="#6B4A3A" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M73 45 Q75 40, 71 36" stroke="#6B4A3A" strokeWidth="5" strokeLinecap="round" fill="none" />
      <ellipse cx="50" cy="58" rx="24" ry="22" fill="#FFF0F5" />
      <ellipse cx="30" cy="63" rx="5" ry="4" fill="var(--accent)" opacity="0.6" />
      <ellipse cx="70" cy="63" rx="5" ry="4" fill="var(--accent)" opacity="0.6" />
      <path d="M38 54 q 3 4 6 0" stroke="var(--foreground)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M56 54 q 3 4 6 0" stroke="var(--foreground)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M39 69 q 11 9 22 0" stroke="var(--foreground)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M44 33 q 6 -6 12 0" stroke="var(--primary)" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const BAHAN_GROUPS = [
  { key: "bahan", label: "Bahan-bahan" },
  { key: "bahanPuding", label: "Bahan puding" },
  { key: "bahanVla", label: "Bahan vla" },
  { key: "bumbuHalus", label: "Bumbu halus" },
  { key: "bumbuUlekKasar", label: "Bumbu ulek kasar" },
  { key: "bumbuPelengkap", label: "Bumbu pelengkap" },
  { key: "sausKeju", label: "Saus keju" },
];

function getKandungan(recipe) {
  return (
    recipe.kandunganPerPorsi ||
    recipe.kandunganGizi ||
    recipe.nilaiGiziPerPorsi ||
    null
  );
}

const NUTRIENT_LABELS = {
  energi: "Energi",
  protein: "Protein",
  lemak: "Lemak",
  karbohidrat: "Karbo",
  zatBesi: "Zat besi",
  seng: "Seng",
};

// --- Kolom lubang arsip di kiri kartu: signature element, evokasi kotak kartu resep ---
function BinderHoles() {
  return (
    <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col items-center justify-evenly py-8">
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className="h-2.5 w-2.5 rounded-full bg-background ring-1 ring-inset ring-[color:var(--foreground)]/15 shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)]"
        />
      ))}
    </div>
  );
}

// --- Stempel gizi bulat, gantikan grid statistik generik ---
function NutrientStamp({ label, value }) {
  return (
    <div className="flex flex-col items-center gap-1 shrink-0">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-accent/70 bg-accent/15">
        <span className="font-mono text-[11px] font-bold leading-tight text-primary-dark text-center px-0.5">
          {value}
        </span>
      </div>
      <span className="text-[9px] uppercase tracking-wider text-[color:var(--muted)]">{label}</span>
    </div>
  );
}

export default function RecipeCardKitchen({ recipe }) {
  const kandungan = getKandungan(recipe);
  const groups = BAHAN_GROUPS.filter(
    (g) => Array.isArray(recipe[g.key]) && recipe[g.key].length > 0
  );

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white shadow-sm">
      <BinderHoles />

      <div className="pl-10 pr-6 pt-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <BabyHead />
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-primary-dark">
                <Sprout size={12} strokeWidth={2.4} />
                Resep MPASI
              </span>
              <h2 className="mt-1 text-[20px] font-bold leading-tight text-foreground">
                {recipe.nama}
              </h2>
            </div>
          </div>
          {recipe.porsi && (
            <span className="mt-1 shrink-0 rounded-full border border-accent/40 bg-accent/15 px-2.5 py-1 text-[10px] font-semibold text-accent-dark whitespace-nowrap">
              {recipe.porsi}
            </span>
          )}
        </div>

        {/* Garis putus2 pemisah, kesan kertas resep */}
        <div className="mt-4 border-t border-dashed border-[color:var(--border)]" />

        {/* Stempel gizi */}
        {kandungan && (
          <div className="mt-4 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none]">
            {Object.entries(kandungan).map(([key, value]) => (
              <NutrientStamp key={key} label={NUTRIENT_LABELS[key] || key} value={value} />
            ))}
          </div>
        )}
      </div>

      {/* Isi resep */}
      <div className="pl-10 pr-6 py-6 space-y-5">
        {groups.map((g) => (
          <div key={g.key}>
            <h4 className="mb-2 text-[12px] font-bold uppercase tracking-wide text-primary-dark">
              {g.label}
            </h4>
            <ul className="space-y-1.5">
              {recipe[g.key].map((item, i) => (
                <li key={i} className="flex gap-2 text-[13.5px] leading-relaxed text-foreground">
                  <span className="mt-1.5 h-3 w-3 shrink-0 rounded-[3px] border-[1.5px] border-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {Array.isArray(recipe.caraMembuat) && recipe.caraMembuat.length > 0 && (
          <div>
            <h4 className="mb-2 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-primary-dark">
              <Soup size={13} strokeWidth={2.4} />
              Cara membuat
            </h4>
            <ol className="space-y-3">
              {recipe.caraMembuat.map((step, i) => (
                <li key={i} className="flex gap-3 text-[13.5px] leading-relaxed text-foreground">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-center gap-1.5 border-t border-dashed border-[color:var(--border)] bg-accent/10 py-2.5 pl-8">
        <Flame size={12} strokeWidth={2} className="text-primary" />
        <span className="text-[10px] tracking-wide text-[color:var(--muted)]">Dibuat segar untuk si kecil</span>
      </div>
    </div>
  );
}