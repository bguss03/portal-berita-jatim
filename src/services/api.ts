import axios from 'axios';
import type {
  ApiDiscoveryResponse,
  ApiSource,
  NewsFeedResponse,
} from '../types/news';

export const API_BASE_URL = 'https://api-berita-indonesia-iota.vercel.app';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    Accept: 'application/json',
  },
});

export const SOURCE_LABELS: Record<string, string> = {
  cnn: 'CNN Indonesia',
  cnbc: 'CNBC Indonesia',
  antara: 'Antara',
  tempo: 'Tempo',
  kumparan: 'Kumparan',
  merdeka: 'Merdeka',
  republika: 'Republika',
  okezone: 'Okezone',
  sindonews: 'Sindonews',
  suara: 'Suara',
  tribun: 'Tribun',
  jpnn: 'JPNN',
};

export function getSourceLabel(sourceName: string): string {
  const key = sourceName.toLowerCase();
  return SOURCE_LABELS[key] ?? sourceName.toUpperCase();
}

/**
 * Fallback default category for sources like 'tempo' that do not have 'terbaru'.
 */
export function getDefaultCategory(source: ApiSource): string {
  const hasTerbaru = source.paths.some((p) => p.name === 'terbaru');
  if (hasTerbaru) return 'terbaru';
  return source.paths[0]?.name ?? 'terbaru';
}

export async function fetchSources(signal?: AbortSignal): Promise<ApiSource[]> {
  const response = await apiClient.get<ApiDiscoveryResponse>('/', { signal });
  const endpoints = response.data?.endpoints;
  if (!Array.isArray(endpoints) || endpoints.length === 0) {
    throw new Error('Daftar sumber media tidak tersedia.');
  }
  return endpoints;
}

export async function fetchNewsFeed(
  source: string,
  category: string,
  signal?: AbortSignal
): Promise<NewsFeedResponse['data']> {
  const response = await apiClient.get<NewsFeedResponse>(
    `/${encodeURIComponent(source)}/${encodeURIComponent(category)}/`,
    { signal }
  );
  if (!response.data?.success || !response.data?.data) {
    throw new Error(
      response.data?.message ?? 'Gagal memuat daftar berita dari sumber.'
    );
  }
  return response.data.data;
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'Permintaan melebihi batas waktu. Periksa koneksi Anda lalu coba lagi.';
    }
    if (error.response) {
      return `Berita sedang tidak dapat dimuat (${error.response.status}). Silakan coba lagi atau pilih media lain.`;
    }
    return 'Tidak dapat terhubung ke layanan berita. Periksa koneksi internet Anda.';
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return 'Terjadi gangguan saat memuat berita.';
}
