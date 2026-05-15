import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, UpdateDateColumn } from "typeorm";
import { CreateTeacherDto } from "./dto/teacher.dto";
import { Teacher } from "./entites/teacher.entity"; 
import { Course } from "./entites/course.entity";
import { async } from "rxjs";

@Injectable()
export class TeachersService {
    constructor(
        @InjectRepository(Teacher)
        private readonly teacherRepository: Repository<Teacher>,
        @InjectRepository(Course)
        private readonly courseRepository: Repository<Course>,
    ) {}

    async create(dto: CreateTeacherDto) {
        const courses = await Promise.all(
            dto.courses.map(({ name }) =>
                this.preloadCourseByName(name),
            ),
        );
        const teacher = this.teacherRepository.create({
            ...dto,
            courses,
        });
        return this.teacherRepository.save(teacher);
    }
    preloadCourseByName(name: string): any {
        throw new Error("Method not implemented.");
    }

    async findAll(): Promise<Teacher[]> {
        return this.teacherRepository.find({
            relations: {
                courses: true,
            },
        });
    }
    
    async findOne(id: number): Promise<Teacher> {
        const teacher = await this.teacherRepository.findOne({
            where: {
                id: id,
            },
            relations: {
                courses: true,
            },
        });
        if (!teacher) {
            throw new NotFoundException(`Teacher with id ${id} does not exist`);
        }
        return teacher;
    }

    async update(id: number, dto: CreateTeacherDto) {
            const courses = await Promise.all(
                dto.courses.map(({ name }) =>
                    this.preloadCourseByName(name),
                ),
            );
            const teacher = await this.teacherRepository.findOne({
                where: {
                    id: id,
                },
                relations: {
                    courses: true,
                },
            });
            if (!teacher) {
                throw new NotFoundException(`Teacher with id ${id} does not exist`);
            }
            Object.assign(teacher, {
                ...dto,
                courses,
            });
            return this.teacherRepository.save(teacher);
        }           
    async remove(id: number) {
        const teacher = await this.findOne(id);
        return this.teacherRepository.remove(teacher);      
        
    }
    
}
