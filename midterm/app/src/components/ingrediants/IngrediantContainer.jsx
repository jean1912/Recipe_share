import { useEffect } from "react";
import { useIngrediants } from "../../context/IngrediantContext";
import IngrediantService from "../../services/IngrediantService";
import IngrediantList from "./IngrediantList";

const IngrediantContainer = () => {
    const { setIngrediants } = useIngrediants();


    useEffect(() => {
        const fetchIngrediants = async () => {
            try {
                const response = await IngrediantService.getAllIngrediants();

                if (Array.isArray(response.data)) {
                    setIngrediants(response.data);
                } else {
                    console.error("❌ Response was not an array:", response.data);
                }
            } catch (error) {
                console.error("❌ Failed to fetch ingrediants:", error);
                if (error.response) {
                    console.error("HTTP Error:", error.response.status);
                    console.error("Error Data:", error.response.data);
                }
            }
        };

        fetchIngrediants();
    }, [setIngrediants]);

    return (
        <div>
            <IngrediantList />
        </div>
    );
};

export default IngrediantContainer;