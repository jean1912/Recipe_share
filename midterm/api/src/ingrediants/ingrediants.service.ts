import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from 'typeorm';
import { Ingrediants} from "./ingrediants.entity"
import { CreateIngrediantsDto } from "./dto/create-ingrediants.dto"
import { UpdateingrediantsDto } from "./dto/update-ingrediants.dto"; 

@Injectable()
export class IngrediantsService {
    constructor(
        @InjectRepository(Ingrediants)
        private readonly ingrediantsRepository: Repository<Ingrediants>,
    ) {}

    createIngrediants(CreateIngrediantsDto:CreateIngrediantsDto): Promise<Ingrediants>{
        const ingrediants = new Ingrediants();
       ingrediants.ingrediantId =  CreateIngrediantsDto.ingrediantId;
        ingrediants.ingrediantName=  CreateIngrediantsDto.ingrediantName;
        ingrediants.ingrediantDescription =  CreateIngrediantsDto.ingrediantDescription;
        ingrediants.ingrediantCategory = CreateIngrediantsDto.ingrediantCategory;
       ingrediants.ingrediantPrice =  CreateIngrediantsDto.ingrediantPrice;
       ingrediants.addToList= CreateIngrediantsDto.addToList;

        return this.ingrediantsRepository.save(ingrediants);
    }

    async findAll(): Promise<Ingrediants[]> {
        console.log("Fetching all ingrediants from DB...");
        return this.ingrediantsRepository.find();
    }

    async findByIngrediantId(ingrediantId: number): Promise<Ingrediants|null> {
        return this.ingrediantsRepository.findOneBy({ ingrediantId: ingrediantId });
    }

    async findByCategory(ingrediantCategory: string): Promise<Ingrediants[]> {
        return this.ingrediantsRepository.findBy({ingrediantCategory : ingrediantCategory});
    }
    async findByIngrediantName(ingrediantName:string): Promise<Ingrediants|null>{
        return this.ingrediantsRepository.findOneBy({ingrediantName : ingrediantName});
    }

    async updateIngrediants(ingrediantId: number, UpdateingrediantsDto: UpdateingrediantsDto): Promise<Ingrediants> {
        const ingrediant = await this.ingrediantsRepository.findOneBy({ ingrediantId });
        if (!ingrediant) {
            throw new NotFoundException(`Product with barcode ${ingrediantId} not found`);
        }
        
        Object.assign(ingrediant, UpdateingrediantsDto); 
        return this.ingrediantsRepository.save(ingrediant);
    }


    async remove(ingrediantId: number): Promise<void> {
        await this.ingrediantsRepository.delete(ingrediantId);
    }

    async findAddedToList(): Promise<Ingrediants[]> {
        return this.ingrediantsRepository.find({
            where: { addToList: true }
        });
    }
    
}