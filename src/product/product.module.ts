import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductController } from './product.controller';
import { ProductSchemaModel, ProductSchemaSchema } from './product.schema';
import { ProductService } from './product.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ProductSchemaModel.name, schema: ProductSchemaSchema }])
  ],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule { }
