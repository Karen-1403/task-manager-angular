import { computed, Injectable, signal } from '@angular/core';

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
  private tasksSignal = signal<Task[]>([
    {
      id: 1,
      title: 'Learn Angular Basics',
      description: 'Understand components, services, and routing.',
      completed: true,
      createdAt: new Date('2026-11-26'),
    },
    {
      id: 2,
      title: 'Build a Task Manager App',
      description: 'Create a simple task manager application using Angular.',
      completed: false,
      createdAt: new Date('2026-11-28'),
    },
  ]);
  tasks = this.tasksSignal.asReadonly();
  completedTasks = computed(() => this.tasksSignal().filter((task) => task.completed)); //implicit return
  activeTasks = computed(() => {
    return this.tasksSignal().filter((task) => !task.completed);
  }); //explicit return

  getTaskById(id: number) {
    return this.tasksSignal().find((task) => task.id === id);
  }

  deleteTask(id: number) {
    this.tasksSignal.update((tasks) => tasks.filter((task) => task.id !== id));
  }
  addTask(title: string, description: string) {
    this.tasksSignal.update((tasks) => [
      ...tasks,
      {
        id: tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
        title,
        description,
        completed: false,
        createdAt: new Date(),
      },
    ]);
  }
}
