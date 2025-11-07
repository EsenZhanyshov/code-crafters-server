import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { LessonService } from './lesson.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { Roles } from 'src/roles/decorators/roles.decorator';
import { Role } from 'src/roles/const/constants';
import { CreateLessonDto } from './dto/create.lesson.dto';

@Controller('subject/lesson')
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  @Post()
  async createSubject(@Body() createLessonDto: CreateLessonDto) {
    const lesson = await this.lessonService.createLesson(createLessonDto);
    return lesson;
  }

  @Get(':id')
  async getLessons(@Param('id') subjectID: string) {
    const lessons = await this.lessonService.getLessons(parseInt(subjectID));
    return lessons;
  }
}
