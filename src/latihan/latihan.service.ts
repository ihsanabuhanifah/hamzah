import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Latihan } from './latihan.entity';
import { Like, Repository } from 'typeorm';

@Injectable()
export class LatihanService {
  constructor(
    @InjectRepository(Latihan)
    private readonly latihanRepository: Repository<Latihan>,
  ) {}

  async deleteLatihan(id: number): Promise<any> {
    const res = await this.latihanRepository.delete(id);

    if (!res.affected) {
      throw new NotFoundException(`Produk dengan id ${id} tidak ditemukan`);
    }

    return {
      status: 'Success',
      message: 'DELETE berhasil',
      data: res,
    };
  }

  async updateLatihan(id: number, payload: any): Promise<any> {
    const update = await this.latihanRepository.update(
      {
        id: id,
      },
      {
        ...payload,
        updated_at: new Date(),
      },
    );

    const detail = await this.latihanRepository.findOne({
      where: {
        id,
      },
    });

    return {
      status: 'Success',
      message: 'update berhasil',
      data: detail,
    };
  }

  async getDetail(id: number): Promise<any> {
    //query ke database dengan mthode findone
    const res = await this.latihanRepository.findOne({
      where: {
        id: id,
      },
    });

    // cek apakah data ditemukan , jika tidak maka berikan response not found

    if (!res) {
      throw new NotFoundException(`Produk dengan id ${id} tidak ditemukan`);
    }

    // jika ada ada, maka berikan response informasi data yang diminta

    return {
      status: 'Success',
      message: 'list',
      data: res,
    };

    //SELECT * FROM latihan WHERE id = 10
  }

  async getLatihan(query): Promise<any> {
    const { title, name, alamat, umur, keyword } = query;

    const filterQuery: any = {};
    const keywordQuery: any = [];

    if (keyword) {
      keywordQuery.push(
        {
          title: Like(`%${keyword}%`),
        },
        {
          name: Like(`%${keyword}%`),
        },
        {
          alamat: Like(`%${keyword}%`),
        },
      );
    }

    if (title) {
      filterQuery.title = Like(`%${title}%`);
    }

    if (name) {
      filterQuery.name = Like(`%${name}%`);
    }
    if (alamat) {
      filterQuery.alamat = Like(`%${alamat}%`);
    }

    if (umur) {
      filterQuery.umur = Like(`%${umur}%`);
    }

   

    const res = await this.latihanRepository.find({
      where: keyword ? keywordQuery : filterQuery,
    });

    return {
      status: 'Success',
      message: 'list',
      data: res,
    };
  }

  async createLatihan(payload: any): Promise<any> {
    try {
      const res = await this.latihanRepository.save({
        title: payload.title,
        name: payload.name,
        umur: payload.umur,
        alamat: payload.alamat,
      });

      return {
        status: 'Success',
        message: 'Berhasil menambakan',
        data: res,
      };
      //jika berhasil
    } catch (err) {
      throw new HttpException('Ada Kesalahan', HttpStatus.BAD_REQUEST);
      // jika da error
    }
  }

  async createBulkLatihan(payload: any): Promise<any> {
    try {
      let berhasil = 0;
      let gagal = 0;

      await Promise.all(
        payload.data.map(async (item) => {
          try {
            await this.latihanRepository.save(item);
            berhasil = berhasil + 1;
          } catch {
            gagal = gagal + 1;
          }
        }),
      );

      return {
        status: 'Success',
        message: `Data berhasil ditambahkan sebanyak ${berhasil}, dan gagal ${gagal}`,
      };
    } catch (err) {
      throw new HttpException('Ada Kesalahan', HttpStatus.BAD_REQUEST);
      // jika da error
    }
  }
}
