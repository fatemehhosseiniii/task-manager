import { Column, DataType, Model, Table, HasMany } from 'sequelize-typescript';
import { CheckList } from './checklist.model';

@Table
export class Task extends Model<Task> {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    declare id: number;

    @Column({
        type: DataType.STRING(80),
        allowNull: false,
    })
    title: string;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    priority: number;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
    })
    body: string;

    @Column({
        type: DataType.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    })
    status: boolean;

    @HasMany(() => CheckList)
    checkLists: CheckList[];
}