import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { TodoItem } from './DTO/TodoItem';
import { SingleTodoItem } from './single-todo-item/single-todo-item';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, SingleTodoItem],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('to-do-list');
  onMark(item: TodoItem): void {
    item.isCompleted = true;
    this.completedPercentage += (1 / this.todoItems.length) * 100;
  }
  todoItems: TodoItem[] = [
    new TodoItem(
      1,
      "Workout",
      false
    ),
    new TodoItem(
      2,
      "Go Shopping",
      false
    ), new TodoItem(
      3,
      "Buy Gifts",
      false
    ),
  ];
  completedPercentage: number = this.todoItems.length ? Math.round((this.todoItems.filter(item => item.isCompleted).length) / this.todoItems.length * 100) : 0;

}
