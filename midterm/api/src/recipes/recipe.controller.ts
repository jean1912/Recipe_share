import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Put,
    UploadedFile,
    UseInterceptors,
  } from "@nestjs/common";
  import { FileInterceptor } from '@nestjs/platform-express';
  import { diskStorage } from 'multer';
  import { extname } from 'path';
  
  import { RecipeService } from "./recipe.service";
  import { Recipe } from "./recipe.entity";
  import { CreateRecipeDto } from "./dto/create-recipe.dto";
  import { UpdateRecipeDto } from "./dto/update-recipe.dto";
  
  @Controller('recipes') // base route: /recipes
  export class RecipeController {
    constructor(private readonly recipeService: RecipeService) {}
  
    // Create a new recipe
    @Post()
    create(@Body() createRecipeDTO: CreateRecipeDto): Promise<Recipe> {
      return this.recipeService.createRecipe(createRecipeDTO);
    }
  
    // Upload recipe image
    @Post('upload')
    @UseInterceptors(FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        }
      })
    }))
    uploadFile(@UploadedFile() file: Express.Multer.File) {
      const imageUrl = `http://localhost:3008/uploads/${file.filename}`;
      console.log("upload hit ✅"); // Add this line
      return { imageUrl };
    }
  
    // Get all recipes
    @Get()
    findAll(): Promise<Recipe[]> {
      return this.recipeService.findAll();
    }
    @Get('favorites')
    getFavorites() {
      return this.recipeService.getFavoriteRecipes();
    }
    // Get a recipe by its ID
    @Get(':id')
    findById(@Param('id', ParseIntPipe) recipeId: number): Promise<Recipe | null> {
      return this.recipeService.findById(recipeId);
    }
  
    // Get recipes by category
    @Get('category/:category')
    findByCategory(@Param('category') recipeCategory: string): Promise<Recipe[]> {
      return this.recipeService.findByCategory(recipeCategory);
    }
  
    // Update a recipe by its ID
    @Put(':id')
    update(
      @Param('id', ParseIntPipe) recipeId: number,
      @Body() updateRecipeDTO: UpdateRecipeDto,
    ): Promise<Recipe> {
      return this.recipeService.updateRecipe(recipeId, updateRecipeDTO);
    }
  
    // Delete a recipe by its ID
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) recipeId: number): Promise<void> {
      return this.recipeService.remove(recipeId);
    }
    // recipe.controller.ts



  }
  