import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecipeService } from './recipe.service';
import { Recipe } from './recipe.entity';
import { RecipeController } from './recipe.controller';
import { RecipeIngredient } from '../recipe-ingredient/recipe-ingredient.entity';
import { Ingrediants } from '../ingrediants/ingrediants.entity';
import { User } from '../users/user.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Recipe, RecipeIngredient, Ingrediants, User]),
    ],
    providers: [RecipeService],
    controllers: [RecipeController],
    exports: [RecipeService],
})
export class RecipeModule {}
