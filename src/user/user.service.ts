import { Injectable } from '@nestjs/common';
import { User } from './entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from 'src/roles/const/constants';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async getProfile(id: number): Promise<User | string> {
    const user = await this.usersRepository.findOne({
      where: { id },
    });

    if (!user) {
      return 'Пользователь не найден.';
    }

    return user;
  }

  async createAdmin(id: number): Promise<User | string> {
    const admin = await this.usersRepository.findOne({
      where: { id },
    });

    if (!admin) {
      return 'Пользователь не найден.1';
    }

    if (admin.roles.includes(Role.Admin)) {
      return 'Пользователь является админом';
    } else {
      admin.roles.push(Role.Admin);
      await this.usersRepository.save(admin);
      return admin;
    }
  }
}
