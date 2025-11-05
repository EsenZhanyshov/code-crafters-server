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
import { SubjectService } from './subject.service';
import { CreateSubjectDto } from './dto/create.subject.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { Roles } from 'src/roles/decorators/roles.decorator';
import { Role } from 'src/roles/const/constants';
import { UpdateSubjectDto } from './dto/update.subject.dto';

@Controller('subject')
export class SubjectController {
  constructor(private readonly subjectService: SubjectService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  @Post()
  async createSubject(@Body() createSubjectDto: CreateSubjectDto) {
    const subject = await this.subjectService.createSubject(createSubjectDto);
    return subject;
  }

  @Get(':id')
  async getOneSubject(@Param('id') id: string) {
    const subject = await this.subjectService.getOneSubject(parseInt(id));
    return subject;
  }

  @Get()
  async getSubjects() {
    const subjects = await this.subjectService.getSubjects();
    return subjects;
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  @Delete(':id')
  async deleteSubject(@Param('id') id: string) {
    const result = await this.subjectService.deleteSubject(parseInt(id));
    return result;
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.Admin)
  @Patch(':id')
  async editSubject(
    @Param('id') id: string,
    @Body() newSubject: UpdateSubjectDto,
  ) {
    const updatedSubject = await this.subjectService.editSubject(
      parseInt(id),
      newSubject,
    );
    return updatedSubject;
  }
}
