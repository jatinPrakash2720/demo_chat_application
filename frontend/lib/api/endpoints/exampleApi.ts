import { apiSlice } from '../apiSlice'

// Example API endpoints - extend these when backend is ready
export const exampleApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Example: Get messages
    // getMessages: builder.query<Message[], void>({
    //   query: () => '/messages',
    //   providesTags: ['Messages'],
    // }),
    
    // Example: Send message
    // sendMessage: builder.mutation<Message, Partial<Message>>({
    //   query: (body) => ({
    //     url: '/messages',
    //     method: 'POST',
    //     body,
    //   }),
    //   invalidatesTags: ['Messages'],
    // }),
  }),
})

// Export hooks for usage in functional components
// export const {
//   useGetMessagesQuery,
//   useSendMessageMutation,
// } = exampleApi

