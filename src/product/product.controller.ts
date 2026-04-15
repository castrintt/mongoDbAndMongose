import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Query
} from '@nestjs/common';
import { ProductSchemaModel } from './product.schema';
import { ProductService } from './product.service';
import { CreateProductDto, UpdateProductDto } from './product.dto';


@Controller('product')
export class ProductController {

  constructor(private readonly productService: ProductService) { }

  @Post('create')
  create(@Body() product: CreateProductDto) {
    return this.productService.create(product);
  }

  @Get('all')
  findAll() {
    return this.productService.findAll();
  }

  @Get(':id')
  findOne(@Query('id') id: string) {
    return this.productService.findOne(id);
  }

  @Put('update')
  update(@Query('id') id: string, @Body() product: UpdateProductDto) {
    return this.productService.update(id, product);
  }

  @Delete()
  delete(@Query('id') id: string) {
    return this.productService.delete(id);
  }

}
