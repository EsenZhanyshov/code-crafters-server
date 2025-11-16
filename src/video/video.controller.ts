import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  Get,
  Param,
  Res,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { VideoService } from './video.service';
import type { Response } from 'express';
import path from 'path';

@Controller('video')
export class VideoController {
  constructor(private readonly videoService: VideoService) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('video', {
      storage: diskStorage({
        destination: './dist/uploads/videos',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const filename = `${file.fieldname}-${uniqueSuffix}.${file.originalname.split('.').pop()}`;
          cb(null, filename);
        },
      }),
    }),
  )
  async uploadVideo(@UploadedFile() file: Express.Multer.File) {
    const savedVideo = await this.videoService.saveVideoMetadata(
      file.filename,
      file.path,
    );

    return {
      message: 'Видео успешно загружено',
      path: savedVideo.id,
    };
  }

  @Get(':id')
  async getOneVideo(@Param('id') id: string, @Res() res: Response) {
    const video = await this.videoService.getOneVideo(parseInt(id));

    const directoryPath = path.resolve('./dist/uploads/videos');
    res.sendFile(video.filename, { root: directoryPath });
  }
}
