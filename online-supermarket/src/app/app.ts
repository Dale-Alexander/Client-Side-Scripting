import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Item } from './DTO/Item';
import { SingleItem } from './single-item/single-item';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, SingleItem, CurrencyPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('online-supermarket');
  totalPrice: number = 0;
  OnItemBought(boughtItem: Item): void {
    this.totalPrice += boughtItem.price;
  }

  items: Item[] = [
    new Item(
      1,
      "IPhone",
      2000
    ),
    new Item(
      2,
      "OnePlus",
      3000
    ), new Item(
      3,
      "Gaming PC",
      4000
    ),
  ];
}
