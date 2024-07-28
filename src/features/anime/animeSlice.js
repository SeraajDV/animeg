import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: [
    {title: "My Hero Academia", season: 1, episode: 12},
  ],
}

export const animeSlice = createSlice({
  name: 'anime',
  initialState,
  reducers: {
    addAnime: (state, action) => {
      state.value.push(action.payload)
    },
  },
})

// Action creators are generated for each case reducer function
export const { addAnime } = animeSlice.actions

export default animeSlice.reducer