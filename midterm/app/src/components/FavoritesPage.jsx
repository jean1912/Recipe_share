import React, { useEffect, useState } from "react";
import {
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Box,
  Divider,
  Button,
} from "@mui/material";
import axios from "axios";
import RecipeService from "../services/RecipeService";
import IngrediantService from "../services/IngrediantService";
import Chef from "../assets/chef.jpg";

const FavoritesPage = () => {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [addedIngrediants, setAddedIngrediants] = useState([]);

  useEffect(() => {
    fetchFavorites();
    fetchIngrediants();
  }, []);


  const fetchFavorites = async () => {
    try {
      const response = await RecipeService.getFavoriteRecipes();
      setFavoriteRecipes(response.data);
    } catch (error) {
      console.error("❌ Error fetching favorite recipes:", error);
    }
  };

  const fetchIngrediants = async () => {
    try {
      const response = await IngrediantService.getAddedIngrediants();
      setAddedIngrediants(response.data);
    } catch (error) {
      console.error("❌ Error fetching shopping list ingredients:", error);
    }
  };

  const handleRemoveFromFavorites = async (recipeId) => {
    try {
      await RecipeService.updateRecipe(recipeId, { addToFavorites: false });
      setFavoriteRecipes((prev) =>
        prev.filter((recipe) => recipe.recipeId !== recipeId)
      );
    } catch (error) {
      console.error("❌ Failed to remove from favorites:", error);
    }
  };

  const handleRemoveFromShoppingList = async (ingrediantId) => {
    try {
      await IngrediantService.updateIngrediant(ingrediantId, {
        addToList: false,
      });
      setAddedIngrediants((prev) =>
        prev.filter((ing) => ing.ingrediantId !== ingrediantId)
      );
    } catch (error) {
      console.error("❌ Failed to remove from shopping list:", error);
    }
  };

  const handleEnhanceRecipe = async (recipe) => {
    const prompt = `Enhance the following recipe description based on its ingredients and make it sound delicious and creative:\n\nDescription: ${recipe.recipeDescription}\n\nIngredients:\n${recipe.recipeIngredients
      .map(
        (item) =>
          `- ${item.ingrediant?.ingrediantName}: ${item.quantity} ${item.unit}`
      )
      .join("\n")}`;

    try {
      const response = await axios.post("http://localhost:3008/gptEnhance/enhance", {
        prompt,
      });
      const enhancedDescription = response.data.enhanced;

      if (enhancedDescription) {
        setFavoriteRecipes((prev) =>
          prev.map((r) =>
            r.recipeId === recipe.recipeId
              ? { ...r, recipeDescription: enhancedDescription }
              : r
          )
        );
      }
    } catch (error) {
      console.error("❌ Failed to enhance recipe:", error);
    }
  };

  return (
    <Box display="flex" p={4}>
      <Box flex={1} pr={4}>
        <Grid container spacing={4}>
  
          <Grid item xs={12} md={6}>
           
            <Typography variant="h5" gutterBottom>
              Favorite Recipes
            </Typography>
            {favoriteRecipes.length === 0 ? (
              <Typography>No favorite recipes yet.</Typography>
            ) : (
              favoriteRecipes.map((recipe) => (
                <Card key={recipe.recipeId} sx={{ mb: 3 }}>
                  {recipe.imageUrl && (
                    <CardMedia
                      component="img"
                      height="160"
                      image={recipe.imageUrl}
                      alt={recipe.name}
                    />
                  )}
                  <CardContent>
                    <Typography variant="h6">{recipe.name}</Typography>
                    <Typography variant="subtitle2" color="text.secondary">
                      by {recipe.user?.username || "Unknown"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {recipe.recipeDescription}
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                    <Typography variant="body2" fontWeight={600}>
                      Ingredients:
                    </Typography>
                    <ul>
                      {recipe.recipeIngredients?.map((item, idx) => (
                        <li key={idx}>
                          {item.ingrediant?.ingrediantName}: {item.quantity}{" "}
                          {item.unit}
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => handleRemoveFromFavorites(recipe.recipeId)}
                      variant="contained"
                      color="error"
                      sx={{ mt: 2, mr: 1 }}
                    >
                      Remove from Favorites
                    </Button>
                    <Button
                      onClick={() => handleEnhanceRecipe(recipe)}
                      variant="contained"
                      color="primary"
                      sx={{ mt: 2 }}
                    >
                      Enhance Recipe
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </Grid>
        </Grid>
      </Box>

      <Box width="300px" flexShrink={0}>
        <Grid container spacing={4}>
          <Grid item xs={12}>
            <Typography variant="h5" gutterBottom>
              Shopping List
            </Typography>
            {addedIngrediants.length === 0 ? (
              <Typography>No ingredients in your shopping list.</Typography>
            ) : (
              addedIngrediants.map((ing, idx) => (
                <Card key={idx} sx={{ mb: 3 }}>
                  <CardContent>
                    <Typography variant="h6">{ing.ingrediantName}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {ing.ingrediantDescription}
                    </Typography>
                    <Typography variant="body2">
                      Price: ${ing.ingrediantPrice}
                    </Typography>
                    <Button
                      onClick={() =>
                        handleRemoveFromShoppingList(ing.ingrediantId)
                      }
                      variant="contained"
                      color="error"
                      sx={{ mt: 2 }}
                    >
                      Remove from List
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </Grid>
        </Grid>
      </Box>

      <Box width="200px" flexShrink={0} ml={2}>
        <img
          src={Chef}
          alt="Chef"
          style={{
            width: "220%",
            height: "auto",
            borderRadius: "15px",
            objectFit: "cover",
          }}
        />
      </Box>
    </Box>
  );
};

export default FavoritesPage;
