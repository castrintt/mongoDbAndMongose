import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductModule } from './product/product.module';

export const MONGO_URI = 'mongodb://localhost:27017';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/nest-mongodb'),
    ProductModule
  ],
})
export class AppModule { }
