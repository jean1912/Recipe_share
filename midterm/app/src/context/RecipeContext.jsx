import { createContext, useContext, useState } from "react";

// 1. Create the context
const RecipeContext = createContext();

// 2. Create the provider component
export const RecipeProvider = ({ children }) => {
    const [recipes, setRecipes] = useState([]);

    return (
        <RecipeContext.Provider value={{ recipes, setRecipes }}>
            {children}
        </RecipeContext.Provider>
    );
};

// 3. Create the custom hook
export const useRecipes = () => {
    const context = useContext(RecipeContext);
    if (!context) {
        throw new Error("useRecipes must be used within a RecipeProvider");
    }
    return context;
};
