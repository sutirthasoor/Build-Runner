import { z } from 'zod';
import { insertContactSchema, insertProductSchema } from './schema';

export const api = {
  products: {
    list: {
      method: 'GET' as const,
      path: '/api/products',
      responses: { 200: z.any() }, 
    },
    get: {
      method: 'GET' as const,
      path: '/api/products/:slug',
      responses: { 200: z.any(), 404: z.object({ message: z.string() }) },
    }
  },
  collections: {
    list: {
      method: 'GET' as const,
      path: '/api/collections',
      responses: { 200: z.any() },
    },
    get: {
      method: 'GET' as const,
      path: '/api/collections/:slug',
      responses: { 200: z.any(), 404: z.object({ message: z.string() }) },
    }
  },
  contact: {
    submit: {
      method: 'POST' as const,
      path: '/api/contact',
      input: insertContactSchema,
      responses: { 200: z.object({ success: z.boolean() }) },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
