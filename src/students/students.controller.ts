import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';
import { ForbiddenExceptionFilter } from './forbidden-exception.filter';
import { UseFilters, ForbiddenException } from '@nestjs/common';
import { StudentGuard } from './student.guard';
import { AppService } from '../app.service';
import { TimingInterceptor } from './timing.interceptor';



@Controller('students')
export class StudentsController {
  constructor(
    private readonly studentsService: StudentsService,
    private readonly appService: AppService,
  ) {}

  @Post()
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentsService.create(createStudentDto);
  }

  @Get()
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    console.log(paginationQuery);
    console.log(typeof paginationQuery.limit);
    // const { limit, offset } = paginationQuery;
    return this.studentsService.findAll(paginationQuery);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    console.log(typeof id);
    return this.studentsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStudentDto: UpdateStudentDto) {
    return this.studentsService.update(+id, updateStudentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentsService.remove(+id);
  }

  //  endpoint to demonstrate the ForbiddenExceptionFilter
  @Get('restricted')
  @UseFilters(ForbiddenExceptionFilter)
  getRestrictedResource() {
    throw new ForbiddenException();
  }

  // endpoint to demonstrate the StudentGuard
  @Get('guarded')
  @UseGuards(StudentGuard)
  getGuardedResource() {
    return { message: 'Access granted to guarded resource' };
  }

  // Use inline on a param
  @Get('name/:name')
  getStudent(@Param('name') name: string): string {
    return this.appService.getStudent(name);
  }

  @Get('timed')
  @UseInterceptors(TimingInterceptor)
  findAllWithTiming() {
    return { students: ['kumar', 'arun'] };
  }
}
