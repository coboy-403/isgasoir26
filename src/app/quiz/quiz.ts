import { Component, OnDestroy, OnInit } from '@angular/core';
import { ques, QuizData, QuizOption, QuizQuestion } from '../Data/Quiz1data';
import { QuestionComponent } from '../question/question';
import { PaginationComponent } from '../pagination/pagination';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [QuestionComponent, PaginationComponent],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css'
})
export class QuizComponent implements OnInit, OnDestroy {
  quiz: QuizData = ques;
  questions: QuizQuestion[] = [];
  currentIndex = 0;

  // Mappe question.id -> option.id sélectionnée
  selectedAnswers: Record<number, number> = {};
  isSubmitted = false;
  score = 0;

  remainingSeconds = 0;
  private timerId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.initQuiz();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  initQuiz(): void {
    this.clearTimer();
    this.currentIndex = 0;
    this.selectedAnswers = {};
    this.isSubmitted = false;
    this.score = 0;

    let list = this.quiz.questions.map((q) => ({
      ...q,
      options: this.quiz.config.shuffleOptions ? this.shuffleArray([...q.options]) : [...q.options]
    }));

    if (this.quiz.config.shuffleQuestions) {
      list = this.shuffleArray(list);
    }

    this.questions = list;

    if (this.quiz.config.duration > 0) {
      this.remainingSeconds = this.quiz.config.duration * 60;
      this.timerId = setInterval(() => {
        if (this.remainingSeconds > 0) {
          this.remainingSeconds--;
        } else {
          this.submitQuiz();
        }
      }, 1000);
    }
  }

  private clearTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private shuffleArray<T>(arr: T[]): T[] {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  get currentQuestion(): QuizQuestion {
    return this.questions[this.currentIndex];
  }

  get currentSelectedOptionId(): number | null {
    return this.selectedAnswers[this.currentQuestion.id] ?? null;
  }

  get answeredIdsSet(): Set<number> {
    return new Set(Object.keys(this.selectedAnswers).map(Number));
  }

  get questionIds(): number[] {
    return this.questions.map((q) => q.id);
  }

  get canGoNext(): boolean {
    if (!this.quiz.config.requiredAll) {
      return true;
    }
    if (this.currentIndex < this.questions.length - 1) {
      return this.currentSelectedOptionId !== null;
    }
    return this.questions.every((q) => this.selectedAnswers[q.id] !== undefined);
  }

  get formattedClock(): string {
    const mins = Math.floor(this.remainingSeconds / 60);
    const secs = this.remainingSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  onSelectOption(option: QuizOption): void {
    if (this.isSubmitted) return;
    this.selectedAnswers[this.currentQuestion.id] = option.id;

    if (this.quiz.config.autoMove && this.currentIndex < this.questions.length - 1) {
      setTimeout(() => {
        this.goNext();
      }, 250);
    }
  }

  goPrevious(): void {
    if (this.quiz.config.allowBack && this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  goNext(): void {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
    }
  }

  goToQuestion(index: number): void {
    if (index >= 0 && index < this.questions.length) {
      this.currentIndex = index;
    }
  }

  submitQuiz(): void {
    this.clearTimer();
    let total = 0;

    for (const q of this.questions) {
      const chosenId = this.selectedAnswers[q.id];
      const correctOption = q.options.find((opt) => opt.isAnswer);
      if (correctOption && chosenId === correctOption.id) {
        total++;
      }
    }

    this.score = total;
    this.isSubmitted = true;
  }

  getUserAnswerLabel(q: QuizQuestion): string {
    const chosenId = this.selectedAnswers[q.id];
    const found = q.options.find((o) => o.id === chosenId);
    return found ? found.name : 'Non répondue';
  }

  getCorrectAnswerLabel(q: QuizQuestion): string {
    const correct = q.options.find((o) => o.isAnswer);
    return correct ? correct.name : '';
  }

  isQuestionCorrect(q: QuizQuestion): boolean {
    const chosenId = this.selectedAnswers[q.id];
    const correct = q.options.find((o) => o.isAnswer);
    return !!correct && chosenId === correct.id;
  }
}