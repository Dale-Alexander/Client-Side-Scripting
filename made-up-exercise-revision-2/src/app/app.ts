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
  items: TodoItem[] = [
    new TodoItem(
      1,
      'Pending',
      'Shopping'
    ),
    new TodoItem(
      2,
      'Pending',
      'Gifts'
    ),
    new TodoItem(
      3,
      'Pending',
      'Go Karting'
    ),
  ];
  search: string = '';
  newTaskTitle: string = '';
  selectedStatus: string = 'All';

  getFilteredItems(): TodoItem[] {
    return this.items.filter(item => (this.selectedStatus === 'All' || item.status === this.selectedStatus) && item.description.toLowerCase().includes(this.search.trim().toLowerCase()));
  }
  onSearch(event: Event) {
    this.search = (event.target as HTMLInputElement).value;
  }
  onNewTaskTitle(event: Event) {
    this.newTaskTitle = (event.target as HTMLInputElement).value;
  }
  setStatus(status: string) {
    this.selectedStatus = status;
  }

  toggleStatus(item: TodoItem): void {
    if (item.status === 'Pending') {
      item.status = 'Completed';
    }
    else {
      item.status = 'Pending';
    }
  }

  addItem(): void {
    this.items.push(
      new TodoItem(
        (this.items.at(-1)?.id ?? 0) + 1,
        'Pending',
        this.newTaskTitle
      )
    )
    this.search = ''
  }
}
