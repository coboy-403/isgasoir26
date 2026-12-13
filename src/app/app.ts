import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { QuizComponent } from './quiz/quiz';

@Component({
  selector: 'app-root',
  imports: [CommonModule, QuizComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('isgasoir26');
  produits = [
    { name: 'Produit 1', price: 100, quantity: 10 },
    { name: 'Produit 2', price: 200, quantity: 20 },
    { name: 'Produit 3', price: 300, quantity: 30 },
    { name: 'Produit 4', price: 400, quantity: 40 },
    { name: 'Produit 5', price: 500, quantity: 50 },
  ];

  acheter(produit: any) {
    if (produit.quantity > 0) {
      produit.quantity--;
    }
  }
}