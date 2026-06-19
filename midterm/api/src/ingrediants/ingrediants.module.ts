import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {IngrediantsService} from "./ingrediants.service";
import { Ingrediants} from "./ingrediants.entity"
import {IngrediantsController} from "./ingrediants.controller"

@Module({
    imports: [TypeOrmModule.forFeature([Ingrediants])],
    providers: [IngrediantsService],
    controllers: [IngrediantsController],
    exports: [IngrediantsService],
  })
  export class IngrediantsModule {}
  