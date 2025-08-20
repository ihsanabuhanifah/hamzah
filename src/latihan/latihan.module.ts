import { Module } from '@nestjs/common';
import { LatihanContoller } from './latihan.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Latihan } from './latihan.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Latihan])],
  controllers: [LatihanContoller],
})
export class LatihanModule {}
{}