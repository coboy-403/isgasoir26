import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css'
})
export class PaginationComponent {
  @Input() currentIndex = 0;
  @Input() totalQuestions = 0;
  @Input() allowBack = true;
  @Input() showPager = true;
  @Input() canGoNext = true;
  @Input() answeredIds: Set<number> = new Set();
  @Input() questionIds: number[] = [];

  @Output() previous = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();
  @Output() goTo = new EventEmitter<number>();
  @Output() submit = new EventEmitter<void>();

  get isFirst(): boolean {
    return this.currentIndex === 0;
  }

  get isLast(): boolean {
    return this.currentIndex >= this.totalQuestions - 1;
  }
}