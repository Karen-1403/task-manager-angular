import { Injectable, signal } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasksSignal = signal([
    {
      id: 1,
      title: 'Learn Angular Basics',
      description: 'Understand components, services, and routing.',
      completed: true,
      createdAt: new Date('2026-11-26').toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    },
    {
      id: 2,
      title: 'Build a Task Manager App',
      description: 'Create a simple task manager application using Angular.',
      completed: false,
      createdAt: new Date('2026-11-28').toLocaleDateString('en-Us', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    },
  ]);
  tasks = this.tasksSignal.asReadonly();
}
