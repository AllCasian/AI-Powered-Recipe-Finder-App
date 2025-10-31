import React, { createContext, useContext, useState, ReactNode } from "react";
import { Recipe } from "./api";

interface RecipeContextProps {
    selectedRecipe: Recipe | null;
    setSelectedRecipe: (recipe: Recipe) => void;
    favorites: Recipe[];
    addFavorite: (recipe: Recipe) => void;
    removeFavorite: (recipe: Recipe) => void;
}

const RecipeContext = createContext<RecipeContextProps | undefined>(undefined);

export const RecipeProvider = ({ children }: { children: ReactNode }) => {
    const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
    const [favorites, setFavorites] = useState<Recipe[]>([]);

    const addFavorite = (recipe: Recipe) => {
        setFavorites((prev) => {
            if (prev.find((r) => r.title === recipe.title)) return prev;
            return [...prev, recipe];
        });
    };

    const removeFavorite = (recipe: Recipe) => {
        setFavorites((prev) => prev.filter((r) => r.title !== recipe.title));
    };

    return (
        <RecipeContext.Provider
            value={{ selectedRecipe, setSelectedRecipe, favorites, addFavorite, removeFavorite }}
        >
            {children}
        </RecipeContext.Provider>
    );
};

export const useRecipe = () => {
    const context = useContext(RecipeContext);
    if (!context) throw new Error("useRecipe must be used within a RecipeProvider");
    return context;
};
