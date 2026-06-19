import { createContext, useContext, useState } from "react";

// 1. Create the context
const IngrediantContext = createContext();

// 2. Create the provider component
export const IngrediantProvider = ({ children }) => {
    const [ingrediants, setIngrediants] = useState([]);
    
    return (
        <IngrediantContext.Provider value={{ ingrediants, setIngrediants }}>
            {children}
        </IngrediantContext.Provider>
    );
};

// 3. Create the custom hook
export const useIngrediants = () => {
    const context = useContext(IngrediantContext);
    if (!context) {
        throw new Error("useProducts must be used within a IngrediantProvider");
    }
    return context;
};