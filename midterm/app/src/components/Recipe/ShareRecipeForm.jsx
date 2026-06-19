import { useState, useEffect } from "react";
import RecipeService from "../../services/RecipeService";
import IngrediantService from "../../services/IngrediantService";
import FoodBowl from "../../assets/food-bowl.jpg";
import axios from "axios";
import Button from '@mui/joy/Button';

const ShareRecipeForm = ({ userId }) => {
    const [name, setName] = useState("");
    const [recipeDescription, setRecipeDescription] = useState("");
    const [difficulty, setDifficulty] = useState(1);
    const [recipeCategory, setRecipeCategory] = useState("");
    const [ingredients, setIngredients] = useState([]);
    const [allIngredients, setAllIngredients] = useState([]);
    const [image, setImage] = useState(null);
    const [imageUrl, setImageUrl] = useState("");

    useEffect(() => {

    
        
        const fetchIngredients = async () => {
            try {
                const response = await IngrediantService.getAllIngrediants();
                setAllIngredients(response.data);
            } catch (err) {
                console.error("❌ Error fetching ingredients:", err);
            }
        };
        fetchIngredients();
    }, []);

    const handleIngredientChange = (index, field, value) => {
        const updated = [...ingredients];
        updated[index][field] = value;
        setIngredients(updated);
    };

    const addIngredient = () => {
        setIngredients([...ingredients, { ingrediantId: "", quantity: 1, unit: "" }]);
    };

    const removeIngredient = (index) => {
        const updated = [...ingredients];
        updated.splice(index, 1);
        setIngredients(updated);
    };

    const handleImageUpload = async (file) => {
        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await axios.post("http://localhost:3008/recipes/upload", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setImageUrl(response.data.imageUrl);
        } catch (error) {
            console.error("❌ Image upload failed:", error.response?.data || error.message);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        handleImageUpload(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                userId,
                name,
                recipeDescription,
                difficulty,
                recipeCategory,
                ingredients,
                imageUrl,
            };
            await RecipeService.createRecipe(payload);
            alert(`✅ "${name}" shared successfully!`);
        } catch (error) {
            console.error("❌ Failed to share recipe:", error);
            alert("Failed to share recipe.");
        }
    };

    return (
       <div 
                   className="relative w-full min-h-screen p-10 bg-cover bg-center bg-no-repeat overflow-hidden"
                   style={{
                       minHeight: "100vh",
                       width: "100%",
                       backgroundImage: `url(${FoodBowl})`,
                       backgroundSize: "cover",
                       backgroundPosition: "center",
                       backgroundRepeat: "no-repeat",
                       padding: "20px"
                   }}
               >
            <h2 className="text-4xl font-bold mb-10"> Share Your Recipe</h2>
            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                        className="w-full px-5 py-4 border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all duration-200 mx-5"
                        placeholder="Recipe Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    
                    
                    <input
                        className="w-full px-5 py-4 border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all duration-200 mx-5"
                        placeholder="Category"
                        value={recipeCategory}
                        onChange={(e) => setRecipeCategory(e.target.value)}
                        required
                    />
                 

                <input
                    className="w-full px-5 py-4 border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all duration-200 mx-5 "
                    type="number"
                    min="1"
                    max="5"
                    value={difficulty}
                    onChange={(e) => setDifficulty(Number(e.target.value))}
                    placeholder="Difficulty (1-5)"
                    required
                />
                 </div>

                {/*  Image Upload */}
                <div className="flex flex-col space-y-2">
                    <div>
                    <label style={{ fontWeight: "bold", color: "#333", marginBottom: "1px" }}>
                                               <br />
                                               Upload the image<br />
                                               of the recipe that you have made
                                               </label> </div>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mx-5"
                    />

                   <textarea
                    className="w-full px-5 py-4 border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all duration-200 mx-4"
                    placeholder="Description"
                    value={recipeDescription}
                    onChange={(e) => setRecipeDescription(e.target.value)}
                    required
                />
                </div>

                <div>
                    <h3 className="text-2xl font-semibold mb-4">🧂 Ingredients</h3>
                    <div className="space-y-4">
                        {ingredients.map((ingredient, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center"
                            >
                                <select
                                    className="p-2 border rounded-lg"
                                    value={ingredient.ingrediantId}
                                    onChange={(e) =>
                                        handleIngredientChange(index, "ingrediantId", Number(e.target.value))
                                    }
                                    required
                                >
                                    <option value="">Select Ingredient</option>
                                    {allIngredients.map((ing) => (
                                        <option key={ing.ingrediantId} value={ing.ingrediantId}>
                                            {ing.ingrediantName}
                                        </option>
                                    ))}
                                </select>
                                <input
                                    type="number"
                                    min="1"
                                    className="p-2 border rounded-lg"
                                    placeholder="Qty"
                                    value={ingredient.quantity}
                                    onChange={(e) =>
                                        handleIngredientChange(index, "quantity", Number(e.target.value))
                                    }
                                    required
                                />
                                <input
                                    className="p-2 border rounded-lg"
                                    placeholder="Unit"
                                    value={ingredient.unit}
                                    onChange={(e) =>
                                        handleIngredientChange(index, "unit", e.target.value)
                                    }
                                />
                                <Button
                                    type="button"
                                    className="solid"
                                    sx={{
                                      ml: "auto",
                                     fontWeight: 600,
                                       backgroundColor: "#4CAF50",
                                       '&:hover': {
                                       backgroundColor: "#45A049",
                                                               },
                                                                    }}
                                    onClick={() => removeIngredient(index)}
                                >
                                    Remove
                                </Button>
                            </div>
                        ))}
                    </div>

                    <Button
                        type="button"
                        className="solid"
                        onClick={addIngredient}
                        sx={{
                            ml: "auto",
                            fontWeight: 600,
                            backgroundColor: "#4CAF50",
                            '&:hover': {
                              backgroundColor: "#45A049",
                            },
                          }}
                    >
                        + Add Ingredient
                    </Button>
                </div>

                <Button
                    type="submit"
                       className="solid my-4"
                       sx={{
                        ml: "auto",
                        fontWeight: 600,
                        backgroundColor: "#4CAF50",
                        '&:hover': {
                          backgroundColor: "#45A049",
                        },
                      }}
                >
                    Share Recipe
                </Button>

            </form>
            </div>
    );
};

export default ShareRecipeForm 