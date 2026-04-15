import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto, UpdateProductDto } from './product.dto';
import { ProductSchemaModel } from './product.schema';


@Injectable()
export class ProductService {
  constructor(
    @InjectModel(ProductSchemaModel.name) private productModel: Model<ProductSchemaModel>
  ) { }

  create(product: CreateProductDto) {
    return new this.productModel(product).save();
  }

  findAll() {
    return this.productModel.find();
  }

  findOne(id: string) {
    return this.productModel.findById(id);
  }

  update(id: string, product: UpdateProductDto) {
    return this.productModel.findByIdAndUpdate(id, product);
  }

  delete(id: string) {
    return this.productModel.findByIdAndDelete(id);
  }

}
