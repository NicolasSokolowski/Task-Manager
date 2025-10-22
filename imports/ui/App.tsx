import React, { Fragment, useState } from 'react';
import { useSubscribe, useTracker } from 'meteor/react-meteor-data';
import { Task } from './Task';
import { TasksCollection, TaskType } from '/imports/api/TasksCollection';
import { TaskForm } from './TaskForm';
import { LoginForm } from './LoginForm';
import { Meteor } from 'meteor/meteor';


export const App = () => {
  const user = useTracker(() => Meteor.user());

  const handleToggleChecked = (task: TaskType) =>
    Meteor.callAsync("tasks.toggleChecked", task);

  const handleDelete = (task: TaskType) =>
    Meteor.callAsync("tasks.delete", { _id: task._id });

  const isLoading = useSubscribe("tasks");
  const [hideCompleted, setHideCompleted] = useState(false);

  const hideCompletedFilter = { isChecked: { $ne: true } };

  const tasks = useTracker(() => {
    if (!user) {
      return [];
    }

    return TasksCollection.find(
      hideCompleted ? hideCompletedFilter : {},
      {
        sort: { createdAt: -1 },
      }
    ).fetch();
  });

  const pendingTasksCount = useTracker(() => {
    if (!user) {
        return 0;
      }
    TasksCollection.find(hideCompletedFilter).count()
  });

  const pendingTasksTitle = `${
    pendingTasksCount ? ` (${pendingTasksCount})` : ''
  }`;

  if (isLoading()) {
    return <div>Loading...</div>;
  }


  return (
    <div className="app">
      <header>
        <div className="app-bar">
          <div className="app-header">
            <h1>
              TODO list
              {pendingTasksTitle}
            </h1>
          </div>
        </div>
      </header>

      <div className="main">
        {user ? (
          <Fragment>
            <TaskForm />

            <div className="filter">
              <button onClick={() => setHideCompleted(!hideCompleted)}>
                {hideCompleted ? 'Show All' : 'Hide Completed'}
              </button>
            </div>

            <ul className="tasks">
              {tasks.map(task => (
                <Task
                  key={task._id}
                  task={task}
                  onCheckboxClick={handleToggleChecked}
                  onDeleteClick={handleDelete}
                />
              ))}
            </ul>
          </Fragment>
        ) : (
          <LoginForm />
        )}
      </div>
    </div>
  );
};