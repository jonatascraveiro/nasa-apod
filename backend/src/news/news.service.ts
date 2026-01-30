import { HttpService } from '@nestjs/axios';
import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import translate from 'google-translate-api-next';
import { firstValueFrom } from 'rxjs';
import { Repository } from 'typeorm';
import { News } from './entities/news.entity';

@Injectable()
export class NewsService implements OnModuleInit {
  private readonly logger = new Logger(NewsService.name);
  private readonly nasaUrl = 'https://api.nasa.gov/planetary/apod';

  constructor(
    @InjectRepository(News)
    private newsRepository: Repository<News>,
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async onModuleInit() {
    this.logger.log('Initializing news cache...');
    try {
      await this.getLatestNews();
    } catch (error) {
      this.logger.error('Failed to initialize news cache');
    }
  }

  async getLatestNews(): Promise<News[]> {
    // We'll fetch news for the last 7 days to ensure we have content even if some days fail
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }

    const newsItems = [];
    for (const date of dates) {
      try {
        const item = await this.getNewsByDate(date);
        if (item) newsItems.push(item);
      } catch (error) {
        this.logger.warn(`Skipping date ${date} due to error: ${error.message}`);
      }
    }

    return newsItems;
  }

  async getNewsByDate(date: string): Promise<News | null> {
    // 1. Check DB
    let news = await this.newsRepository.findOne({ where: { date } });
    if (news) {
      this.logger.log(`Found news for ${date} in DB`);
      return news;
    }

    // 2. Fetch from NASA
    this.logger.log(`Fetching news for ${date} from NASA API`);
    const apiKey = this.configService.get<string>('NASA_API_KEY') || 'DEMO_KEY';
    try {
      const response = await firstValueFrom(
        this.httpService.get(this.nasaUrl, {
          params: { api_key: apiKey, date },
        }),
      );

      const nasaData = response.data;

      // 3. Translate
      this.logger.log(`Translating news for ${date}`);
      const [titlePt, explanationPt] = await Promise.all([
        this.translateText(nasaData.title),
        this.translateText(nasaData.explanation),
      ]);

      // 4. Save to DB
      news = this.newsRepository.create({
        date: nasaData.date,
        title_en: nasaData.title,
        title_pt: titlePt,
        explanation_en: nasaData.explanation,
        explanation_pt: explanationPt,
        url: nasaData.url,
        hdurl: nasaData.hdurl,
        media_type: nasaData.media_type,
        copyright: nasaData.copyright,
      });

      return await this.newsRepository.save(news);
    } catch (error) {
      this.logger.error(`Error fetching news for ${date}: ${error.message}`);
      throw error;
    }
  }

  private async translateText(text: string): Promise<string> {
    if (!text) return '';
    try {
      const res = await translate(text, { to: 'pt' });
      return res.text;
    } catch (error) {
      this.logger.error(`Translation error: ${error.message}`);
      return text; // Fallback to EN if translation fails
    }
  }
}
