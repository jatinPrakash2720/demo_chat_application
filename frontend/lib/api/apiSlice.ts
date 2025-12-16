import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api',
  prepareHeaders: (headers) => {
    // Add auth headers here when needed
    return headers
  },
})

export const apiSlice = createApi({
  baseQuery,
  tagTypes: [], // Add tag types for cache invalidation when needed
  endpoints: () => ({}),
  keepUnusedDataFor: 60, // Cache data for 60 seconds
})

