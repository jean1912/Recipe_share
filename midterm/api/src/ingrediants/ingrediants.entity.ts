import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { RecipeIngredient } from '../recipe-ingredient/recipe-ingredient.entity';

@Entity()
export class Ingrediants {
  @PrimaryColumn()
  ingrediantId: number;

  @Column()
  ingrediantName: string;

  @Column()
  ingrediantDescription: string;

  @Column()
  ingrediantCategory: string;

  @Column()
  ingrediantPrice: number;

  @Column({ default: false })
  addToList: boolean;

  @OneToMany(() => RecipeIngredient, ri => ri.ingrediant)
  recipeIngredients: RecipeIngredient[];
}
