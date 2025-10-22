import React from 'react';
import { TaskType } from '../api/TasksCollection';

interface TaskProps {
  task: TaskType;
  onCheckboxClick: (task: TaskType) => void;
}

export const Task = ({ task, onCheckboxClick }: TaskProps) => {
  return (
    <li>
      <input
        type="checkbox"
        checked={!!task.isChecked}
        onClick={() => onCheckboxClick(task)}
        readOnly
      />
      <span>{task.text}</span>
    </li>
  );
};