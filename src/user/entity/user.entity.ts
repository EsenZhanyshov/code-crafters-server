import { Role } from 'src/roles/const/constants';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column()
  password: string;

  accessToken?: string;

  @Column('simple-array', { nullable: false })
  roles: Role[];
}
