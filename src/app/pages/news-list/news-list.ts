import { Component, Input } from '@angular/core';
import { NewsListModel, typeOfContent } from '../../shared/models/news-list-model/news-list-model';
import {MockData} from '../../shared/mock-data';
import {Card} from '../../shared/card/card';
import {newsStatus} from '../../shared/models/news-list-model/news-list-model';

@Component({
  imports: [Card],
  selector: 'tn-news-list',
  styleUrl: './news-list.css',
  templateUrl: './news-list.html',
})
export class NewsList {
  newsList: NewsListModel[] = [];

  ngOnInit(): void {
    this.filterPublishedNews();
  }

  filterPublishedNews(): void {
    this.newsList = MockData.filter((item) => item.status === newsStatus.Published);
  }

  protected readonly typeOfContent = typeOfContent;

  calculateLikesPerHour(newsList: NewsListModel) {
    const hoursPassed: number = (new Date().getTime() - newsList.date.getTime()) / (1000 * 60 * 60);
    const likesPerHour: number = newsList.amountOfLikes / Math.max(hoursPassed, 1);

    return likesPerHour;
  }

  savedNewsIds: number[] = [];

  saveForLater(chosenId : number): void {
    if (this.savedNewsIds.includes(chosenId)){
      this.savedNewsIds = this.savedNewsIds.filter(id => id !== chosenId);
      console.log('ID was deleted successfully.');
    } else {
      this.savedNewsIds.push(chosenId);
      console.log('Saved ID for later: ' + chosenId);
    }
  }
}
