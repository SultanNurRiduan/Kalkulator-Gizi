import React from "react";
import RecipeCard from "@/components/element/Recipecard"; // sesuaikan path-nya
import { SNACK_MPASI_12_23_BULAN } from "@/constants/snackmpasi"; // sesuaikan path-nya

const SnackBulan3 = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {SNACK_MPASI_12_23_BULAN.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
};

export default SnackBulan3;