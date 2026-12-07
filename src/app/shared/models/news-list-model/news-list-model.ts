export enum newsCategory {
  AI = 'AI',
  Gadgets = 'Gadgets',
  OS = 'OS',
  GameDev = 'GameDev',
  ITBusiness = 'ITBusiness',
  Culture = 'Culture',
}

export enum newsStatus {
  Draft = 'Draft',
  Scheduled = 'Scheduled',
  Published = 'Published',
}

export enum typeOfContent{
  News = 'News',
  Article = 'Article',
  Review = 'Review',
}

export interface NewsListModel {
  id: number;
  status: newsStatus;
  title: string;
  author: {id: number, name?: string, lastName?: string};
  description: string;
  imageUrl: string;
  date: Date;
  tags: string[];
  category: newsCategory;
  typeOfContent: typeOfContent;
  amountOfLikes: number;
  amountOfComments: number;
}
