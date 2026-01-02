import { Controller, Get, Res, Post, Body, HttpCode, Header, Redirect, Param,Query, HttpStatus } from '@nestjs/common';
import { CreateTaskDto } from './create-task.dto';
import { TaskService } from './task.service';
import { Task } from './interfaces/task.interface';


@Controller('task')
export class TaskController {
    constructor(private taskService: TaskService) {}

    @Post()
    async create(@Body() createTaskDto: CreateTaskDto) {
      return await this.taskService.create(createTaskDto);
    }
  
    @Get()
    async findAll(): Promise<Task[]> {
      return this.taskService.findAll();
    }
}   
