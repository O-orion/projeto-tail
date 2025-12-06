import { Component } from '@angular/core';
import { Card } from "../card/card";

@Component({
  selector: 'app-list-card',
  imports: [Card],
  templateUrl: './list-card.html',
  styleUrl: './list-card.css',
})
export class ListCard {
  count: number = 0;
  show: boolean = false;
  
  usuario = {
    anoCadastro: 2015,

  }

  produtos = [
    { name: " transfoerms1 ", description: "Um bom filme"},
    { name: " transfoerms2 ", description: "Um bom filme"},
    { name: " transfoerms3 ", description: "Um bom filme"},
  ]

  contar(): void {
    this.count += 1;
  }



}
