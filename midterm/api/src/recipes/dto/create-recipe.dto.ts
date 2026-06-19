// src/recipe/dto/create-recipe.dto.ts
import { CreateRecipeIngredientDto } from '../../recipe-ingredient/dto/create-recipeIngredient.dto';

export class CreateRecipeDto {
  recipeId: number;
  userId: number;
  name: string;
  recipeDescription: string;
  difficulty: number;
  recipeCategory: string;
  ingredients: CreateRecipeIngredientDto[];
  imageUrl?: string | null;
}
