import 'dotenv/config';

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';

import { CartModule } from './cart/cart.module';
import { AuthModule } from './auth/auth.module';
import { OrderModule } from './order/order.module';
import { CartEntity } from './cart/models/carts';
import { CartItemEntity } from './cart/models/cart_items';
// import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    AuthModule,
    CartModule,
    OrderModule,
    // ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      // ssl:
      //   process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
      entities: [CartEntity, CartItemEntity],
      synchronize: true, // dev only
      // ssl: {
      //   rejectUnauthorized: false
      // }
    }),
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
