import { Component, EventEmitter, Input, SimpleChanges, Output } from '@angular/core';
import { NewsListModel, typeOfContent } from '../../shared/models/news-list-model/news-list-model';
import {Card} from '../../shared/card/card';
import {newsStatus} from '../../shared/models/news-list-model/news-list-model';
import {FormsModule} from '@angular/forms';
import {News } from '../../services/news';

@Component({
  imports: [Card, FormsModule],
  selector: 'tn-news-list',
  styleUrl: './news-list.css',
  templateUrl: './news-list.html',
})
export class NewsList {
  constructor(private newsService: News) {}

  ngOnInit(): void {
    this.allNews = this.newsService.getAllNews();
    this.allNewsFill();
  }

  protected readonly typeOfContent = typeOfContent;
  categories: typeOfContent[] = Object.values(typeOfContent);
  selectedCategory: string = 'All';

  calculateLikesPerHour(newsList: NewsListModel) {
    const hoursPassed: number = (new Date().getTime() - newsList.date.getTime()) / (1000 * 60 * 60);
    const likesPerHour: number = newsList.amountOfLikes / Math.max(hoursPassed, 1);
    return likesPerHour;
  }

  savedNewsIds: number[] = [];

  saveForLater(chosenId: number): void {
    if (this.savedNewsIds.includes(chosenId)) {
      this.savedNewsIds = this.savedNewsIds.filter((id) => id !== chosenId);
      console.log('ID was deleted successfully.');
    } else {
      this.savedNewsIds.push(chosenId);
      console.log('Saved ID for later: ' + chosenId);
    }
  }

  @Input() receivedSearch: string = '';

  ngOnChanges(changes: SimpleChanges) {
    console.log(this.receivedSearch);
    if (this.isNewsLoaded) {
      this.filteredItems();
    }
  }

  allNews: NewsListModel[] = [];
  filteredNews: NewsListModel[] = [];
  isNewsLoaded: boolean = false;

  allNewsFill(): void {
    this.allNews = this.allNews.filter((item: NewsListModel) => item.status === newsStatus.Published);
    this.filteredNews = this.allNews;
    this.isNewsLoaded = true;
  }

  filteredItems(): void {
    this.filteredNews = this.allNews.filter((news) =>
      news.title.toLocaleLowerCase().includes(this.receivedSearch.toLowerCase())
      && (this.selectedCategory === 'All' || this.selectedCategory === news.typeOfContent));
  }

  @Output() resetSearch = new EventEmitter<void>();

  sendResetSearch (): void {
    this.resetSearch.emit();
  }
  resetFilters(): void {
    this.receivedSearch = '';
    this.selectedCategory = 'All';
    this.filteredNews = this.allNews;
    this.sendResetSearch();
  }
}
