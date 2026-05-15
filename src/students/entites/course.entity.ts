import { Column, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Student } from './student.entity';
import { join } from 'path';
import { Teacher } from './teacher.entity';

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @JoinTable()
  @ManyToMany(() => Student, (student) => student.courses)
  students: Student[];

  @JoinTable()
  @ManyToMany(() => Teacher, (teacher) => teacher.courses)
  teachers: Teacher[];
}

