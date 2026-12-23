import { ChangeDetectorRef, Component, EventEmitter, Input, SimpleChanges, Output } from '@angular/core';
import { NewsListModel, typeOfContent } from '../../shared/models/news-list-model/news-list-model';
import {Card} from '../../shared/card/card';
import {FormsModule} from '@angular/forms';
import {News } from '../../services/news';

@Component({
  imports: [Card, FormsModule],
  selector: 'tn-news-list',
  styleUrl: './news-list.css',
  templateUrl: './news-list.html',
})
export class NewsList {
  constructor(
    private newsService: News,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.newsService.getAllPublishedNews()
      .subscribe(recievedNews =>
      {this.allNews = recievedNews; this.allNewsFill(); this.filteredItems(); this.cd.markForCheck();});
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
    this.savedNewsIds = this.newsService.saveById(chosenId);
  }

  @Input() receivedSearch: string = '';

  ngOnChanges(changes: SimpleChanges) {
    if (this.isNewsLoaded) {
      this.filteredItems();
    }
  }

  allNews: NewsListModel[] = [];
  filteredNews: NewsListModel[] = [];
  isNewsLoaded: boolean = false;

  allNewsFill(): void {
    this.filteredNews = this.allNews;
    this.isNewsLoaded = true;
  }

  filteredItems(): void {
    this.newsService
      .filteredItems(this.receivedSearch, this.selectedCategory, this.allNews)
      .subscribe((recievedFilteredNews) => {
        this.filteredNews = recievedFilteredNews;
        this.cd.markForCheck();
      });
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
