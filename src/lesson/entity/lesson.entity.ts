import { Subject } from 'src/subject/entity/subject.entity';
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

  @ManyToOne(() => Subject)
  @JoinColumn({ name: 'subjectID' })
  subject: Subject;

  @Column()
  title: string;

  @Column()
  description: string;
}
