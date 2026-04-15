import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductController } from './product.controller';
import { ProductSchemaModel, ProductSchemaSchema } from './product.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ProductSchemaModel.name, schema: ProductSchemaSchema }])
  ],
  controllers: [ProductController],
})
export class ProductModule { }
