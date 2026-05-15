import {Module} from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Teacher } from './entites/teacher.entity';
import { TeachersController } from './teachers.controller';
import { TeachersService } from './teachers.service';
import { Course } from './entites/course.entity';       

@Module({
    imports: [TypeOrmModule.forFeature([Teacher, Course])],
    controllers: [TeachersController],      


    providers: [TeachersService],
})
export class TeachersModule {}
