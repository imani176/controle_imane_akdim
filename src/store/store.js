import { configureStore } from '@reduxjs/toolkit'
import formationReducer from './formationSlice'

export const store = configureStore({
  reducer: { formation: formationReducer },
})
