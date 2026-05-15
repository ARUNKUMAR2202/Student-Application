import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentsModule } from './students/students.module';
import { TypeOrmModule } from '@nestjs/typeorm';   
import { TeachersModule } from './students/teachers.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'postgres',

      password: 'pass123',
      database: 'myapp',
      autoLoadEntities: true, // models will be loaded automatically
      synchronize: true, // entities will be synced with db (not recommended in production)
    }),
    StudentsModule,
    TeachersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
