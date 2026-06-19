import { IngrediantProvider } from "../../context/IngrediantContext";
import IngrediantContainer from "./IngrediantContainer";

const Ingrediants = () => {
    return (
        <IngrediantProvider>
            <div className="container mx-auto p-4">
                <h1>search for your ingrediants</h1>
                <IngrediantContainer />
            </div>
        </IngrediantProvider>
    );
};

export default Ingrediants;
