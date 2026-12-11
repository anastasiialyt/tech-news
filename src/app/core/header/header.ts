import { Component, EventEmitter } from '@angular/core';
import {TopMenu} from './top-menu/top-menu';
import {AuthMenu} from './auth-menu/auth-menu';
import {AppInfo} from '../../shared/models/appInfo';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import {Output} from '@angular/core';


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

  searchQuery='';
  submittedQuery='';

  searchIsPressed (){
    this.submittedQuery = this.searchQuery;
  }

  @Output() searchSubmitted = new EventEmitter<string>();

  sendSubmittedSearch(){
    this.searchSubmitted.emit(this.submittedQuery);
  }
}
