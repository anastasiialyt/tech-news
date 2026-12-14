import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
import { Footer } from './core/footer/footer';
import { NewsList } from './pages/news-list/news-list';

@Component({
  selector: 'tn-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer, NewsList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title: string = 'tech-news';
  search: string ='';
  resetCounter: number = 0;

  handleSearch(event : string){
    this.search = event;
  }

  sendSearchReset (): void {
    this.search = '';
    this.resetCounter++;
  }
}
