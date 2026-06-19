import { RecipeProvider } from "../../context/RecipeContext";
import RecipeContainer from "./RecipeContainer";

const Recipe = () => {
    return (
        <RecipeProvider>
            <div className="container mx-auto p-4">
                <h1>Explore and share your recipes</h1>
                <RecipeContainer />
            </div>
        </RecipeProvider>
    );
};

export default Recipe;
