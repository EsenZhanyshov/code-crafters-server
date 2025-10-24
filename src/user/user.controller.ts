import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { Roles } from 'src/roles/decorators/roles.decorator';
import { Role } from 'src/roles/const/constants';
import { AuthGuard } from '@nestjs/passport';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(AuthGuard('jwt'))
  @Roles(Role.User)
  @Get('me/:id')
  async getUser(@Param('id') id: string) {
    const user = await this.userService.getProfile(parseInt(id));
    return user;
  }
}
