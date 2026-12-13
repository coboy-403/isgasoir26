import { Component, EventEmitter, Input, Output } from '@angular/core';
import { QuizOption, QuizQuestion } from '../Data/Quiz1data';
import { OptionComponent } from '../option/option';

@Component({
  selector: 'app-question',
  standalone: true,
  imports: [OptionComponent],
  templateUrl: './question.html',
  styleUrl: './question.css'
})
export class QuestionComponent {
  @Input({ required: true }) question!: QuizQuestion;
  @Input() questionNumber = 1;
  @Input() totalQuestions = 0;
  @Input() selectedOptionId: number | null = null;
  @Output() answerSelected = new EventEmitter<QuizOption>();
}