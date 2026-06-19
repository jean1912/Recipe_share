import { useState, useMemo, useEffect } from "react";
import { useRecipes } from "../../context/RecipeContext";
import RecipeService from "../../services/RecipeService";
import Back from "../../assets/Recipe-back.jpg";

import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import AspectRatio from '@mui/joy/AspectRatio';

const RecipeList = () => {
  const { recipes, setRecipes } = useRecipes();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [category, setCategory] = useState("All");
  const [allCategories, setAllCategories] = useState([]);

  useEffect(() => {
    if (Array.isArray(recipes)) {
      const uniqueCategories = [...new Set(recipes.map((r) => r.recipeCategory))];
      setAllCategories(["All", ...uniqueCategories]);
    }
  }, [recipes]);

  const filtered = useMemo(() => {
    let list = Array.isArray(recipes) ? recipes : [];
    if (category !== "All") {
      list = list.filter((r) => r.recipeCategory === category);
    }
    return list.filter((r) =>
      r.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [recipes, search, category]);

  const toggleSelected = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const handleAddToFavorites = async (id) => {
    const updated = recipes.map((item) =>
      item.recipeId === id ? { ...item, addToFavorites: true } : item
    );
    setRecipes(updated);
    try {
      await RecipeService.updateRecipe(id, { addToFavorites: true });
    } catch (error) {
      console.error("❌ Failed to update addToFavorites:", error);
    }
  };

  const handleCategoryChange = async (e) => {
    const selected = e.target.value;
    setCategory(selected);

    try {
      if (selected === "All") {
        const all = await RecipeService.getAllRecipes();
        setRecipes(all.data);
      } else {
        const response = await RecipeService.getRecipesByCategory(selected);
        setRecipes(response.data);
      }
    } catch (error) {
      console.error("❌ Failed to fetch by category:", error);
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url(${Back})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <div className="container py-3">
        <div className="d-flex flex-column gap-2 mb-3">
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control"
          />
          <select
            className="form-select"
            value={category}
            onChange={handleCategoryChange}
          >
            {allCategories.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {filtered.map((recipe) => (
            <div key={recipe.recipeId} className="col">
              <Card
                variant="outlined"
                sx={{ width: "100%", cursor: "pointer" }}
                onClick={() => toggleSelected(recipe.recipeId)}
              >
                <div>
                  <Typography level="title-lg">{recipe.name}</Typography>
                  <Typography level="body-sm">
                    {recipe.recipeCategory ?? "No category"}
                  </Typography>
                </div>
                <AspectRatio minHeight="120px" maxHeight="200px">
                  <img
                    src={recipe.imageUrl || "https://source.unsplash.com/400x300/?food,dish"}
                    loading="lazy"
                    alt={recipe.name}
                  />
                </AspectRatio>

                <CardContent orientation="horizontal">
                  <div>
                    <Typography level="body-xs">Difficulty</Typography>
                    <Typography fontWeight="lg">{recipe.difficulty}</Typography>
                  </div>
                  <Button
                    variant="solid"
                    size="md"
                    sx={{
                      ml: "auto",
                      fontWeight: 600,
                      backgroundColor: "#4CAF50",
                      '&:hover': {
                        backgroundColor: "#45A049",
                      },
                    }}
                  >
                    show
                  </Button>
                </CardContent>

                {selectedId === recipe.recipeId && (
                  <div className="mt-2">
                    <Typography level="body-sm">
                      <strong>👤 Created by:</strong> {recipe.user?.username ?? "Unknown"}
                    </Typography>
                    <Typography level="body-sm">
                      <strong>📄 Description:</strong> {recipe.recipeDescription ?? "N/A"}
                    </Typography>
                    <Typography level="body-sm"><strong>🧂 Ingredients:</strong></Typography>
                    <ul className="ps-3">
                      {recipe.recipeIngredients?.map((ri, i) => (
                        <li key={i}>
                          {ri.ingrediant?.ingrediantName ?? "Unknown"} – {ri.quantity} {ri.unit}
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => handleAddToFavorites(recipe.recipeId)}
                      color={recipe.addToFavorites ? "success" : "neutral"}
                      variant="solid"
                      className="mt-2"
                      disabled={recipe.addToFavorites}
                    >
                      {recipe.addToFavorites ? "✓ Added to favourites" : "Add to favourites"}
                    </Button>
                  </div>
                )}
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipeList;
