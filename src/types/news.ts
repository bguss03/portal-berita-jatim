export interface ApiEndpointPath {
  name: string;
  path: string;
}

export interface ApiSource {
  name: string;
  paths: ApiEndpointPath[];
}

export interface ApiDiscoveryResponse {
  maintainer: string;
  github: string;
  endpoints: ApiSource[];
}

export interface NewsPost {
  link: string;
  title: string;
  pubDate: string;
  description: string;
  thumbnail: string;
}

export interface NewsFeedData {
  link: string;
  description: string;
  title: string;
  image: string;
  posts: NewsPost[];
}

export interface NewsFeedResponse {
  success: boolean;
  message: string | null;
  data: NewsFeedData;
}
