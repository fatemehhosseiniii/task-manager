import { Module,NestModule,MiddlewareConsumer } from '@nestjs/common';
import { TaskModule } from './task/task.module';
import { LoggerMiddleware } from './logger.middleware';
import { SequelizeModule } from '@nestjs/sequelize';
import { Task } from './task/models/task.model';
import { CheckList } from './task/models/checklist.model';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '123',
      database: 'crm_nest',
      autoLoadModels: true,
      synchronize: true,
      models: [Task, CheckList],
    }),
    TaskModule,
  ],
})
export class AppModule implements NestModule {

  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('task');
  }

}
