/**
 * API response types
 */

import { Token } from './token';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface TokensResponse extends ApiResponse<PaginatedResponse<Token>> {}

export interface WebSocketMessage {
  type: 'price-update' | 'new-token' | 'status-change';
  payload: unknown;
}
