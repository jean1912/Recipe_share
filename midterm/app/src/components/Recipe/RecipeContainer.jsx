import { useEffect } from "react";
import { useRecipes } from "../../context/RecipeContext";
import RecipeService from "../../services/RecipeService";
import RecipeList from "./RecipeList";

const RecipeContainer = () => {
    const { setRecipes } = useRecipes();

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                const response = await RecipeService.getAllRecipes();

                if (Array.isArray(response.data)) {
                    setRecipes(response.data);
                } else {
                    console.error("❌ Response was not an array:", response.data);
                }
            } catch (error) {
                console.error("❌ Failed to fetch recipes:", error);
                if (error.response) {
                    console.error("HTTP Error:", error.response.status);
                    console.error("Error Data:", error.response.data);
                }
            }
        };

        fetchRecipes();
    }, [setRecipes]);

    return (
        <div>
            <RecipeList />
        </div>
    );
};

export default RecipeContainer;
