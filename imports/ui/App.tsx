import React from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { Task } from './Task';
import { TasksCollection, TaskType } from '/imports/api/TasksCollection';
import { TaskForm } from './TaskForm';

const toggleChecked = async (task: TaskType) => {
  if (!task._id) return;
  await TasksCollection.updateAsync(task._id, {
    $set: { isChecked: !task.isChecked }
  });
};

const deleteTask = async (task: TaskType) => {
  if (!task._id) return;
  await TasksCollection.removeAsync(task._id);
};

export const App = () => {
  const tasks = useTracker(() => TasksCollection.find({}, { sort: { createdAt: -1 } }).fetch());

  return (
    <div>
      <h1>Welcome to Meteor!</h1>

      <TaskForm/>

      <ul>
        { tasks.map(task => <Task key={ task._id } task={ task } onCheckboxClick={toggleChecked} onDeleteClick={deleteTask} />) }
      </ul>
    </div>
  );
};