import { Module } from '@nestjs/common';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Task } from './models/task.model';
import { CheckList } from './models/checklist.model';

@Module({
  imports: [SequelizeModule.forFeature([Task, CheckList])],
  exports: [SequelizeModule],
  providers: [TaskService],
  controllers: [TaskController],
})
export class TaskModule {}
