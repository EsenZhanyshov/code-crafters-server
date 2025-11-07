import { Topic } from 'src/topic/entity/topic.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Lesson {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Topic)
  @JoinColumn({ name: 'topicID' })
  topic: Topic;

  @Column()
  title: string;

  @Column()
  description: string;
}
