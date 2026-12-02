import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-details',
  imports: [RouterLink],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails {
  route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);
  taskId = signal<number | null>(null);
  task = computed(() => {
    const id = this.taskId();
    if (!id) return undefined;
    return this.taskService.getTaskById(id);
  });

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.taskId.set(Number(id));
    }
  }
  deleteTask() {
    this.taskService.deleteTask(this.taskId()!);
    this.router.navigate(['/']);
  }
}
