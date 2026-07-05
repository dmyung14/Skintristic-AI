import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne' 
  }),
  endpoints: (builder) => ({
    getUser: builder.mutation({
      query: (user) => ({
        url: '/testing',
        method: 'POST',
        body: user
      })
    }),
    analyzeImage: builder.mutation({
      query: (image: string) => ({
        url: 'https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo',
        method: 'POST',
        body: { image }
      })
    }),
  })
})

export const { useGetUserMutation, useAnalyzeImageMutation } = userApi;
