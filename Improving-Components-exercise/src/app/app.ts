import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student } from './DTO/Student';
import { OnInit } from '@angular/core';
import { MarkToGradePipe } from './pipes/MarkToGradePipe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MarkToGradePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  ngOnInit(): void {
    this.initialiseRecords();
  }
  protected readonly title = signal('Improving-Components-exercise');
  students: Student[] = [];

  initialiseRecords(): void {
    this.students.push(
      new Student(
        '11111M',
        'https://dummyimage.com/200x200/000/ffffff&text=Joe+Borg',
        'Joe',
        'Borg',
        20
      ),
      new Student(
        '22222M',
        'https://dummyimage.com/200x200/000/ffffff&text=Peter+Attard',
        'Peter',
        'Attard',
        55
      ), new Student(
        '33333M',
        'https://dummyimage.com/200x200/000/ffffff&text=Jane+Portelli',
        'Jane',
        'Portelli',
        75
      ), new Student(
        '44444M',
        'https://dummyimage.com/200x200/000/ffffff&text=Jill+Zahra',
        'Jill',
        'Zahra',
        88
      ),
    )
  }


}
