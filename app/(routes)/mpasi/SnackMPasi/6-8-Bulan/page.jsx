import React from "react";
import RecipeCard from "@/components/element/Recipecard"; // sesuaikan path-nya
import { SNACK_MPASI_6_8_BULAN } from "@/constants/snackmpasi"; // sesuaikan path-nya

const SnackBulan1 = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {SNACK_MPASI_6_8_BULAN.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
};

export default SnackBulan1;