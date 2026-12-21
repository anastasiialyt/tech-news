import { Service } from '@angular/core';
import {MockData} from '../shared/mock-data';
import {NewsListModel} from '../shared/models/news-list-model/news-list-model';

@Service()
export class News {
  private items: NewsListModel[] = MockData;

  getAllNews(): NewsListModel[] {
    const copyItems = [...this.items];
    return copyItems;
  }

  getById(id: number): NewsListModel | undefined {
    const news  = this.items.find((item) => item.id === id);
    return news;
  }

  deleteById (id: number): void {
    const idForDelete: number  = this.items.findIndex((item) => item.id === id);
    if (idForDelete !== -1) {
      this.items.splice(idForDelete, 1);
    }
  }

  savedNewsIds: number[] = [];

  saveById(chosenId: number): number[] {
    if (this.savedNewsIds.includes(chosenId)) {
      this.savedNewsIds = this.savedNewsIds.filter((id) => chosenId !== id);
    }
    else {
      this.savedNewsIds.push(chosenId);
    }
    return this.savedNewsIds;
  }
}
