import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import {TopMenu} from './top-menu/top-menu';
import {AuthMenu} from './auth-menu/auth-menu';
import {AppInfo} from '../../shared/models/appInfo';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';


@Component({
  imports: [TopMenu, AuthMenu, ReactiveFormsModule, FormsModule],
  selector: 'tn-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  headerConfig: AppInfo = {
    title: 'Tech News',
    year: new Date().getFullYear(),
  };

  searchQuery: string = '';
  submittedQuery: string = '';

  searchIsPressed(): void {
    this.submittedQuery = this.searchQuery;
  }

  @Output() searchSubmitted = new EventEmitter<string>();

  sendSubmittedSearch(): void {
    this.searchSubmitted.emit(this.submittedQuery);
  }

  @Input() changedSearch: number = 0;

  ngOnChanges(changes: SimpleChanges): void{
    console.log('Header changes:', changes);

    if (changes['changedSearch'] && !changes['changedSearch'].firstChange) {
      this.resetSearchResults();
    }
  }

  @ViewChild('searchInput') inputElement?: ElementRef<HTMLInputElement>;
  resetSearchResults(): void {
    this.searchQuery = '';
    this.submittedQuery = '';
    this.inputElement?.nativeElement.focus();
  }
}
