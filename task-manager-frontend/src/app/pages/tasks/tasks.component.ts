import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

/* Material */
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatListModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss']
})
export class TasksComponent implements OnInit {
  tasks: any[] = [];
  newTask = '';
  editingTaskId: number | null = null;
  editingTitle = "";
  loading = false;

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.loading = true;
    this.api.getTasks().subscribe((data: any) => {
      this.tasks = data;
      this.loading = false;
    }), () => {
      this.loading = false;
    }
  }

  addTask() {
    if (!this.newTask.trim()) return;

    this.api.addTask(this.newTask).subscribe(() => {
      this.newTask = '';
      this.loadTasks();
    });
  }

  deleteTask(id: number) {
    this.api.deleteTask(id).subscribe(() => {
      this.loadTasks();
    });
  }

  startEdit(task: any) {
    this.editingTaskId = task.id;
    this.editingTitle = task.title;
  }

  saveEdit() {
    if (!this.editingTaskId) return;

    this.api.updateTask(this.editingTaskId, this.editingTitle)
      .subscribe(() => {
        this.editingTaskId = null;
        this.loadTasks();
      });
  }
}
