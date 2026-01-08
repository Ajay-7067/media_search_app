


import { createSlice } from '@reduxjs/toolkit'
import { toast, Zoom } from 'react-toastify'

const STORAGE_KEY = 'collection'

const getInitialCollection = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

const initialState = {
  items: getInitialCollection(),
}

const saveToStorage = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

const toastConfig = {
  position: 'top-center',
  autoClose: 2000,
  hideProgressBar: false,
  pauseOnHover: false,
  draggable: true,
  theme: 'dark',
  transition: Zoom,
}

const collectionSlice = createSlice({
  name: 'collection',
  initialState,
  reducers: {
    addCollection: (state, action) => {
      const exists = state.items.some(
        (item) => item.id === action.payload.id
      )

      if (!exists) {
        state.items.push(action.payload)
        saveToStorage(state.items)
      }
    },

    removeCollection: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      )
      saveToStorage(state.items)
    },

    clearCollection: (state) => {
      state.items = []
      localStorage.removeItem(STORAGE_KEY)
    },

    addedToast: () => {
      toast.success('Added to Collection 🐱‍💻', {
        ...toastConfig,
        closeOnClick: true,
      })
    },

    removeToast: () => {
      toast.success('Removed from Collection 🐱‍💻', {
        ...toastConfig,
        closeOnClick: false,
      })
    },
  },
})

export const {
  addCollection,
  removeCollection,
  clearCollection,
  addedToast,
  removeToast,
} = collectionSlice.actions

export default collectionSlice.reducer
