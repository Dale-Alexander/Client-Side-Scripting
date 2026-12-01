import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleTodoItem } from './single-todo-item';

describe('SingleTodoItem', () => {
  let component: SingleTodoItem;
  let fixture: ComponentFixture<SingleTodoItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleTodoItem],
    }).compileComponents();

    fixture = TestBed.createComponent(SingleTodoItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
