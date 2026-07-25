import RecipeCard from "@/components/element/Recipecard";
import { MPASI_ALL } from "@/constants/mpasi";

export default function Page() {
  const resepList = MPASI_ALL["12-23"];

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-semibold text-primary-dark mb-1">
          Resep MPASI 12-23 bulan
        </h1>
        <p className="text-[color:var(--muted)] mb-6">
          {resepList.length} resep untuk tahap MPASI 12-23 bulan
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resepList.map((resep) => (
            <RecipeCard key={resep.id} recipe={resep} />
          ))}
        </div>
      </div>
    </div>
  );
}