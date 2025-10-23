import { Injectable } from '@nestjs/common';
import { User } from './entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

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
}
