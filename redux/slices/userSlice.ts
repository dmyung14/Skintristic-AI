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
  })
})

export const { useGetUserMutation } = userApi;
