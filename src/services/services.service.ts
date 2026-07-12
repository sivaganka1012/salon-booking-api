import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto/update-service.dto';
@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
  ) {}

  async create(createServiceDto: CreateServiceDto): Promise<Service> {
    const service = this.serviceRepository.create(createServiceDto);
    return await this.serviceRepository.save(service);
  }

  async findAll(): Promise<Service[]> {
    return await this.serviceRepository.find();
  }
  async findOne(id: number): Promise<Service | null> {
  return await this.serviceRepository.findOne({
    where: { id },
  });
}

async update(
  id: number,
  updateServiceDto: UpdateServiceDto,
): Promise<Service | null> {
  await this.serviceRepository.update(id, updateServiceDto);
  return this.findOne(id);
}
async remove(id: number): Promise<void> {
  await this.serviceRepository.delete(id);
}
}