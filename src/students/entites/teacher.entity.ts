import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Course } from './course.entity';

@Entity()
export class Teacher {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;
   
  @Column()
  email: string;

  @JoinTable()
  @ManyToMany(() => Course, (course) => course.students, {
        cascade: true,
    })
    courses: Course[];
}

