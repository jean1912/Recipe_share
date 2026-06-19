import { PartialType } from '@nestjs/mapped-types';
import { CreateIngrediantsDto } from './create-ingrediants.dto';

export class UpdateingrediantsDto extends PartialType(CreateIngrediantsDto) {}
