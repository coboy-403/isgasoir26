import { Component, EventEmitter, Input, Output } from '@angular/core';
import { QuizOption } from '../Data/Quiz1data';

@Component({
  selector: 'app-option',
  standalone: true,
  imports: [],
  templateUrl: './option.html',
  styleUrl: './option.css'
})
export class OptionComponent {
  @Input({ required: true }) options: QuizOption[] = [];
  @Input() selectedOptionId: number | null = null;
  @Output() optionSelected = new EventEmitter<QuizOption>();

  onSelect(option: QuizOption): void {
    this.optionSelected.emit(option);
  }
}