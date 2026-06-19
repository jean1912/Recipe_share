import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { RecipeIngredient } from '../recipe-ingredient/recipe-ingredient.entity';

@Entity()
export class Recipe {
  @PrimaryGeneratedColumn()
  recipeId: number;

  @ManyToOne(() => User)
  user: User;

  @OneToMany(() => RecipeIngredient, ri => ri.recipe, { cascade: true })
  recipeIngredients: RecipeIngredient[];

  @Column()
  name: string;

  @Column()
  recipeDescription: string;

  @Column()
  difficulty: number;

  @Column()
  recipeCategory: string;

  @Column({ default: false })
  addToFavorites: boolean;

  @Column({ nullable: true })
imageUrl?: string;
}
