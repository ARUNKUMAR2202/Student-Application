import{
    Body, Controller, Get, Param, Post, Patch, Delete
} from '@nestjs/common';  
import { TeachersService } from './teachers.service';
import { CreateTeacherDto } from './dto/teacher.dto';

   
@Controller('teachers')
export class TeachersController {
    constructor(private readonly teachersService: TeachersService) {}

    @Post()
    async create(@Body() dto: CreateTeacherDto) {
        return this.teachersService.create(dto);
    }

    @Get()
    async findAll() {
        return this.teachersService.findAll();
    }
    
    @Get(':id')
    async findOne(@Param('id') id: number) {
        return this.teachersService.findOne(+id);
    }

    @Patch(':id')
    async update(@Param('id') id: number, @Body() dto: CreateTeacherDto) {
        return this.teachersService.update(+id, dto);
    }   

    @Delete(':id')
    async remove(@Param('id') id: number) {
        return this.teachersService.remove(+id);
 
    }

}