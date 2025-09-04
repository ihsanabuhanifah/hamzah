import { Module } from '@nestjs/common';
import { LatihanContoller } from './latihan.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Latihan } from './latihan.entity';
import { LatihanService } from './latihan.service';

@Module({
  imports: [TypeOrmModule.forFeature([Latihan])],
  controllers: [LatihanContoller],
  providers: [LatihanService],
})
export class LatihanModule {}
{}