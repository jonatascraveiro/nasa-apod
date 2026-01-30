import { Controller, Get, Query } from '@nestjs/common';
import { News } from './entities/news.entity';
import { NewsService } from './news.service';

@Controller('news')
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Get()
  async getLatest(): Promise<News[]> {
    return this.newsService.getLatestNews();
  }

  @Get('by-date')
  async getByDate(@Query('date') date: string): Promise<News | null> {
    return this.newsService.getNewsByDate(date);
  }
}
