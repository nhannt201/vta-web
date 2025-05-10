// Types related to email subscriptions

export interface SubscriptionPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface ResponseMeta {
  pagination: SubscriptionPagination;
}

export interface SubscriptionResponse {
  data: Subscription[];
  meta: ResponseMeta;
}

export interface SingleSubscriptionResponse {
  data: Subscription;
}

export interface Subscription {
  id: number;
  documentId: string;
  email: string;
  active: boolean;
  source?: string;
  createdAt: string;
  updatedAt: string;
  subscribedAt: string;
  unsubscribedAt: string | null;
  lastEmailSentAt: string | null;
}

// Request types
export interface SubscriptionCreateRequest {
  email: string;
  active?: boolean;
  source?: string;
  subscribedAt?: string;
}

export interface SubscriptionError {
  error: string;
}

export interface SubscriptionUpdateRequest {
  email?: string;
  active?: boolean;
  lastEmailSentAt?: string | null;
  unsubscribedAt?: string | null;
}

// Subscription filters
export interface SubscriptionFilters {
  searchTerm?: string;
  active?: boolean;
  source?: string;
  dateFrom?: string;
  dateTo?: string;
  sort?: string;
}
