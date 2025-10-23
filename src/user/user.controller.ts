import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';
// import { AuthGuard } from '@nestjs/passport';
import { Roles } from 'src/roles/decorators/roles.decorator';
import { Role } from 'src/roles/const/constants';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // @UseGuards(AuthGuard('jwt'))
  @Roles(Role.User)
  @Get('me/:id')
  async getUser(@Param('id') id: string) {
    const user = await this.userService.getProfile(parseInt(id));
    return user;
  }
}
