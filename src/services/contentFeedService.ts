import { LEARNING_LIFE_ITEMS, type LearningLifeItem } from '../data/school';

/**
 * Typed read-service interface for dynamic school content feeds.
 * Returns empty arrays for live CMS feeds (events, achievements, news, results, gallery albums)
 * so zero fabricated events, awards, or dummy cards are ever rendered.
 */

export interface SchoolEvent {
  id: string;
  title: string;
  slug: string;
  eventDate: string;
  eventTime?: string;
  venue?: string;
  status?: 'upcoming' | 'completed';
  category: string;
  academicYear: string;
  shortDescription: string;
  fullDescription?: string;
  coverImageUrl?: string;
  isFeatured?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  publishedDate: string;
  category?: string;
  shortDescription: string;
  coverImageUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  slug: string;
  studentName?: string;
  studentNameApproved?: boolean;
  classSection?: string;
  competitionName: string;
  awardPosition: string;
  achievementLevel: string;
  category: string;
  achievementDate: string;
  description: string;
  certificateImageUrl?: string;
  isFeatured?: boolean;
}

export interface ResultSummary {
  id: string;
  title: string;
  academicYear: string;
  stage: string;
  summary: string;
  publishedDate: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  slug: string;
  category: string;
  academicYear: string;
  eventDate: string;
  photoCount: number;
  coverImageUrl?: string;
  photos?: Array<{
    id: string;
    src: string;
    alt: string;
    caption?: string;
  }>;
}

export interface GetEventsParams {
  status?: 'all' | 'upcoming' | 'past';
  category?: string;
  search?: string;
}

// Type aliases preserving clean compatibility
export type PublishedEvent = SchoolEvent;
export type PublishedNewsItem = NewsItem;
export type PublishedAchievement = Achievement;
export type PublishedGalleryAlbum = GalleryAlbum;

export interface HomepageDynamicFeeds {
  events: SchoolEvent[];
  achievements: Achievement[];
  albums: GalleryAlbum[];
}

export interface EventsPageData {
  events: SchoolEvent[];
  news: NewsItem[];
}

export const contentFeedService = {
  async getEvents(_params?: GetEventsParams): Promise<SchoolEvent[]> {
    return [];
  },

  async getEventBySlug(_slug: string): Promise<SchoolEvent | null> {
    return null;
  },

  async getAchievements(): Promise<Achievement[]> {
    return [];
  },

  async getAchievementBySlug(_slug: string): Promise<Achievement | null> {
    return null;
  },

  async getNews(): Promise<NewsItem[]> {
    return [];
  },

  async getResults(): Promise<ResultSummary[]> {
    return [];
  },

  async getGalleryAlbums(): Promise<GalleryAlbum[]> {
    return [];
  },

  async getGalleryAlbumBySlug(_slug: string): Promise<GalleryAlbum | null> {
    return null;
  },

  async getActivities(): Promise<LearningLifeItem[]> {
    return LEARNING_LIFE_ITEMS;
  },
};

export async function fetchHomepageFeeds(): Promise<HomepageDynamicFeeds> {
  const [events, achievements, albums] = await Promise.all([
    contentFeedService.getEvents(),
    contentFeedService.getAchievements(),
    contentFeedService.getGalleryAlbums(),
  ]);
  return { events, achievements, albums };
}

export async function fetchEventsPageData(): Promise<EventsPageData> {
  const [events, news] = await Promise.all([
    contentFeedService.getEvents(),
    contentFeedService.getNews(),
  ]);
  return { events, news };
}
