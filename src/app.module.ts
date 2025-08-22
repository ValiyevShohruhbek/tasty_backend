import { Module } from '@nestjs/common';
import { CoreModule } from './core/core.module';
import { AuthModule } from './modules/auth/auth.module';
import { FoodsModule } from './modules/foods/foods.module';
import { DiscountModule } from './modules/discount/discount.module';


@Module({
  imports: [CoreModule, AuthModule, FoodsModule, DiscountModule, ],
  controllers: [],
  providers: [],
})
export class AppModule { }
