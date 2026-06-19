import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from 'typeorm';
import { Recipe } from "./recipe.entity";
import { RecipeIngredient } from "../recipe-ingredient/recipe-ingredient.entity";
import { Ingrediants } from "../ingrediants/ingrediants.entity";
import { User } from "../users/user.entity";
import { CreateRecipeDto } from "./dto/create-recipe.dto";
import { UpdateRecipeDto } from "./dto/update-recipe.dto";

@Injectable()
export class RecipeService {
    constructor(
        @InjectRepository(Recipe)
        private readonly recipeRepository: Repository<Recipe>,

        @InjectRepository(RecipeIngredient)
        private readonly recipeIngredientRepository: Repository<RecipeIngredient>,

        @InjectRepository(Ingrediants)
        private readonly ingrediantsRepository: Repository<Ingrediants>,

        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    async createRecipe(createRecipeDto: CreateRecipeDto): Promise<Recipe> {
        const user = await this.userRepository.findOneBy({ id: createRecipeDto.userId });
        if (!user) {
            throw new NotFoundException(`User with ID ${createRecipeDto.userId} not found`);
        }
    
        const recipe = this.recipeRepository.create({
            name: createRecipeDto.name,
            recipeDescription: createRecipeDto.recipeDescription,
            difficulty: createRecipeDto.difficulty,
            recipeCategory: createRecipeDto.recipeCategory,
            user: user,
            imageUrl: createRecipeDto.imageUrl ?? undefined,
        });
    
        const savedRecipe = await this.recipeRepository.save(recipe); 
    
        for (const item of createRecipeDto.ingredients) {
            const ingrediant = await this.ingrediantsRepository.findOneBy({
                ingrediantId: item.ingrediantId,
            });
    
            if (!ingrediant) {
                throw new NotFoundException(`Ingrediant with ID ${item.ingrediantId} not found`);
            }
    
            const recipeIngredient = this.recipeIngredientRepository.create({
                recipe: savedRecipe, 
                ingrediant: ingrediant,
                quantity: item.quantity,
                unit: item.unit || "",
            });
    
            await this.recipeIngredientRepository.save(recipeIngredient);
        }
    
        return savedRecipe; 
    }
    

    //  Get all recipes (with user + ingredients)
    async findAll(): Promise<Recipe[]> {
        return this.recipeRepository.find({
            relations: ['user', 'recipeIngredients', 'recipeIngredients.ingrediant'],
        });
    }

    //  Get one recipe by ID
    async findById(recipeId: number): Promise<Recipe | null> {
        return this.recipeRepository.findOne({
            where: { recipeId },
            relations: ['user', 'recipeIngredients', 'recipeIngredients.ingrediant'],
        });
    }

    //  Get recipes by category
    async findByCategory(recipeCategory: string): Promise<Recipe[]> {
        return this.recipeRepository.find({
            where: { recipeCategory },
            relations: ['user', 'recipeIngredients', 'recipeIngredients.ingrediant'],
        });
    }

    //  Update a recipe
    async updateRecipe(recipeId: number, updateRecipeDto: UpdateRecipeDto): Promise<Recipe> {
        const recipe = await this.recipeRepository.findOneBy({ recipeId });
        if (!recipe) {
            throw new NotFoundException(`Recipe with ID ${recipeId} not found`);
        }

        Object.assign(recipe, updateRecipeDto);
        return this.recipeRepository.save(recipe);
    }

    //  Delete a recipe
    async remove(recipeId: number): Promise<void> {
        await this.recipeRepository.delete(recipeId);
    }

    async getFavoriteRecipes(): Promise<Recipe[]> {
        return this.recipeRepository.find({
          where: { addToFavorites: true },
          relations: ['user', 'recipeIngredients', 'recipeIngredients.ingrediant'],
        });
      }
    
}
