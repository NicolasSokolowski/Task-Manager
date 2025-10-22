import { Mongo } from 'meteor/mongo';

export interface TaskType {
  _id?: string;
  text: string;
  isChecked?: boolean;
  userId: string;
  createdAt?: Date;
}

export const TasksCollection = new Mongo.Collection<TaskType>('tasks');