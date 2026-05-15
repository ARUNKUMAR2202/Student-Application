import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentsModule } from './students/students.module';
import { TypeOrmModule } from '@nestjs/typeorm';   
import { TeachersModule } from './students/teachers.module';
import { APP_GUARD } from '@nestjs/core';
import { StudentGuard } from './students/student.guard';
import { LoggerMiddleware } from './students/logger.middleware';
import { MiddlewareConsumer, RequestMethod } from '@nestjs/common';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',

      password: 'pass123',
      database: 'postgres',
      autoLoadEntities: true, // models will be loaded automatically
      synchronize: true, // entities will be synced with db (not recommended in production)
    }),
    StudentsModule,
    TeachersModule,
  ],

  //here i Bind the guard globally.

  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_GUARD, useClass: StudentGuard },
  ],
})

export class AppModule {
  // here i apply the logger middleware to all routes under 'students'
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware) 
      .forRoutes({path: 'students', method: RequestMethod.ALL}); 
  }
}
