import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Lesson } from './entity/lesson.entity';
import { Repository } from 'typeorm';
import { CreateLessonDto } from './dto/create.lesson.dto';

@Injectable()
export class LessonService {
  constructor(
    @InjectRepository(Lesson)
    private lessonRepository: Repository<Lesson>,
  ) {}

  async createLesson(data: CreateLessonDto): Promise<Lesson | string> {
    const lesson = await this.lessonRepository.save(data);
    return lesson;
  }

  async getLessons(subjectID: number): Promise<Lesson[] | string> {
    const lessons = await this.lessonRepository.find({
      where: { subject: { id: subjectID } },
    });

    return lessons;
  }
}
