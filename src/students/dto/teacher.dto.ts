import { IsEmail, IsNotEmpty, IsObject, IsString, } from 'class-validator';
import { Course } from '../entites/course.entity';


export class CreateTeacherDto {
  @IsString() @IsNotEmpty()
  readonly name: string;

  @IsEmail()
  readonly email: string;

  @IsObject({ each: true })
  readonly courses: Course[];
}
