import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { Organization } from './schemas/organization.schema';

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectModel(Organization.name)
    private readonly orgModel: Model<Organization>,
  ) {}

  async create(dto: CreateOrganizationDto) {
    try {
      const created = await this.orgModel.create({ name: dto.name });
      return created;
    } catch (err: any) {
      if (err?.code === 11000) {
        throw new ConflictException('Organization name already exists');
      }
      throw err;
    }
  }

  async findAll() {
    return this.orgModel.find().sort({ createdAt: -1 }).lean();
  }
}
