import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Put,
  } from "@nestjs/common";
  import { IngrediantsService } from "./ingrediants.service";
  import { Ingrediants } from "./ingrediants.entity";
  import { CreateIngrediantsDto } from "./dto/create-ingrediants.dto";
  import { UpdateingrediantsDto } from "./dto/update-ingrediants.dto";
  
  @Controller('ingrediants') // base route: /ingrediants
  export class IngrediantsController {
    constructor(private readonly ingrediantsService: IngrediantsService) {}
  
    @Post()
    create(@Body() createIngrediantsDTO: CreateIngrediantsDto): Promise<Ingrediants> {
      return this.ingrediantsService.createIngrediants(createIngrediantsDTO);
    }
  
    @Get()
    findAll(): Promise<Ingrediants[]> {
      return this.ingrediantsService.findAll();
    }
  
    @Get('id/:id')
    findByIngrediantId(
      @Param('id', ParseIntPipe) ingrediantId: number,
    ): Promise<Ingrediants | null> {
      return this.ingrediantsService.findByIngrediantId(ingrediantId);
    }
  
    @Get('category/:category')
    findByCategory(@Param('category') ingrediantCategory: string): Promise<Ingrediants[]> {
      return this.ingrediantsService.findByCategory(ingrediantCategory);
    }
  
    @Get('name/:name')
    findByName(@Param('name') ingrediantName: string): Promise<Ingrediants | null> {
      return this.ingrediantsService.findByIngrediantName(ingrediantName);
    }
  
    @Put(':id')
    update(
      @Param('id', ParseIntPipe) ingrediantId: number,
      @Body() UpdateingrediantsDTO: UpdateingrediantsDto,
    ): Promise<Ingrediants> {
      return this.ingrediantsService.updateIngrediants(ingrediantId, UpdateingrediantsDTO);
    }
  
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) ingrediantId: number): Promise<void> {
      return this.ingrediantsService.remove(ingrediantId);
    }

    @Get('addToList')
getAddedToList() {
    return this.ingrediantsService.findAddedToList();
}

  }
  