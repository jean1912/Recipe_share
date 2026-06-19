import http from "../http-common";

// ✅ GET all recipes
const getAllRecipes = () => {
    console.log("📡 Fetching all recipes");
    return http.get("/recipes");
};

// ✅ GET one recipe by ID
const getRecipeById = (id) => {
    return http.get(`/recipes/id/${id}`);
};

// ✅ PUT (update) a recipe
const updateRecipe = (id, updatedRecipe) => {
    return http.put(`/recipes/${id}`, updatedRecipe);
};

// ✅ POST (create) a recipe
const createRecipe = (newRecipe) => {
    return http.post("/recipes", newRecipe);
};

// ✅ DELETE a recipe
const deleteRecipe = (id) => {
    return http.delete(`/recipes/${id}`);
};

// ✅ GET by name (search query)
const getRecipeByName = (name) => {
    return http.get(`/recipes/name/${encodeURIComponent(name)}`);
};

// ✅ GET all recipes by category
const getRecipesByCategory = (category) => {
    return http.get(`/recipes/category/${encodeURIComponent(category)}`);
};

// ✅ GET all favorite recipes
const getFavoriteRecipes = () => {
    return http.get("/recipes/favorites");
};

export default {
    getAllRecipes,
    getRecipeById,
    updateRecipe,
    createRecipe,
    deleteRecipe,
    getRecipeByName,
    getRecipesByCategory,
    getFavoriteRecipes
};
