import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subject } from './entity/subject.entity';
import { CreateSubjectDto } from './dto/create.subject.dto';
import { UpdateSubjectDto } from './dto/update.subject.dto';

@Injectable()
export class SubjectService {
  constructor(
    @InjectRepository(Subject)
    private subjectRepository: Repository<Subject>,
  ) {}

  async createSubject(data: CreateSubjectDto): Promise<Subject | string> {
    const subject = await this.subjectRepository.save(data);
    return subject;
  }

  async getOneSubject(id: number): Promise<Subject | string> {
    const subject = await this.subjectRepository.findOne({
      where: { id },
    });

    if (!subject) {
      return 'Предмет не найден';
    }

    return subject;
  }

  async getSubjects(): Promise<Subject[] | string> {
    const subjects = await this.subjectRepository.find();
    return subjects;
  }

  async deleteSubject(id: number): Promise<string> {
    const result = await this.subjectRepository.delete(id);

    if (result.affected === 0) {
      return 'Предмет не найден или уже удалён';
    }
    return 'Предмет успешно удален';
  }

  async editSubject(
    id: number,
    newSubject: UpdateSubjectDto,
  ): Promise<Subject | string> {
    const updateResult = await this.subjectRepository.update(id, newSubject);

    if (updateResult.affected === 0) {
      return 'Предмет не найден';
    }

    const updatedSubject = await this.subjectRepository.findOne({
      where: { id },
    });
    if (!updatedSubject) {
      return 'Ошибка при получении обновлённого предмета';
    }

    return updatedSubject;
  }
}
