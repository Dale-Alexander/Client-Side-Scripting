import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator',
  imports: [FormsModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css',
})
export class Calculator {
  firstValue: number = 0;
  secondValue: number = 0;
  result: number = 0;
  calculate(): number {
    return this.firstValue * this.secondValue;
  }


}
