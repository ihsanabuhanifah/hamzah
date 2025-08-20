import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';

@Controller('latihan')
export class LatihanContoller {
  //GET

  @Get()
  getLatihan() {
    return {
      msg: 'success',
      mtd: 'GET',
    };
  }

  //GET dengan Params

  @Get('detail/:id/siswa/:kelas')
  getDetail(@Param('id') id: string, @Param('kelas') kelas: string) {
    return {
      msg: 'success',
      mtd: 'GET',
      id: id,
      kelas: kelas,
    };
  }

  //GET dengan queryString

  @Get('list')
  getList(@Query() query: any) {
    return {
      msg: 'success',
      mtd: 'GET',
      query: query,
    };
  }

  // POST => untuk menyimpan/mengirimkan data

  @Post('create')
  createData(@Body() payload: any) {
    return {
      msg: 'success',
      mtd: 'POST',
      body: payload,
    };
  }

  //PUT

  //PATCH

  //DELETE
}
