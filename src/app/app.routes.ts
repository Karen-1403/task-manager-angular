import { Routes } from '@angular/router';
import { TaskForm } from './pages/task-form/task-form';
import { TaskList } from './pages/task-list/task-list';
import { TaskDetails } from './pages/task-details/task-details';

export const routes: Routes = [
  {
    path: '',
    component: TaskList,
  },
  {
    path: 'add-task',
    component: TaskForm,
  },
  {
    path: 'task/:id',
    component: TaskDetails,
  },
];
