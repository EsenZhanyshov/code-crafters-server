import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user/entity/user.entity';
import { hashPassword, verifyPassword } from './helpers/password-hash';
import { JwtService } from '@nestjs/jwt';
import { Role } from 'src/roles/const/constants';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(userData: User): Promise<User | string> {
    const userExists = await this.usersRepository.findOne({
      where: [{ email: userData.email }, { phone: userData.phone }],
    });

    if (userExists) {
      return 'Пользователь с таким email или телефоном уже существует.';
    }

    const newUser = this.usersRepository.create({
      ...userData,
      roles: [Role.User],
    });
    newUser.password = await hashPassword(newUser.password);
    await this.usersRepository.save(newUser);

    return newUser;
  }

  async login(userData: {
    email?: string;
    phone?: string;
    password: string;
  }): Promise<User | string> {
    const user = await this.usersRepository.findOne({
      where: [{ email: userData.email }, { phone: userData.phone }],
    });

    if (!user) {
      return 'Неправильный логин или пароль.';
    }

    const isPasswordValid = await verifyPassword(
      userData.password,
      user.password,
    );
    if (!isPasswordValid) {
      return 'Неправильный логин или пароль.';
    }

    const payload = { name: user.name, id: user.id, roles: user.roles };

    return { ...user, accessToken: this.jwtService.sign(payload) };
  }
}
