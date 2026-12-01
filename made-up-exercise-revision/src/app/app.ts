import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoItem } from '../DTO/TodoItem';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('made-up-exercise-revision');
  todoItems: TodoItem[] = [
    new TodoItem(
      1,
      'Pending',
      'Shopping'
    ),
    new TodoItem(
      2,
      'Pending',
      'Buy Gifts'
    ),
    new TodoItem(
      3,
      'Pending',
      'Go Karting'
    ),
  ];
  newTaskTitle: string = '';
  searchTerm: string = '';
  selectedStatus: string = 'All';

  filterItems(): TodoItem[] {
    return this.todoItems.filter(item => {
      const statusMatches = item.status === this.selectedStatus || this.selectedStatus === 'All';
      return item.description.toLowerCase().includes(this.searchTerm.trim().toLowerCase()) && statusMatches;
    })
  };
  setFilter(status: string) {
    this.selectedStatus = status;
  }
  resetFilters(): void {
    this.selectedStatus = 'All';
    this.searchTerm = '';
  }
  changeStatus(item: TodoItem): void {
    item.status = item.status === "Pending" ? 'Completed' : 'Pending';
  }

  onSearchInput(event: Event) {
    this.searchTerm = (event.target as HTMLInputElement).value;
  }

  get completedPercentage(): number {
    return this.todoItems.length ? (this.todoItems.filter(item => item.status === "Completed").length / this.todoItems.length * 100) : 0;
  }

  onNewTaskInput(event: Event) {
    this.newTaskTitle = (event.target as HTMLInputElement).value;
  }

  addTask(): void {
    const lastItemId = this.todoItems.at(-1)?.id ?? 0;
    this.todoItems.push(
      new TodoItem(
        lastItemId + 1,
        'Pending',
        this.newTaskTitle
      ),
    )
    this.newTaskTitle = '';
  }
}
