import { Entity, Column, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Recipe } from '../recipes/recipe.entity';
import { Ingrediants } from '../ingrediants/ingrediants.entity';


@Entity()
export class RecipeIngredient {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Recipe, recipe => recipe.recipeIngredients, { onDelete: 'CASCADE' })
  recipe: Recipe;

  @ManyToOne(() => Ingrediants, ingrediant => ingrediant.recipeIngredients, { onDelete: 'CASCADE' })
  ingrediant: Ingrediants;

  @Column()
  quantity: number;

  @Column({ nullable: true })
  unit: string; // e.g., 'grams', 'ml', 'pieces' make this to enum
}
