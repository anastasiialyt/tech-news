import { Service } from '@angular/core';
import {MockData} from '../shared/mock-data';
import {NewsListModel} from '../shared/models/news-list-model/news-list-model';
import {newsStatus} from '../shared/models/news-list-model/news-list-model';

@Service()
export class News {
  private items: NewsListModel[] = MockData;

  getAllNews(): NewsListModel[] {
    const copyItems = [...this.items];
    return copyItems;
  }

  getAllPublishedNews(): NewsListModel[] {
    return this.items.filter(item => item.status === newsStatus.Published);
  }

  getById(id: number): NewsListModel | undefined {
    const news = this.items.find((item) => item.id === id);
    return news;
  }

  deleteById(id: number): void {
    const idForDelete: number = this.items.findIndex((item) => item.id === id);
    if (idForDelete !== -1) {
      this.items.splice(idForDelete, 1);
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

  filteredItems(receivedSearch: string, selectedCategory : string): NewsListModel[] {
    let filteredNews = this.getAllPublishedNews().filter(
      (news) =>
        news.title.toLowerCase().includes(receivedSearch.toLowerCase()) &&
        (selectedCategory === 'All' || selectedCategory === news.typeOfContent),
    );
    return filteredNews;
  }
}
