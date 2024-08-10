import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  animeList: [],
  newItem: {},
  alphaSort: false,
  selectedItem: {},
  title: "",
  season: "",
  episode: "",
};

export const animeSlice = createSlice({
  name: "anime",
  initialState,
  reducers: {
    addAnime: (state, action) => {
      state.animeList.push(action.payload);
    },
    setSearchItem: (state, action) => {
      state.newItem = action.payload;
    },
    alphaSortList: (state) => {
      state.alphaSort = !state.alphaSort;
      if (state.alphaSort) {
        state.animeList = state.animeList.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
      } else {
        state.animeList = state.animeList.sort((a, b) =>
          b.title.localeCompare(a.title)
        );
      }
    },
    selectAnime: (state, action) => {
      state.selectedItem = action.payload;
    },
    deleteAnime: (state, action) => {
      const filteredList = state.animeList.filter((anime) => anime.title !== action.payload);
      state.animeList = filteredList;
    },
    updateAnime: (state, action) => {
      state.animeList = state.animeList
        .filter((anime) => anime.title !== action.payload.title)
        .concat(action.payload);
    },
    setTitle: (state, action) => {
      state.title = action.payload;
    },
    setSeason: (state, action) => {
      state.season = action.payload;
    },
    setEpisode: (state, action) => {
      state.episode = action.payload;
    },
    setAnimeList: (state, action) => {
      state.animeList = action.payload;
    }
  },
});

// Action creators are generated for each case reducer function
export const {
  addAnime,
  setSearchItem,
  alphaSortList,
  selectAnime,
  updateAnime,
  setTitle,
  setSeason,
  setEpisode,
  deleteAnime,
  setAnimeList
} = animeSlice.actions;

export default animeSlice.reducer;
