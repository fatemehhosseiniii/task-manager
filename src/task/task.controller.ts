import { Controller, Get, Post, Body, Res, Patch, Param, Delete} from '@nestjs/common';
import { CreateTaskDto } from './create-task.dto';
import { TaskService } from './task.service';


@Controller('task')
export class TaskController {
    constructor(private taskService: TaskService) {}

    @Post()
    async create(@Body() createTaskDto: CreateTaskDto) {
      return await this.taskService.create(createTaskDto);
    }
  
    @Get()
    async findAll(@Res() res) {
      const tasks = await this.taskService.findAll();
      // تبدیل داده‌ها برای نمایش در تمپلت
      const tasksWithPriority = tasks
        .sort((a: any, b: any) => {
          const aPriority = Number(typeof a.toJSON === 'function' ? a.toJSON().priority : a.priority) ?? 0;
          const bPriority = Number(typeof b.toJSON === 'function' ? b.toJSON().priority : b.priority) ?? 0;
          return bPriority - aPriority;
        })
        .map((task: any) => {
          const plain = typeof task.toJSON === 'function' ? task.toJSON() : task;
          const priority = Number(plain.priority) ?? 0;
          const [priorityLevel, priorityLabel] = priority >= 3
            ? ['high', 'بالا']
          : priority >= 2
          ? ['medium', 'متوسط']
          : ['low', 'پایین'];
        return { ...plain, priorityLevel, priorityLabel };
      });
            return res.render('tasks', { tasks: tasksWithPriority });
    }

    @Patch(':id/status')
    async updateStatus(@Param('id') id: string) {
      const taskId = parseInt(id, 10);
      return await this.taskService.updateStatus(taskId, true);
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
      const taskId = parseInt(id, 10);
      await this.taskService.remove(taskId);
      return { message: 'Task deleted successfully' };
    }
}   
