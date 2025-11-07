import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { TopicService } from './topic.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { Role } from 'src/roles/const/constants';
import { Roles } from 'src/roles/decorators/roles.decorator';
import { CreatTopicDto } from './dto/create.topic.dto';
import { UpdateTopictDto } from './dto/update.topic.dto';

@Controller('topic')
export class TopicController {
  constructor(private readonly topicService: TopicService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  @Post()
  async createTopic(@Body() data: CreatTopicDto) {
    const topic = await this.topicService.createTopic(data);
    return topic;
  }

  @Get(':id')
  @Roles(Role.User)
  async getOneTopicF(@Param('id') id: string) {
    const topic = await this.topicService.getOneTpoic(parseInt(id));
    return topic;
  }

  @Get()
  @Roles(Role.User)
  async getTopics(@Param('id') subjectID: string) {
    const topics = await this.topicService.getTopics(parseInt(subjectID));
    return topics;
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  @Delete(':id')
  async deleteTopic(@Param('id') id: string) {
    const result = await this.topicService.deleteTopic(parseInt(id));
    return result;
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  @Patch(':id')
  async editTopic(@Param('id') id: string, @Body() newTopic: UpdateTopictDto) {
    const updatedTopic = await this.topicService.editTopic(
      parseInt(id),
      newTopic,
    );
    return updatedTopic;
  }
}
