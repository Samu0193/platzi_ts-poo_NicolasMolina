import { IsEnum, IsNotEmpty, IsOptional, IsUrl, Length, validateOrReject } from 'class-validator'

import { AccessType, Category } from './../models/category.model';

export interface ICreatexCategoryDto extends Omit<Category, 'id'> { }
export class CreateCategoryDto implements ICreatexCategoryDto {

  @IsNotEmpty()
  @Length(4, 140)
  name!: string;

  slug!: string;

  @IsUrl()
  @IsNotEmpty()
  image!: string;

  @IsOptional()
  @IsEnum(AccessType)
  access!: AccessType;

  createdAt!: Date;
  updatedAt!: Date;
}

(async () => {

  try {

    const dto = new CreateCategoryDto();
    dto.name = 'asdasdasdasdasd';
    dto.image = 'https://api.escuelajs.co/api/v1/products';

    await validateOrReject(dto);

  } catch (error) {
    console.error(error);
  }

})();