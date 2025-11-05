import { Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { Roles } from 'src/roles/decorators/roles.decorator';
import { Role } from 'src/roles/const/constants';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/roles/guards/roles.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.User)
  @Get('me/:id')
  async getUser(@Param('id') id: string) {
    const user = await this.userService.getProfile(parseInt(id));
    return user;
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  @Post('admin/:id')
  async createAdmin(@Param('id') id: string) {
    const admin = await this.userService.createAdmin(parseInt(id));
    return admin;
  }
}
