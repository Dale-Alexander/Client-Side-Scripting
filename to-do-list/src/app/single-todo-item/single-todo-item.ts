import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TodoItem } from '../DTO/TodoItem';

@Component({
  selector: '[app-single-todo-item]',
  imports: [],
  templateUrl: './single-todo-item.html',
  styleUrl: './single-todo-item.css',
})
export class SingleTodoItem {
  @Input({ required: true }) item!: TodoItem;
  @Output() itemCompleted = new EventEmitter();
  markAsCompleted(): void {
    this.itemCompleted.emit(this.item);
  }
}
