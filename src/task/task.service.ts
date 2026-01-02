import { Injectable } from '@nestjs/common';
import { Task } from './interfaces/task.interface';
import { InjectModel } from '@nestjs/sequelize';
import { Task as TaskModel } from './models/task.model';

@Injectable()
export class TaskService {
  constructor(
    @InjectModel(TaskModel)
    private taskRepository: typeof TaskModel,
  ) { }

  async create(task: Task): Promise<TaskModel> {
    return await this.taskRepository.create(task as any);
  }

  async findAll(): Promise<TaskModel[]> {
    return await this.taskRepository.findAll();
  }

  async findOne(id: number): Promise<TaskModel | null> {
    return await this.taskRepository.findByPk(id);
  }

  async remove(id: number): Promise<void> {
    await this.taskRepository.destroy({ where: { id } });
  }

  async updateStatus(id: number, status: boolean): Promise<TaskModel | null> {
    const task = await this.taskRepository.findByPk(id);
    if (!task) {
      return null;
    }
    await this.taskRepository.update({status: status}, { where: { id } });
    return task;
  }
}