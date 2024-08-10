import { configureStore, combineReducers } from '@reduxjs/toolkit'
import animeReducer from './features/anime/animeSlice'
import storage from "redux-persist/lib/storage"
import { persistReducer } from 'redux-persist'

const persistConfig = {
  key: "root",
  version: 1,
  storage
}

const reducer = combineReducers({
  anime: animeReducer
})

const persistedReducer = persistReducer(persistConfig, reducer)

export const store = configureStore({
  reducer: {
    anime: persistedReducer,
  },
})