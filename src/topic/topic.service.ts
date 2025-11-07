import { Injectable } from '@nestjs/common';
import { Topic } from './entity/topic.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatTopicDto } from './dto/create.topic.dto';
import { UpdateTopictDto } from './dto/update.topic.dto';
import { Subject } from 'src/subject/entity/subject.entity';

@Injectable()
export class TopicService {
  constructor(
    @InjectRepository(Topic)
    private topicRepository: Repository<Topic>,
  ) {}

  async createTopic(data: CreatTopicDto): Promise<Topic | string> {
    const topic = await this.topicRepository.save(data);
    return topic;
  }

  async getOneTpoic(id: number): Promise<Topic | string> {
    const topic = await this.topicRepository.findOne({
      where: { id },
    });

    if (!topic) {
      return 'Предмет не найден';
    }

    return topic;
  }

  async getTopics(subjectID: number): Promise<Subject[] | string> {
    const lessons = await this.topicRepository.find({
      where: { subject: { id: subjectID } },
    });

    return lessons;
  }

  async deleteTopic(id: number): Promise<string> {
    const result = await this.topicRepository.delete(id);

    if (result.affected === 0) {
      return 'Предмет не найден или уже удалён';
    }
    return 'Предмет успешно удален';
  }

  async editTopic(
    id: number,
    newTopic: UpdateTopictDto,
  ): Promise<Topic | string> {
    const updateResult = await this.topicRepository.update(id, newTopic);

    if (updateResult.affected === 0) {
      return 'Предмет не найден';
    }

    const updatedTopic = await this.topicRepository.findOne({
      where: { id },
    });
    if (!updatedTopic) {
      return 'Ошибка при получении обновлённого предмета';
    }

    return updatedTopic;
  }
}
