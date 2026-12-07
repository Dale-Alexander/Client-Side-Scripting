import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  imports: [],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.css',
})
export class StarRating implements OnChanges {
ngOnChanges(changes: SimpleChanges): void {
this.starWidth = this.rating * 24;
}
starWidth:number = 0;

@Input({required:true}) rating!:number;

@Output() notify: EventEmitter<string> = new EventEmitter();

onClick(){
  this.notify.emit("rating " + this.rating + " was clicked");
}
}
