import { Injectable } from '@angular/core';
import {MockData} from '../shared/mock-data';
import {NewsListModel} from '../shared/models/news-list-model/news-list-model';
import {newsStatus} from '../shared/models/news-list-model/news-list-model';
import { Observable, of, delay, map, BehaviorSubject} from 'rxjs';

@Injectable({ providedIn: 'root' })
export class News {
  private items: NewsListModel[] = MockData;
  private itemsSubject$ = new BehaviorSubject<NewsListModel[]>(this.items);
  public items$ = this.itemsSubject$.asObservable();

  getAllNews(): Observable<NewsListModel[]> {
    return this.items$;
  }

  getAllPublishedNews(): Observable<NewsListModel[]> {
    return this.items$.pipe(map((news) => news.filter((item) => item.status === newsStatus.Published)), delay(1000));
  }

  getById(id: number): NewsListModel | undefined {
    const news = this.items.find((item) => item.id === id);
    return news;
  }

  deleteById(id: number): void {
    const idForDelete: number = this.items.findIndex((item) => item.id === id);
    if (idForDelete !== -1) {
      this.items.splice(idForDelete, 1);
      this.itemsSubject$.next(this.items);
    }
  }

  savedNewsIds: number[] = [];

  saveById(chosenId: number): number[] {
    if (this.savedNewsIds.includes(chosenId)) {
      this.savedNewsIds = this.savedNewsIds.filter((id) => chosenId !== id);
    } else {
      this.savedNewsIds.push(chosenId);
    }
    return this.savedNewsIds;
  }

  filteredItems(receivedSearch: string, selectedCategory: string, newsList: NewsListModel[]): Observable<NewsListModel[]> {
    return of(newsList.filter(
      (news) =>
        news.title.toLowerCase().includes(receivedSearch.toLowerCase()) &&
        (selectedCategory === 'All' || selectedCategory === news.typeOfContent))
  );
  }
}
