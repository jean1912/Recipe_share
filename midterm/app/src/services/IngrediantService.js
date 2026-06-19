import http from "../http-common";

// ✅ GET all ingrediants
const getAllIngrediants = () => {
    console.log("📡 Fetching all ingrediants");
    return http.get("/ingrediants");
};

// ✅ GET one ingrediant by ID
const getIngrediantById = (id) => {
    return http.get(`/ingrediants/id/${id}`);
};

// ✅ PUT (update) an ingrediant
const updateIngrediant = (id, updatedIngrediant) => {
    return http.put(`/ingrediants/${id}`, updatedIngrediant);
};

// ✅ GET by name (search query)
const getByIngrediantByName = (name) => {
    return http.get(`/ingrediants/name/${encodeURIComponent(name)}`);
};

// ✅ GET all ingrediants by category
const getIngrediantsByCategory = (category) => {
    return http.get(`/ingrediants/category/${encodeURIComponent(category)}`);
};
const getAddedIngrediants = () => {
    return http.get("/ingrediants/addToList");
};

// Debugging: Test if functions are properly defined


export default {
    getAllIngrediants,
    getIngrediantById,
    updateIngrediant,
    getByIngrediantByName,
    getIngrediantsByCategory,
    getAddedIngrediants
};