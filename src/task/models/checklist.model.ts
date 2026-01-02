import { Column, DataType, Model, Table, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Task } from './task.model';

@Table
export class CheckList extends Model<CheckList> {
    @Column({
        type: DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    })
    declare id: number;

    @Column({
        type: DataType.STRING(250),
        allowNull: false,
    })
    title: string;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    })
    is_checked: boolean;

    @ForeignKey(() => Task)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    taskId: number;

    @BelongsTo(() => Task)
    task: Task;
}