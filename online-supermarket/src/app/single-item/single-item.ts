import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Item } from '../DTO/Item';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: '[app-single-item]',
  imports: [CurrencyPipe],
  templateUrl: './single-item.html',
  styleUrl: './single-item.css',
})
export class SingleItem {
  @Input({ required: true }) item!: Item;
  //parent will always supply the item object, preventing strict mode initialization errors.
  //If you prefer optional inputs, use @Input() item?:Item;
  @Output() itemBought = new EventEmitter<Item>();
  isBought: boolean = false;
  onBuy(): void {
    this.isBought = true;
    this.itemBought.emit(this.item);
  }
}
