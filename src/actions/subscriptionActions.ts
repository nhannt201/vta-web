'use server';

import strapiClient from '@/services/api/strapiClient';
import {
  SingleSubscriptionResponse,
  Subscription,
  SubscriptionCreateRequest,
  SubscriptionFilters,
  SubscriptionResponse,
  SubscriptionUpdateRequest
} from '@/types/subscription';
import { createPagination } from '@/utils/strapiUtils';
import { getCurrentUser } from '@/utils/authUtils';
import { canManageSubscriptions } from '@/utils/roleUtils';

// Create collection instance
const subscriptionCollection = strapiClient.collection('subscriptions');

/**
 * Get all subscriptions with pagination and filters
 */
export async function getSubscriptions(
  page = 1,
  pageSize = 10,
  filters?: SubscriptionFilters
): Promise<SubscriptionResponse> {
  // Check if user has permission to access subscriptions
  const currentUser = await getCurrentUser();
  if (!currentUser || !canManageSubscriptions(currentUser)) {
    throw new Error('Unauthorized access to subscriptions data');
  }
  
  try {
    // Prepare query parameters
    const queryParams: Record<string, unknown> = {
      ...createPagination(page, pageSize),
      sort: filters?.sort ? [filters.sort] : ['subscribedAt:desc'],
    };
    
    // Add filters if provided
    if (filters) {
      const filterParams: Record<string, unknown> = {};
      
      if (filters.searchTerm) {
        filterParams.email = { $containsi: filters.searchTerm };
      }
      
      if (filters.active !== undefined) {
        filterParams.active = { $eq: filters.active };
      }
      
      if (filters.source) {
        filterParams.source = { $eq: filters.source };
      }
      
      if (filters.dateFrom) {
        filterParams.subscribedAt = { ...(filterParams.subscribedAt || {}), $gte: filters.dateFrom };
      }
      
      if (filters.dateTo) {
        filterParams.subscribedAt = { ...(filterParams.subscribedAt || {}), $lte: filters.dateTo };
      }
      
      // Add filters to query parameters if any exist
      if (Object.keys(filterParams).length > 0) {
        queryParams.filters = filterParams;
      }
    }

    const response = await subscriptionCollection.find(queryParams);
    return response as SubscriptionResponse;
  } catch (error) {
    console.error('Error fetching subscriptions:', error);
    throw error;
  }
}

/**
 * Get a subscription by ID
 */
export async function getSubscriptionById(id: string): Promise<SingleSubscriptionResponse> {
  // Check if user has permission to access subscriptions
  const currentUser = await getCurrentUser();
  if (!currentUser || !canManageSubscriptions(currentUser)) {
    throw new Error('Unauthorized access to subscription data');
  }
  
  try {
    const response = await subscriptionCollection.findOne(id);
    return response as unknown as SingleSubscriptionResponse;
  } catch (error) {
    console.error(`Error fetching subscription with ID ${id}:`, error);
    throw error;
  }
}

/**
 * Create a new subscription
 */
export async function createSubscription(
  subscription: SubscriptionCreateRequest
): Promise<SingleSubscriptionResponse> {
  try {
    const response = await subscriptionCollection.create( subscription );
    return response as unknown as SingleSubscriptionResponse;
  } catch (error) {
    console.error('Error creating subscription:', error);
    throw error;
  }
}

/**
 * Update a subscription
 */
export async function updateSubscription(
  id: string,
  subscription: SubscriptionUpdateRequest
): Promise<SingleSubscriptionResponse> {
  // Check if user has permission to update subscriptions
  const currentUser = await getCurrentUser();
  if (!currentUser || !canManageSubscriptions(currentUser)) {
    throw new Error('Unauthorized access to update subscription');
  }
  
  try {
    const response = await subscriptionCollection.update(id, subscription as Record<string, unknown>);
    return response as unknown as SingleSubscriptionResponse;
  } catch (error) {
    console.error(`Error updating subscription with ID ${id}:`, error);
    throw error;
  }
}

/**
 * Soft delete a subscription by marking as inactive
 */
export async function deactivateSubscription(id: string): Promise<SingleSubscriptionResponse> {
  // Check if user has permission to deactivate subscriptions
  const currentUser = await getCurrentUser();
  if (!currentUser || !canManageSubscriptions(currentUser)) {
    throw new Error('Unauthorized access to deactivate subscription');
  }
  
  try {
    const updateData: Record<string, unknown> = {
      active: false,
      unsubscribedAt: new Date().toISOString()
    };
    const response = await subscriptionCollection.update(id, updateData);
    return response as unknown as SingleSubscriptionResponse;
  } catch (error) {
    console.error(`Error deactivating subscription with ID ${id}:`, error);
    throw error;
  }
}

/**
 * Public method for subscribing to newsletter (without auth)
 * Uses standard collection method to create a subscription
 */
export async function subscribeToNewsletter(email: string, source?: string): Promise<Subscription | { error: string }> {
  try {
    // Check if email already exists in active subscriptions
    const existingSubscriptions = await subscriptionCollection.find({
      filters: {
        email: { $eq: email },
        active: { $eq: true }
      }
    });
    
    // If email is already actively subscribed, return specific error
    if (existingSubscriptions.data && existingSubscriptions.data.length > 0) {
      return { error: 'Email đã được đăng ký' };
    }
    
    // If email exists but is inactive, reactivate it
    const inactiveSubscriptions = await subscriptionCollection.find({
      filters: {
        email: { $eq: email },
        active: { $eq: false }
      }
    });
    
    if (inactiveSubscriptions.data && inactiveSubscriptions.data.length > 0) {
      // Reactivate the subscription
      const subscriptionId = inactiveSubscriptions.data[0].id;
      const now = new Date().toISOString();
      const updateData = {
        active: true,
        subscribedAt: now,
        unsubscribedAt: null
      };
      
      const response = await subscriptionCollection.update(subscriptionId.toString(), updateData);
      return response.data as unknown as Subscription;
    }
    
    // Create new subscription if email doesn't exist
    const now = new Date().toISOString();
    
    const subscriptionData: SubscriptionCreateRequest = {
      email,
      active: true,
      source,
      subscribedAt: now
    };
    
    const response = await subscriptionCollection.create(subscriptionData);
    
    return response.data as unknown as Subscription;
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    throw error;
  }
}

/**
 * Public method for unsubscribing from newsletter (without auth)
 * Uses standard collection methods to find and update a subscription
 */
export async function unsubscribeFromNewsletter(token: string): Promise<Subscription> {
  try {
    // Find the subscription by token (assuming token is the document ID)
    const findResponse = await subscriptionCollection.findOne(token);
    
    if (!findResponse.data) {
      throw new Error('Subscription not found');
    }
    
    // Update subscription to inactive
    const updateData: Record<string, unknown> = {
      active: false,
      unsubscribedAt: new Date().toISOString()
    };
    
    const response = await subscriptionCollection.update(token, updateData);
    
    return response.data as unknown as Subscription;
  } catch (error) {
    console.error('Error unsubscribing from newsletter:', error);
    throw error;
  }
}
