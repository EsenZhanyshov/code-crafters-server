import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Video } from './entity/video.entity';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class VideoService {
  constructor(
    @InjectRepository(Video)
    private readonly videoRepository: Repository<Video>,
  ) {}

  async saveVideoMetadata(filename: string, filepath: string): Promise<Video> {
    const video = this.videoRepository.create({ filename, filepath });
    return await this.videoRepository.save(video);
  }

  async getOneVideo(id: number): Promise<Video> {
    const video = await this.videoRepository.findOne({ where: { id } });
    if (!video) {
      throw new NotFoundException('видео не найдено');
    }
    return video;
  }
}
